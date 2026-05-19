import type { BreedRiskCondition, Pet } from '../types';

interface Props {
  pet: Pet;
  conditions: BreedRiskCondition[];
}

function RiskBar({ prevalence }: { prevalence: number }) {
  const pct = Math.round(prevalence * 100);
  const color =
    pct >= 50 ? 'bg-pawred' :
    pct >= 20 ? 'bg-pawyellow' : 'bg-pawgreen';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-surface-container-high rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(100, pct)}%` }}
        />
      </div>
      <span className="text-xs text-on-surface-variant w-8 text-right">{pct}%</span>
    </div>
  );
}

export default function BreedRiskPanel({ pet, conditions }: Props) {
  const sorted = [...conditions].sort((a, b) => b.prevalence - a.prevalence);

  return (
    <div className="card space-y-4 shadow-soft-sm">
      <div>
        <h3 className="font-semibold text-primary">Breed Risk Context</h3>
        <p className="text-sm text-on-surface-variant mt-0.5">
          {pet.breed} · {pet.age_years} year{pet.age_years !== 1 ? 's' : ''} old
        </p>
      </div>

      <div className="space-y-3">
        {sorted.map((c) => {
          const ageRisk = c.typical_onset_age !== null && pet.age_years >= c.typical_onset_age;
          return (
            <div key={c.name}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-primary">{c.display_name}</span>
                  {ageRisk && (
                    <span className="text-xs bg-[#FF9F0A]/10 text-pawyellow px-1.5 py-0.5 rounded-md font-medium">
                      Age risk
                    </span>
                  )}
                </div>
              </div>
              <RiskBar prevalence={c.prevalence} />
            </div>
          );
        })}
      </div>

      <p className="text-xs text-on-surface-variant">
        Prevalence data sourced from VetCompass / OFA breed statistics.
        These are population averages, not individual diagnoses.
      </p>
    </div>
  );
}
