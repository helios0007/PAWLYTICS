"""
Static breed-risk reference data derived from VetCompass/OFA prevalence statistics.
Each entry maps breed name → list of condition dicts with prevalence (0-1).
"""

BREED_RISKS: dict[str, list[dict]] = {
    "Labrador Retriever": [
        {"name": "hip_dysplasia",       "display_name": "Hip Dysplasia",        "prevalence": 0.125, "typical_onset_age": 4.5},
        {"name": "ear_infection",        "display_name": "Ear Infection",         "prevalence": 0.082, "typical_onset_age": 3.0},
        {"name": "obesity",              "display_name": "Obesity",               "prevalence": 0.220, "typical_onset_age": 5.0},
        {"name": "arthritis",            "display_name": "Arthritis (senior)",    "prevalence": 0.350, "typical_onset_age": 10.0},
        {"name": "diabetes",             "display_name": "Diabetes",              "prevalence": 0.045, "typical_onset_age": 7.0},
    ],
    "German Shepherd": [
        {"name": "hip_dysplasia",        "display_name": "Hip Dysplasia",         "prevalence": 0.190, "typical_onset_age": 2.0},
        {"name": "degenerative_myelopathy", "display_name": "Degenerative Myelopathy", "prevalence": 0.080, "typical_onset_age": 9.0},
        {"name": "bloat",                "display_name": "Gastric Bloat",         "prevalence": 0.060, "typical_onset_age": 6.0},
        {"name": "ear_infection",        "display_name": "Ear Infection",         "prevalence": 0.070, "typical_onset_age": 3.0},
    ],
    "Golden Retriever": [
        {"name": "cancer",               "display_name": "Cancer (various)",      "prevalence": 0.600, "typical_onset_age": 8.0},
        {"name": "hip_dysplasia",        "display_name": "Hip Dysplasia",         "prevalence": 0.170, "typical_onset_age": 4.0},
        {"name": "skin_conditions",      "display_name": "Skin Conditions",       "prevalence": 0.120, "typical_onset_age": 4.0},
        {"name": "heart_disease",        "display_name": "Heart Disease",         "prevalence": 0.100, "typical_onset_age": 9.0},
    ],
    "French Bulldog": [
        {"name": "brachycephalic_syndrome", "display_name": "Breathing Issues (BOAS)", "prevalence": 0.740, "typical_onset_age": 1.0},
        {"name": "spine_disorders",      "display_name": "Spinal Disorders",      "prevalence": 0.160, "typical_onset_age": 3.0},
        {"name": "skin_fold_infection",  "display_name": "Skin Fold Infection",   "prevalence": 0.180, "typical_onset_age": 2.0},
        {"name": "ear_infection",        "display_name": "Ear Infection",         "prevalence": 0.140, "typical_onset_age": 2.0},
    ],
    "Bulldog": [
        {"name": "brachycephalic_syndrome", "display_name": "Breathing Issues (BOAS)", "prevalence": 0.750, "typical_onset_age": 1.0},
        {"name": "hip_dysplasia",        "display_name": "Hip Dysplasia",         "prevalence": 0.730, "typical_onset_age": 3.0},
        {"name": "skin_fold_infection",  "display_name": "Skin Fold Infection",   "prevalence": 0.230, "typical_onset_age": 2.0},
    ],
    "Poodle": [
        {"name": "addisons_disease",     "display_name": "Addison's Disease",     "prevalence": 0.045, "typical_onset_age": 4.0},
        {"name": "bloat",                "display_name": "Gastric Bloat",         "prevalence": 0.055, "typical_onset_age": 5.0},
        {"name": "ear_infection",        "display_name": "Ear Infection",         "prevalence": 0.090, "typical_onset_age": 3.0},
        {"name": "hip_dysplasia",        "display_name": "Hip Dysplasia",         "prevalence": 0.060, "typical_onset_age": 4.0},
    ],
    "Beagle": [
        {"name": "ear_infection",        "display_name": "Ear Infection",         "prevalence": 0.130, "typical_onset_age": 2.0},
        {"name": "obesity",              "display_name": "Obesity",               "prevalence": 0.180, "typical_onset_age": 4.0},
        {"name": "epilepsy",             "display_name": "Epilepsy",              "prevalence": 0.070, "typical_onset_age": 3.0},
        {"name": "hypothyroidism",       "display_name": "Hypothyroidism",        "prevalence": 0.060, "typical_onset_age": 5.0},
    ],
    "Dachshund": [
        {"name": "ivdd",                 "display_name": "Intervertebral Disc Disease", "prevalence": 0.190, "typical_onset_age": 4.0},
        {"name": "obesity",              "display_name": "Obesity",               "prevalence": 0.200, "typical_onset_age": 5.0},
        {"name": "dental_disease",       "display_name": "Dental Disease",        "prevalence": 0.150, "typical_onset_age": 3.0},
    ],
    "Yorkshire Terrier": [
        {"name": "dental_disease",       "display_name": "Dental Disease",        "prevalence": 0.220, "typical_onset_age": 3.0},
        {"name": "collapsed_trachea",    "display_name": "Collapsed Trachea",     "prevalence": 0.090, "typical_onset_age": 4.0},
        {"name": "portosystemic_shunt",  "display_name": "Liver Shunt",           "prevalence": 0.060, "typical_onset_age": 2.0},
        {"name": "hypoglycemia",         "display_name": "Hypoglycemia",          "prevalence": 0.080, "typical_onset_age": 1.0},
    ],
    "Mixed Breed": [
        {"name": "dental_disease",       "display_name": "Dental Disease",        "prevalence": 0.100, "typical_onset_age": 4.0},
        {"name": "obesity",              "display_name": "Obesity",               "prevalence": 0.130, "typical_onset_age": 5.0},
        {"name": "ear_infection",        "display_name": "Ear Infection",         "prevalence": 0.080, "typical_onset_age": 3.0},
    ],
}

# Age adjustments: multiply prevalence for senior pets (age > 10)
SENIOR_AGE_THRESHOLD = 10
SENIOR_CONDITIONS = {"arthritis", "cancer", "heart_disease", "degenerative_myelopathy"}


def get_breed_risks(breed: str, age_years: float) -> list[dict]:
    conditions = BREED_RISKS.get(breed, BREED_RISKS["Mixed Breed"])
    result = []
    for cond in conditions:
        c = cond.copy()
        if age_years >= SENIOR_AGE_THRESHOLD and cond["name"] in SENIOR_CONDITIONS:
            c["prevalence"] = min(1.0, cond["prevalence"] * 1.5)
        result.append(c)
    return result


def list_breeds() -> list[str]:
    return sorted(BREED_RISKS.keys())
