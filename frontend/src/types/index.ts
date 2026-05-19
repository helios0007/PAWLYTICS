export interface User {
  id: string;
  email: string;
  full_name: string | null;
  created_at: string;
}

export interface Pet {
  id: string;
  name: string;
  breed: string;
  species: string;
  age_years: number;
  weight_kg: number | null;
  sex: string | null;
  neutered: boolean;
  photo_url: string | null;
  created_at: string;
}

export interface DailyLog {
  id: string;
  pet_id: string;
  log_date: string;
  energy_level: number | null;
  appetite: string | null;
  mood: string | null;
  sleep_hours: number | null;
  walk_hours: number;
  play_hours: number;
  weight_kg: number | null;
  symptoms: string[];
  notes: string | null;
  health_score: number | null;
  risk_level: string | null;
  explanation: string | null;
  created_at: string;
}

export interface BreedRiskCondition {
  name: string;
  display_name: string;
  prevalence: number;
  typical_onset_age: number | null;
}

export interface HealthSummary {
  health_score: number;
  risk_level: 'MONITOR' | 'VET_SOON' | 'URGENT';
  explanation: string;
  trend: 'stable' | 'improving' | 'declining';
  avg_score_7d: number | null;
  avg_score_30d: number | null;
  breed_risks: BreedRiskCondition[];
}

export interface DailyLogCreate {
  log_date: string;
  energy_level?: number;
  appetite?: string;
  mood?: string;
  sleep_hours?: number;
  walk_hours: number;
  play_hours: number;
  weight_kg?: number;
  symptoms: string[];
  notes?: string;
}
