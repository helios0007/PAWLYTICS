# PawCare - Updated Product Requirements Document (PRD)
## Hybrid Pet Health Monitoring System with Triage & Monitoring Focus

**Version:** 2.0 (Updated with Architecture Integration)  
**Status:** Ready for Development  
**Last Updated:** May 2025  
**Target Launch:** Q3 2025

---

## TABLE OF CONTENTS
1. [Executive Summary](#executive-summary)
2. [Core Philosophy & MVP Scope](#core-philosophy--mvp-scope)
3. [8-Layer Architecture](#8-layer-architecture)
4. [End-to-End Pipeline](#end-to-end-pipeline)
5. [User Personas & Journeys](#user-personas--journeys)
6. [Feature Specifications](#feature-specifications)
7. [Health Intelligence Layer (Rules-Based)](#health-intelligence-layer-rules-based)
8. [Data Requirements & Sources](#data-requirements--sources)
9. [UI/UX & Minimal Design](#uiux--minimal-design)
10. [Recommended MVP Build Order](#recommended-mvp-build-order)
11. [Success Metrics](#success-metrics)
12. [Launch Plan](#launch-plan)

---

## EXECUTIVE SUMMARY

**PawCare** is a hybrid pet-wellness monitoring system that combines breed-risk context, longitudinal daily logs, and rule-based triage logic to produce explainable early-warning outputs. Rather than attempting diagnosis, PawCare focuses on **monitoring and escalation**—helping owners recognize when their pet's behavior deviates from baseline and providing clear guidance on when to contact a veterinarian.

**Key Design Principles:**
- **Hybrid intelligence:** Rule-based logic first (MVP), lightweight ML added later
- **Explainable outputs:** Template-based reasoning, not black-box predictions
- **Monitoring focus:** Early warning, not diagnosis
- **Data-driven triage:** Breed risk + personal trends + symptom combinations
- **Minimal UI:** Clear urgency levels, actionable next steps
- **3D pet feedback:** Avatar reflects health state visually

**Why This Approach?**
1. More defensible from liability perspective (monitoring vs. diagnosis)
2. Faster to MVP (rules engine faster than ML model training)
3. Explainability built-in (rules are transparent)
4. Breed data available immediately (VetCompass, OFA)
5. Scales with user feedback (rule tuning vs. model retraining)

---

## CORE PHILOSOPHY & MVP SCOPE

### What PawCare IS:
✅ Early-warning system for health changes  
✅ Baseline and trend monitoring  
✅ Breed-risk context provider  
✅ Triage guidance (when to contact vet)  
✅ Longitudinal health journal  
✅ Pet owner education tool  

### What PawCare IS NOT:
❌ Diagnostic engine  
❌ Veterinary replacement  
❌ ML black-box prediction system  
❌ Medical device (regulatory scope)  

### MVP Scope (Months 1-3)
- User authentication & pet profiles
- Daily structured health logging
- Baseline & trend analysis
- Rule-based urgency triage
- 3D avatar with health state feedback
- Simple dashboards
- Minimal design, no advanced ML

### Phase 2+ (Months 4-6)
- Wearable integration
- Lightweight anomaly detection
- Historical pattern recognition
- Vet clinic integrations

---

## 8-LAYER ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────┐
│ LAYER 1: INPUT SOURCES                                      │
│ • User account & pet profile                                │
│ • Daily logs (food, sleep, activity, symptoms)              │
│ • Symptom events & wearable data                            │
│ • Vet history & medications                                 │
│ • External knowledge (breed risks, prevalence)              │
└─────────────────┬───────────────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────────────┐
│ LAYER 2: INGESTION                                          │
│ • Mobile/web API endpoints                                  │
│ • Authentication service                                    │
│ • Event logger & file uploader                              │
│ • Data validation & standardization                         │
│ • Batch importer for reference data                         │
└─────────────────┬───────────────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────────────┐
│ LAYER 3: STORAGE                                            │
│ • User & pet database (PostgreSQL)                          │
│ • Time-series health logs (TimescaleDB)                     │
│ • Raw event store (for audit & retraining)                  │
│ • Analytics cache (aggregated features)                     │
│ • Knowledge base (breed risks, triage rules)                │
└─────────────────┬───────────────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────────────┐
│ LAYER 4: PROCESSING                                         │
│ • Field validation (required, types, ranges)                │
│ • Unit normalization (kg, lbs; Celsius, Fahrenheit)        │
│ • Missing value handling                                    │
│ • Event parsing into categories                             │
│ • Time-series aggregation (1d, 7d, 30d windows)            │
│ • Cross-linking with breed/demographic priors              │
└─────────────────┬───────────────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────────────┐
│ LAYER 5: FEATURE ENGINEERING                                │
│ • Baseline features (personal historical norms)             │
│ • Trend features (week-over-week, month-over-month)        │
│ • Event features (symptom count, combinations)              │
│ • Demographic features (breed, age, sex, size)             │
│ • Risk-prior features (breed predispositions)              │
│ • Behavior features (activity level, posture, rest)        │
└─────────────────┬───────────────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────────────┐
│ LAYER 6: INTELLIGENCE (HYBRID RULES-BASED)                 │
│ • Baseline engine (deviation from personal norm)            │
│ • Breed-risk engine (VetCompass/OFA priors)                │
│ • Symptom triage engine (rule tree + scoring)              │
│ • Anomaly detector (rolling-window thresholds)             │
│ • Risk scorer (weighted composite)                         │
│ • Explanation generator (template-based)                   │
└─────────────────┬───────────────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────────────┐
│ LAYER 7: OUTPUT                                             │
│ • Health score (simple numeric)                             │
│ • Risk level (Monitor / Vet Soon / Urgent)                 │
│ • Dashboard cards & insights                                │
│ • Plain-language explanations                               │
│ • Notifications & alerts                                    │
│ • 3D avatar state (reflects health)                        │
└─────────────────┬───────────────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────────────┐
│ LAYER 8: FEEDBACK LOOP                                      │
│ • User confirms symptom resolution                          │
│ • User logs vet visit & diagnosis                           │
│ • User updates weight, medications                          │
│ • Historical outcomes stored for rule tuning               │
│ • Feedback informs future model improvements               │
└─────────────────────────────────────────────────────────────┘
```

---

## END-TO-END PIPELINE

### Example: Daily Health Check-In

```
1. USER INPUT
   ├─ Energy: 3/5 (normal)
   ├─ Appetite: Normal
   ├─ Sleep: 12.5 hours
   ├─ Activities: 2 walks, 30 min play
   ├─ Weight: 32.5 kg
   └─ Symptoms: None

   ↓ INGESTION

2. VALIDATION & NORMALIZATION
   ├─ All fields present ✓
   ├─ Weight within breed range (28-36 kg) ✓
   ├─ Timestamps valid ✓
   └─ Event type: "daily_log"

   ↓ PROCESSING

3. AGGREGATION
   ├─ 7-day activity average: 120 min/day
   ├─ 30-day weight trend: +1.2 kg (slight increase)
   ├─ Sleep: Stable
   └─ Symptom frequency: None this week

   ↓ FEATURE ENGINEERING

4. FEATURES CREATED
   ├─ Baseline activity match: 80% of personal norm
   ├─ Weight trend: +0.04 kg/day (linear slope)
   ├─ Age group risk factor: Senior (11 yrs)
   ├─ Breed predisposition (Lab): Hip dysplasia (12%), Obesity (22%)
   └─ Anomaly score: -0.5 (within normal range)

   ↓ INTELLIGENCE LAYER

5. RULES EVALUATION
   ├─ Baseline engine: Activity slightly low, not concerning
   ├─ Breed-risk engine: Age + weight trend → obesity watch
   ├─ Symptom triage: No symptoms → no escalation
   ├─ Anomaly detector: No significant changes
   └─ Risk score: 35/100 (low risk)

   ↓ EXPLANATION GENERATION

6. REASONING
   "Max's activity is 20% below normal, but weight gain is modest. 
   As a 11-year-old Lab, monitor weight carefully. No symptoms 
   detected. Status: Stable. Next step: Continue routine 
   monitoring, weekly weigh-ins."

   ↓ OUTPUT LAYER

7. USER SEES
   ├─ Health Score: 78/100 (Good)
   ├─ Risk Level: MONITOR (green)
   ├─ Insight Card: "Activity slightly low for this week. 
   │               Weight trending up. Continue routine monitoring."
   └─ 3D Avatar: Alert, playful expression (healthy state)

   ↓ STORED FOR FEEDBACK

8. FEEDBACK LOOP
   ├─ Log entry saved
   ├─ Trends updated for next log
   ├─ Rules can be tuned based on historical outcomes
   └─ Ready for continuous improvement
```

---

## USER PERSONAS & JOURNEYS

### Persona 1: Preventative Pet Parent (40%)
**Profile:** Sarah, 32, wants to catch issues early  
**Goals:** Know when pet needs vet, avoid emergencies  
**Usage:** 5-10 min daily, consistent  
**Key Need:** Clear urgency signals, peace of mind

### Persona 2: Anxious First-Time Owner (30%)
**Profile:** James, 26, worries about every symptom  
**Goals:** Understand what's normal vs. concerning  
**Usage:** 10-15 min daily, especially when worried  
**Key Need:** Explainable reasoning, reassurance

### Persona 3: Tech-Forward Minimalist (20%)
**Profile:** Maya, 38, wants efficient health tracking  
**Goals:** Quick daily logging, data insights  
**Usage:** 2-3 min daily, values efficiency  
**Key Need:** Fast UI, minimal friction, clear outputs

### Persona 4: Senior Dog Owner (10%)
**Profile:** Robert, 65, has aging dog with chronic issues  
**Goals:** Monitor medication effectiveness, track decline  
**Usage:** Daily for medication reminders  
**Key Need:** Medication tracking, trend visualization

---

## FEATURE SPECIFICATIONS

### Feature 1: User Onboarding (As Specified in Wireframes)

**Screens:**
1. Welcome ("Your dog's health, understood")
2. Auth (Google/Apple/Phone)
3. Pet setup with photo upload
4. 3D avatar generation
5. Pet profile form
6. Permission setup
7. Health baseline questions
8. Dashboard welcome

[See onboarding flow in previous PRD—same structure applies]

---

### Feature 2: Daily Health Logging (Structured & Fast)

**Quick Log Form (2 minutes target):**

```
Energy Level (1-5 scale)
[●○○○○] Low  [○●○○○] Normal  [○○○●○] High

Appetite
○ Decreased  ○ Normal  ○ Increased  ○ Not fed

Mood (emoji)
😢 Sad  😐 Neutral  😊 Happy  😄 Excited

Symptoms (checkbox)
□ Vomiting  □ Diarrhea  □ Coughing  □ Limping
□ Lethargy  □ Itching   □ Discharge □ Accidents
□ No symptoms

Activities (hours)
Walks: [0-3]  Play: [0-3]  Sleep: [0-24]

Weight (optional)
[32.5] kg

Notes (optional)
"Seemed slower on walk today"

[SAVE]  [SKIP]
```

**Data Stored:**
- Raw log entry
- Timestamp & linking
- Baseline comparisons computed
- Aggregations updated (1d, 7d, 30d)

---

### Feature 3: Health Score & Triage Dashboard

**Health Score (Simple 0-100):**
```
Score calculation:
- Baseline match: How similar is today to normal? (60% weight)
- Trend direction: Is status stable or declining? (20% weight)
- Risk score: Do breed priors or symptoms flag risk? (20% weight)

Score = (0.60 * baseline_match) + (0.20 * trend_score) + (0.20 * risk_score)
```

**Risk Levels (Three-tier):**
```
🟢 MONITOR (Score >70)
   Normal range. Continue routine logging.
   
🟡 VET SOON (Score 50-70)
   Changes detected. Schedule vet visit within 1 week.
   Examples: Activity ↓30%, weight +2kg/month, new symptom
   
🔴 URGENT (Score <50)
   Significant concern. Contact vet today.
   Examples: Vomiting+diarrhea, severe lamping, extreme behavior change
```

**Dashboard Display:**
```
┌──────────────────────────────────┐
│ [3D PET AVATAR]                  │
├──────────────────────────────────┤
│ HEALTH SCORE: 78/100             │
│ STATUS: Good (Stable)            │
├──────────────────────────────────┤
│ 🟡 VET SOON                      │
│                                  │
│ Activity decreased 30% this week  │
│ Weight trending up (+1.2 kg)     │
│ Recommended: Weekly monitoring   │
│                                  │
│ [Schedule Vet]  [More Info]      │
└──────────────────────────────────┘
```

---

### Feature 4: Trend Analysis & History

**Simple Timeline:**
```
30-Day View

May 13 (Today)  78/100  🟢 Monitor
May 12          81/100  🟢 Monitor
May 11          79/100  🟢 Monitor  ⚠ Limping noted
May 10          83/100  🟢 Monitor
May 9           85/100  🟢 Monitor

[← Previous Month]  [Next Month →]

Summary:
Average: 81/100
Trend: Stable
```

---

### Feature 5: Breed Risk Context

**Breed-Risk Display:**
```
Breed: Labrador Retriever (Age: 11 years)

Common in this breed:
┌──────────────────────────────┐
│ Hip Dysplasia         12%    │
│ Ear Infection          8%    │
│ Obesity              22%    │
│ Arthritis (senior)   35%    │
└──────────────────────────────┘

Max's Risk Factors:
✓ Age (11 yrs) = High arthritis risk
✓ Slight overweight = Obesity concern
✓ Activity decline = Joint stress

Recommended: Joint monitoring, weight management
```

---

### Feature 6: Explanation Engine (Template-Based)

**Logic:**
```
IF symptom_vomiting AND symptom_diarrhea AND duration > 4_hours
   THEN urgency = URGENT
   REASON = "Combination of vomiting + diarrhea suggests GI concern"
   ACTION = "Contact vet immediately"

IF activity < baseline * 0.7 AND age > 10 AND breed = "Lab"
   THEN urgency = VET_SOON
   REASON = "Significant activity drop + high arthritis risk for age/breed"
   ACTION = "Schedule vet visit (joint assessment)"

IF weight_change > baseline * 0.05 AND trend_weeks > 4
   THEN concern = "Obesity trending"
   REASON = "Weight increasing consistently for 4+ weeks"
   ACTION = "Discuss diet/exercise with vet"
```

**User-Facing Output:**
```
"Max's health score declined due to reduced activity. 
As an 11-year-old Labrador, this may indicate joint 
discomfort. Combined with slight weight gain, recommend 
scheduling a vet check-up within 1 week to assess 
arthritis risk. In the meantime, monitor for limping 
or reluctance to move."
```

---

### Feature 7: 3D Pet Avatar with Health State

**Avatar Rendering:**
```
Healthy (Score >75):
├─ Bright colors, animated expression
├─ Playful tail wag
└─ Happy face

Fair (Score 50-75):
├─ Colors slightly muted
├─ Slower movement
└─ Neutral expression

Poor (Score <50):
├─ Pale colors
├─ Sluggish movement
└─ Concerned expression
```

**Interactive:**
- Tap to rotate
- Double-tap for animation
- Reflects current health state
- Updates with each log

---

## HEALTH INTELLIGENCE LAYER (RULES-BASED)

### Subsystem Specifications

#### 6.1 Baseline Engine

```python
# Compare current behavior to personal historical norm

def compute_baseline_match(pet_id, current_log):
    """
    Returns: 0-1 score (1 = perfect match to baseline)
    """
    # Get past 30 days for baseline
    baseline_activity = past_30_days_avg_activity
    baseline_sleep = past_30_days_avg_sleep
    baseline_appetite = past_30_days_avg_appetite
    
    # Calculate deviations
    activity_deviation = (current_activity - baseline_activity) / baseline_activity
    sleep_deviation = abs(current_sleep - baseline_sleep) / baseline_sleep
    appetite_match = 1 if current_appetite == baseline_appetite else 0.7
    
    # Weighted score
    baseline_score = (
        0.5 * max(0, 1 - abs(activity_deviation)) +
        0.3 * max(0, 1 - sleep_deviation) +
        0.2 * appetite_match
    )
    
    return baseline_score
```

#### 6.2 Breed-Risk Engine

```python
# VetCompass/OFA breed disease prevalence

def apply_breed_risk(pet):
    """
    Returns: breed-specific risk factors
    """
    breed_risks = {
        "Labrador Retriever": {
            "hip_dysplasia": 0.12,
            "ear_infection": 0.08,
            "obesity": 0.22,
            "arthritis_senior": 0.35  # if age > 10
        }
    }
    
    # Adjust by age
    if pet.age > 10:
        breed_risks[pet.breed]["arthritis_senior"] *= 1.5
    
    return breed_risks.get(pet.breed, {})
```

#### 6.3 Symptom Triage Engine

```python
# Rule tree for symptom combinations

def compute_triage_urgency(symptoms, pet):
    """
    Returns: MONITOR | VET_SOON | URGENT
    """
    
    # High-urgency symptoms
    urgent_set = {"vomiting_and_diarrhea", "severe_limping", 
                  "difficulty_breathing", "seizure", "extreme_lethargy"}
    
    symptom_key = "_and_".join(sorted([s for s in symptoms]))
    
    if symptom_key in urgent_set:
        return "URGENT"
    
    # Medium-urgency combinations
    if "vomiting" in symptoms and duration > 4_hours:
        return "VET_SOON"
    
    if "limping" in symptoms and pet.age > 8:
        return "VET_SOON"
    
    # Low-urgency (monitor)
    if len(symptoms) == 0 or len(symptoms) == 1:
        return "MONITOR"
    
    return "VET_SOON"  # default if multiple mild symptoms
```

#### 6.4 Anomaly Detection

```python
# Statistical deviation from baseline

def detect_anomalies(pet_id, current_log):
    """
    Returns: list of flagged anomalies
    """
    anomalies = []
    
    # Activity anomaly
    baseline_activity = get_baseline(pet_id, "activity", window=30)
    current_activity = current_log["activity"]
    
    if current_activity < baseline_activity * 0.7:
        anomalies.append({
            "type": "activity_drop",
            "severity": "high",
            "reason": f"Activity {(1 - current_activity/baseline_activity)*100:.0f}% below baseline"
        })
    
    # Weight anomaly
    baseline_weight = get_baseline(pet_id, "weight", window=30)
    weight_change = current_log["weight"] - baseline_weight
    weight_change_pct = weight_change / baseline_weight * 100
    
    if abs(weight_change_pct) > 5:  # >5% change
        anomalies.append({
            "type": "weight_change",
            "severity": "medium",
            "reason": f"Weight {'+' if weight_change > 0 else ''}{weight_change_pct:.1f}%"
        })
    
    return anomalies
```

#### 6.5 Risk Scorer (Weighted Composite)

```python
# Combine signals into single risk score

def compute_risk_score(baseline_score, breed_risks, symptom_triage, anomalies):
    """
    Returns: 0-100 risk score
    Lower = healthier, Higher = more concerning
    """
    
    # Start with inverted baseline (low baseline match = high risk)
    baseline_risk = (1 - baseline_score) * 40  # 0-40 points
    
    # Add symptom triage risk
    triage_risk = {
        "MONITOR": 10,
        "VET_SOON": 30,
        "URGENT": 60
    }[symptom_triage]
    
    # Add breed risk (if conditions present or trending)
    breed_risk = sum(breed_risks.values()) * 10  # 0-20 points
    
    # Add anomalies
    anomaly_risk = sum([
        15 if a["severity"] == "high" else 5
        for a in anomalies
    ])
    
    # Total
    total_risk = baseline_risk + triage_risk + breed_risk + anomaly_risk
    
    return min(100, total_risk)  # Cap at 100
```

#### 6.6 Health Score (User-Facing)

```python
def compute_health_score(risk_score):
    """
    Returns: 0-100 health score (inverse of risk)
    High = healthy, Low = concerning
    """
    health_score = max(0, 100 - risk_score)
    
    # Add trend bonus/penalty
    trend = get_trend_direction(pet_id)  # -1, 0, +1
    health_score += trend * 5
    
    return min(100, max(0, health_score))
```

---

## DATA REQUIREMENTS & SOURCES

### Primary Data Sources (MVP)

#### VetCompass Open Access Data
**URL:** www.vetcompass.ac.uk  
**Use:** Disease prevalence by breed, demographic risk factors  
**Data Included:**
- 500+ dog breed disease statistics
- Age-specific prevalence
- Sex/size correlations
- Chronic vs. acute condition patterns

**Sample Data:**
```
Breed: Labrador Retriever
├─ Hip Dysplasia: 12.5% prevalence
├─ Otitis Externa: 8.2% prevalence
├─ Obesity: 22% prevalence
├─ Arthritis (age >10): 35% prevalence
└─ Diabetes: 4.5% prevalence
```

#### OFA (Orthopedic Foundation for Animals) Breed Disease Statistics
**URL:** www.ofa.org  
**Use:** Genetic/inherited disease patterns  
**Data Included:**
- Breed-specific inherited disorders
- Genetic screening results
- Breeding recommendations

#### Mendeley Canine Datasets
**Motion & Behavior:**
- Dog Posture Recognition Dataset (posture = lying, sitting, standing, moving)
- Movement Sensor Data for Behavior Classification (activity types)
- Wearable sleep behavior dataset (for future wearable integration)

**Use:** Feature design for activity/posture/sleep signals

#### User-Generated Data (App)
- Daily logs (food, activity, sleep, symptoms)
- Symptom timing and resolution
- Vet visit outcomes
- Weight tracking

### Data Schema (MVP)

```python
# Pet Profile
{
    "pet_id": "UUID",
    "name": "Max",
    "breed": "Labrador Retriever",
    "age_years": 11,
    "weight_kg": 32.5,
    "sex": "male",
    "neutered": True,
    "breed_risks": {...}  # from VetCompass/OFA
}

# Daily Log Entry
{
    "log_id": "UUID",
    "pet_id": "UUID",
    "date": "2025-05-13",
    "activity_rating": 3,  # 1-5
    "appetite_rating": 3,  # 1-5
    "sleep_hours": 12.5,
    "symptoms": [],  # ["limping", "lethargy"] etc
    "weight_kg": 32.5,
    "notes": "Seemed slower today"
}

# Aggregated Features (computed)
{
    "pet_id": "UUID",
    "window": "7d",  # or "30d"
    "baseline_activity": 120,  # minutes
    "baseline_sleep": 12,  # hours
    "baseline_appetite": 3,  # 1-5
    "weight_trend_kg": +0.5,  # change over window
    "symptom_count": 0,
    "anomalies": []
}

# Breed Risk Reference (static, from VetCompass)
{
    "breed": "Labrador Retriever",
    "conditions": [
        {
            "name": "hip_dysplasia",
            "prevalence": 0.125,
            "typical_onset_age": 4.5
        }
    ]
}
```

### Data Retention & Privacy

**Retention:**
- User data: Indefinite (user can delete)
- Daily logs: 2 years (active), older data aggregated
- VetCompass/OFA data: Static reference (updated quarterly)

**Privacy:**
- All data encrypted at rest (AES-256)
- No PII linking (no medical records from user)
- GDPR compliant (right to deletion)
- No third-party data sharing without consent

---

## UI/UX & MINIMAL DESIGN

### Design System (Minimal Theme)

**Color Palette:**
```
Primary: Teal #4A9B8E (action, health)
Background: White #FFFFFF
Text: Dark Gray #2D3436
Status Colors:
  🟢 Green #27AE60 (Monitor, healthy)
  🟡 Yellow #F39C12 (Vet Soon, caution)
  🔴 Red #E74C3C (Urgent, alert)
  
Light: #E8F4F8 (avatar background)
```

**Typography:**
```
Family: Inter, San Francisco (system)
Display: 32px bold
Heading: 24px semibold
Subheading: 16px semibold
Body: 14px regular
Caption: 12px regular
```

**Spacing:**
```
Base: 8px
Common: 8, 16, 24, 32, 48px
Card padding: 16px
Screen padding: 16px (mobile), 24px (web)
Button height: 44px minimum
```

**Components:**
- Buttons: Primary (teal), Secondary (outline), Text
- Cards: 16px radius, subtle shadow
- Modals: Full screen (mobile), centered (web)
- Forms: Large input fields, clear labels
- Notifications: Toast (top of screen)

---

## RECOMMENDED MVP BUILD ORDER

This sequence ensures data backbone before advanced features.

### Phase 1: Foundation (Weeks 1-2)
**Deliverables:**
- [ ] User account & authentication
- [ ] Pet profile creation
- [ ] Database schema & migrations
- [ ] API scaffolding (FastAPI)

**Why First:** Enable basic app functionality

### Phase 2: Data Capture (Weeks 3-4)
**Deliverables:**
- [ ] Daily log form (food, activity, sleep, symptoms)
- [ ] Time-series storage (TimescaleDB)
- [ ] Data validation & processing
- [ ] Baseline calculations (30-day averages)

**Why Now:** Collect structured data before intelligence layer

### Phase 3: Intelligence (Weeks 5-6)
**Deliverables:**
- [ ] VetCompass/OFA breed risk integration
- [ ] Rule-based triage engine (symptom tree)
- [ ] Health score calculation
- [ ] Explanation generator (template-based)

**Why Now:** Intelligence layer has data to operate on

### Phase 4: UI & Avatar (Weeks 7-8)
**Deliverables:**
- [ ] Dashboard with health score display
- [ ] 3D avatar generation & rendering
- [ ] Notification system
- [ ] Simple trend visualization

**Why Now:** UI layer built after core logic complete

### Phase 5: Polish & Launch (Weeks 9-12)
**Deliverables:**
- [ ] End-to-end testing (unit, integration, E2E)
- [ ] Performance optimization
- [ ] Security review (encryption, auth, GDPR)
- [ ] App store submission (iOS/Android)
- [ ] Web deployment

**Why Now:** Final polish before users

---

## SUCCESS METRICS

### Engagement Metrics
- **Daily active users:** >30% of registered
- **Daily log completion:** >60% of active users
- **30-day retention:** >70%
- **Session duration:** 3-5 minutes average
- **NPS (Net Promoter Score):** >50

### Product Metrics
- **Triage accuracy:** 85%+ agreement with vet assessment
- **Rule coverage:** >90% of user logs generate output
- **False negatives:** <10% (catch concerning cases)
- **Avatar satisfaction:** >75% users rate as accurate
- **Dashboard clarity:** >80% understand health score

### Business Metrics
- **Freemium conversion:** >12% of free users → premium
- **Monthly recurring revenue (MRR):** $50K+ by month 12
- **Customer acquisition cost (CAC):** <$5
- **Lifetime value (LTV):** >$100

### Technical Metrics
- **API uptime:** 99.9%+
- **Prediction latency:** <1 second (rule engine)
- **Mobile app crash rate:** <0.1%
- **Web page load time:** <2 seconds

---

## LAUNCH PLAN

### Month 3: MVP Launch
**Target:** 500 beta users  
**Features:** Core logging, health score, breed risk context  
**Platforms:** iOS (TestFlight), Android (beta), Web  
**Marketing:** Friends & family, pet Facebook groups  

### Month 4-5: Early Access
**Target:** 5,000 users  
**Additions:** Wearable integration (optional), vet export  
**Marketing:** Veterinary partnerships, Reddit, pet blogs  

### Month 6: Public Launch
**Target:** 10,000+ users  
**Features:** All MVP features complete  
**Marketing:** App store optimization, paid ads, PR  

### Month 7-12: Growth
**Target:** 50,000+ users  
**Additions:** Insurance integrations, advanced analytics  
**Revenue:** Freemium model ($9.99/month premium)  

---

## APPENDIX: Technology Stack (MVP)

### Backend
- API: FastAPI (Python)
- Database: PostgreSQL + TimescaleDB
- Cache: Redis
- Queue: Celery + RabbitMQ
- Rules Engine: Python (custom rule evaluation)

### Frontend
- Web: React.js + TypeScript
- Mobile: React Native (iOS/Android)
- 3D: Three.js (avatar rendering)
- Styling: Tailwind CSS

### Data
- VetCompass/OFA data ingestion
- Feature aggregation (daily batch)
- Analytics queries (SQL)

### Infrastructure
- Docker containers
- AWS (EC2, RDS, S3)
- Kubernetes (future scaling)
- Monitoring: Prometheus + Grafana

---

## Key Differences from Version 1.0

| Aspect | V1.0 | V2.0 (Updated) |
|--------|------|----------------|
| **ML Approach** | Heavy (RF, XGB, CB ensemble) | Hybrid (rules + lightweight) |
| **Complexity** | 150 features, 45 disease categories | 20-30 features, rule-based logic |
| **MVP Timeline** | Ambitious (implied) | Realistic (12 weeks) |
| **Data Sources** | Insurance + app data | VetCompass/OFA + app data |
| **Explainability** | SHAP black-box | Template-based rules (transparent) |
| **Scope** | Diagnosis | Monitoring & triage |
| **Risk Levels** | Probabilities (72%, 54%) | Simple (Monitor/Vet Soon/Urgent) |

---

## Conclusion

PawCare MVP is a **practical, hybrid early-warning system** that combines breed-risk context, personal trend analysis, and rule-based triage to help pet owners make informed health decisions. By focusing on **monitoring and escalation** rather than diagnosis, PawCare is defensible, achievable, and immediately useful.

**Key Success Factors:**
1. Clean data pipeline (Layers 1-5)
2. Transparent rule-based logic (Layer 6)
3. Minimal, delightful UI (Layer 7)
4. Continuous feedback incorporation (Layer 8)

**Timeline:** 12 weeks to MVP  
**Build Order:** Data backbone → Intelligence → UI  
**Target Users:** 500 beta by week 12, 50K+ by month 12

---

**Document Version:** 2.0  
**Status:** Architecture-Integrated, Ready for Sprint Planning  
**Updated:** May 2025  
**Prepared for:** Development Team Kickoff
