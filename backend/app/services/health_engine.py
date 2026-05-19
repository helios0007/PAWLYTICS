"""
Pawlytics Health Intelligence Engine — Layer 6 of the 8-layer architecture.

Implements:
  6.1 Baseline Engine        — deviation from personal historical norm
  6.2 Breed-Risk Engine      — VetCompass/OFA priors
  6.3 Symptom Triage Engine  — rule tree + scoring
  6.4 Anomaly Detector       — rolling-window thresholds
  6.5 Risk Scorer            — weighted composite
  6.6 Health Score           — user-facing (inverse of risk)
  6.7 Explanation Generator  — template-based plain language
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Optional
import statistics

from app.services.breed_risks import get_breed_risks


# ── Data types ────────────────────────────────────────────────────────────────

@dataclass
class LogSnapshot:
    energy_level: Optional[int] = None    # 1-5
    appetite: Optional[str] = None
    sleep_hours: Optional[float] = None
    walk_hours: float = 0
    play_hours: float = 0
    weight_kg: Optional[float] = None
    symptoms: list[str] = field(default_factory=list)


@dataclass
class PetContext:
    breed: str
    age_years: float
    sex: Optional[str] = None
    neutered: bool = False
    baseline_weight_kg: Optional[float] = None


@dataclass
class HealthResult:
    health_score: float          # 0-100, higher = healthier
    risk_level: str              # MONITOR | VET_SOON | URGENT
    explanation: str
    baseline_score: float
    triage_result: str
    anomalies: list[dict]


# ── 6.3  Symptom Triage Engine ────────────────────────────────────────────────

# Symptom sets that immediately trigger URGENT
_URGENT_SINGLE = {
    "difficulty_breathing", "seizure", "collapse", "unconscious",
    "severe_bleeding", "suspected_poisoning",
}

_URGENT_COMBOS: list[frozenset] = [
    frozenset({"vomiting", "diarrhea"}),
    frozenset({"severe_limping", "vomiting"}),
]

# Symptoms that trigger VET_SOON alone
_VET_SOON_SINGLE = {
    "vomiting", "diarrhea", "limping", "lethargy",
    "discharge", "severe_itching", "accidents",
}


def _compute_triage(symptoms: list[str], pet: PetContext) -> str:
    sym_set = set(s.lower() for s in symptoms)

    if sym_set & _URGENT_SINGLE:
        return "URGENT"

    for combo in _URGENT_COMBOS:
        if combo.issubset(sym_set):
            return "URGENT"

    # Senior pet with limping → escalate
    if "limping" in sym_set and pet.age_years >= 8:
        return "VET_SOON"

    if len(sym_set & _VET_SOON_SINGLE) >= 2:
        return "VET_SOON"

    if sym_set & _VET_SOON_SINGLE:
        return "VET_SOON"

    return "MONITOR"


# ── 6.1  Baseline Engine ──────────────────────────────────────────────────────

def _compute_baseline_score(
    current: LogSnapshot,
    history: list[LogSnapshot],
) -> float:
    """Return 0-1; 1 = perfectly matches personal baseline."""
    if not history:
        return 0.75  # no baseline yet → assume neutral

    # Activity baseline (walk + play hours combined)
    hist_activity = [h.walk_hours + h.play_hours for h in history]
    baseline_activity = statistics.mean(hist_activity) if hist_activity else 0
    current_activity = current.walk_hours + current.play_hours

    if baseline_activity > 0:
        activity_ratio = current_activity / baseline_activity
        activity_score = max(0.0, min(1.0, activity_ratio))
    else:
        activity_score = 0.8

    # Sleep baseline
    hist_sleep = [h.sleep_hours for h in history if h.sleep_hours is not None]
    if hist_sleep:
        baseline_sleep = statistics.mean(hist_sleep)
        sleep_dev = abs(current.sleep_hours - baseline_sleep) / max(baseline_sleep, 1) if current.sleep_hours else 0
        sleep_score = max(0.0, 1.0 - sleep_dev)
    else:
        sleep_score = 0.8

    # Energy baseline
    hist_energy = [h.energy_level for h in history if h.energy_level is not None]
    if hist_energy and current.energy_level is not None:
        baseline_energy = statistics.mean(hist_energy)
        energy_dev = abs(current.energy_level - baseline_energy) / 5.0
        energy_score = max(0.0, 1.0 - energy_dev)
    else:
        energy_score = 0.8

    # Appetite
    hist_appetite = [h.appetite for h in history if h.appetite]
    if hist_appetite:
        mode_appetite = max(set(hist_appetite), key=hist_appetite.count)
        appetite_score = 1.0 if current.appetite == mode_appetite else 0.7
    else:
        appetite_score = 0.8

    return (
        0.40 * activity_score +
        0.25 * sleep_score +
        0.20 * energy_score +
        0.15 * appetite_score
    )


# ── 6.4  Anomaly Detector ─────────────────────────────────────────────────────

def _detect_anomalies(
    current: LogSnapshot,
    history: list[LogSnapshot],
    pet: PetContext,
) -> list[dict]:
    anomalies: list[dict] = []

    if not history:
        return anomalies

    # Activity drop
    hist_activity = [h.walk_hours + h.play_hours for h in history]
    baseline_activity = statistics.mean(hist_activity) if hist_activity else 0
    current_activity = current.walk_hours + current.play_hours

    if baseline_activity > 0 and current_activity < baseline_activity * 0.7:
        pct = (1 - current_activity / baseline_activity) * 100
        anomalies.append({
            "type": "activity_drop",
            "severity": "high",
            "reason": f"Activity {pct:.0f}% below 30-day baseline",
        })

    # Weight change
    hist_weight = [h.weight_kg for h in history if h.weight_kg is not None]
    if hist_weight and current.weight_kg:
        baseline_weight = statistics.mean(hist_weight)
        change_pct = (current.weight_kg - baseline_weight) / baseline_weight * 100
        if abs(change_pct) > 5:
            direction = "up" if change_pct > 0 else "down"
            anomalies.append({
                "type": "weight_change",
                "severity": "medium",
                "reason": f"Weight {direction} {abs(change_pct):.1f}% from baseline",
            })

    # Energy crash
    hist_energy = [h.energy_level for h in history if h.energy_level is not None]
    if hist_energy and current.energy_level is not None:
        baseline_energy = statistics.mean(hist_energy)
        if current.energy_level <= 1 and baseline_energy >= 3:
            anomalies.append({
                "type": "energy_crash",
                "severity": "high",
                "reason": "Energy level very low vs. normal baseline",
            })

    return anomalies


# ── 6.5  Risk Scorer ─────────────────────────────────────────────────────────

_TRIAGE_RISK = {"MONITOR": 10, "VET_SOON": 30, "URGENT": 60}


def _compute_risk_score(
    baseline_score: float,
    breed_risks: list[dict],
    triage: str,
    anomalies: list[dict],
) -> float:
    baseline_risk = (1 - baseline_score) * 40          # 0-40
    triage_risk = _TRIAGE_RISK[triage]                  # 10-60
    breed_risk = min(20, sum(r["prevalence"] for r in breed_risks) * 10)
    anomaly_risk = sum(15 if a["severity"] == "high" else 5 for a in anomalies)

    return min(100.0, baseline_risk + triage_risk + breed_risk + anomaly_risk)


# ── 6.6  Health Score ─────────────────────────────────────────────────────────

def _risk_to_health(risk_score: float, recent_scores: list[float]) -> float:
    health = max(0.0, 100.0 - risk_score)

    if len(recent_scores) >= 3:
        trend_delta = recent_scores[-1] - recent_scores[0]
        # Small bonus/penalty for improving/declining trend
        health += max(-5.0, min(5.0, trend_delta * 0.3))

    return round(max(0.0, min(100.0, health)), 1)


def _score_to_risk_level(health_score: float) -> str:
    if health_score >= 70:
        return "MONITOR"
    elif health_score >= 50:
        return "VET_SOON"
    return "URGENT"


# ── 6.7  Explanation Generator ────────────────────────────────────────────────

def _generate_explanation(
    pet: PetContext,
    current: LogSnapshot,
    triage: str,
    anomalies: list[dict],
    breed_risks: list[dict],
    health_score: float,
) -> str:
    parts: list[str] = []

    # Opening with score context
    if health_score >= 70:
        parts.append(f"Overall health looks good (score {health_score:.0f}/100).")
    elif health_score >= 50:
        parts.append(f"Some concerns detected (score {health_score:.0f}/100) — monitoring recommended.")
    else:
        parts.append(f"Significant concerns detected (score {health_score:.0f}/100) — vet contact advised.")

    # Anomaly explanations
    for a in anomalies:
        parts.append(a["reason"] + ".")

    # Symptom triage
    if current.symptoms:
        sym_str = ", ".join(current.symptoms)
        if triage == "URGENT":
            parts.append(f"Symptoms reported ({sym_str}) require immediate veterinary attention.")
        elif triage == "VET_SOON":
            parts.append(f"Symptoms reported ({sym_str}) — schedule a vet visit within 1 week.")

    # Breed-specific context
    top_risk = sorted(breed_risks, key=lambda r: r["prevalence"], reverse=True)[:2]
    if top_risk and pet.age_years >= top_risk[0].get("typical_onset_age", 0):
        cond = top_risk[0]["display_name"]
        parts.append(
            f"As a {pet.age_years:.0f}-year-old {pet.breed}, watch for {cond} "
            f"(prevalence {top_risk[0]['prevalence']*100:.0f}% in this breed)."
        )

    # Action recommendation
    if triage == "URGENT":
        parts.append("Contact your veterinarian today.")
    elif triage == "VET_SOON":
        parts.append("Schedule a vet check-up within 1 week.")
    else:
        parts.append("Continue routine monitoring and daily logging.")

    return " ".join(parts)


# ── Public API ────────────────────────────────────────────────────────────────

def evaluate_health(
    current_log: LogSnapshot,
    pet: PetContext,
    history: list[LogSnapshot],        # last 30 days, oldest first
    recent_scores: list[float] = None, # last 7 health scores for trend
) -> HealthResult:
    recent_scores = recent_scores or []

    breed_risks = get_breed_risks(pet.breed, pet.age_years)
    baseline_score = _compute_baseline_score(current_log, history)
    triage = _compute_triage(current_log.symptoms, pet)
    anomalies = _detect_anomalies(current_log, history, pet)
    risk_score = _compute_risk_score(baseline_score, breed_risks, triage, anomalies)
    health_score = _risk_to_health(risk_score, recent_scores)
    risk_level = _score_to_risk_level(health_score)
    explanation = _generate_explanation(
        pet, current_log, triage, anomalies, breed_risks, health_score
    )

    return HealthResult(
        health_score=health_score,
        risk_level=risk_level,
        explanation=explanation,
        baseline_score=round(baseline_score, 3),
        triage_result=triage,
        anomalies=anomalies,
    )


def compute_trend(scores: list[float]) -> str:
    if len(scores) < 3:
        return "stable"
    delta = scores[-1] - scores[0]
    if delta > 5:
        return "improving"
    elif delta < -5:
        return "declining"
    return "stable"
