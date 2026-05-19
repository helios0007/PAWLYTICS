import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { petsApi } from '../api/client';
import { usePet } from '../context/PetContext';

const DEFAULT_BREEDS = [
  'Labrador Retriever', 'German Shepherd', 'Golden Retriever', 'French Bulldog',
  'Bulldog', 'Poodle', 'Beagle', 'Dachshund', 'Yorkshire Terrier', 'Mixed Breed',
];

export default function OnboardingPage() {
  const nav = useNavigate();
  const { refresh } = usePet();
  const [step, setStep] = useState(0);
  const [breeds, setBreeds] = useState<string[]>(DEFAULT_BREEDS);
  const [form, setForm] = useState({
    name: '', breed: '', age_years: '', weight_kg: '', sex: '', neutered: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    petsApi.breeds().then((r) => setBreeds(r.data)).catch(() => {});
  }, []);

  const set = (field: string, val: unknown) => setForm((f) => ({ ...f, [field]: val }));

  const submit = async () => {
    setError('');
    setLoading(true);
    try {
      await petsApi.create({
        ...form,
        age_years: parseFloat(form.age_years),
        weight_kg: form.weight_kg ? parseFloat(form.weight_kg) : undefined,
      });
      await refresh();
      nav('/');
    } catch {
      setError('Could not create pet profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell flex flex-col items-center justify-center p-5">
      <div className="w-full max-w-md premium-card p-6">
        {/* Progress bar */}
        <div className="flex gap-2 mb-10">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= step ? 'bg-primary' : 'bg-surface-container-high'}`}
            />
          ))}
        </div>

        {/* Step 0: Welcome */}
        {step === 0 && (
          <div className="space-y-8">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-20 h-20 bg-primary rounded-[24px] flex items-center justify-center">
                <span className="material-symbols-outlined text-on-primary" style={{ fontSize: '40px', fontVariationSettings: "'FILL' 1" }}>pets</span>
              </div>
              <div>
                <h1 className="text-[28px] leading-9 font-semibold text-primary">Welcome to Pawlytics</h1>
                <p className="text-on-surface-variant text-[16px] mt-2">Let’s create a premium profile for your pet.</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { icon: 'monitoring', title: 'Daily health monitoring', sub: 'Track energy, appetite, symptoms' },
                { icon: 'genetics', title: 'Breed-specific insights', sub: 'Tailored context for your dog' },
                { icon: 'emergency', title: 'Smart triage alerts', sub: 'Know when to contact the vet' },
              ].map((f) => (
              <div key={f.title} className="flex items-start gap-4 p-4 premium-card-soft hover-lift">
                  <div className="w-10 h-10 rounded-full bg-surface-sage flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-secondary" style={{ fontSize: '20px' }}>{f.icon}</span>
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-primary">{f.title}</p>
                    <p className="text-[13px] text-on-surface-variant">{f.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-primary w-full flex items-center justify-center gap-2" onClick={() => setStep(1)}>
              Get started
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_forward</span>
            </button>
          </div>
        )}

        {/* Step 1: Pet info */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <span className="material-symbols-outlined text-secondary">pets</span>
              <h2 className="text-[24px] font-semibold text-primary">About your pet</h2>
            </div>

            <div>
              <label className="label">Pet's name *</label>
              <input className="input" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Cooper" />
            </div>
            <div>
              <label className="label">Breed *</label>
              <select className="input" value={form.breed} onChange={(e) => set('breed', e.target.value)}>
                <option value="">Select breed…</option>
                {breeds.map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Age (years) *</label>
                <input
                  className="input"
                  type="number" min="0" max="30" step="0.5"
                  value={form.age_years}
                  onChange={(e) => set('age_years', e.target.value)}
                  placeholder="3"
                />
              </div>
              <div>
                <label className="label">Weight (kg)</label>
                <input
                  className="input"
                  type="number" min="0" step="0.1"
                  value={form.weight_kg}
                  onChange={(e) => set('weight_kg', e.target.value)}
                  placeholder="32.5"
                />
              </div>
            </div>
            <button
              className="btn-primary w-full"
              disabled={!form.name || !form.breed || !form.age_years}
              onClick={() => setStep(2)}
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Details */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-[24px] font-semibold text-primary">A few more details</h2>

            <div>
              <label className="label">Sex</label>
              <div className="flex gap-3 mt-1">
                {['male', 'female'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => set('sex', s)}
                    className={`flex-1 py-3 superellipse text-[14px] font-semibold capitalize transition-all ${
                      form.sex === s
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">Neutered / Spayed?</label>
              <div className="flex gap-3 mt-1">
                {[true, false].map((v) => (
                  <button
                    key={String(v)}
                    type="button"
                    onClick={() => set('neutered', v)}
                    className={`flex-1 py-3 superellipse text-[14px] font-semibold transition-all ${
                      form.neutered === v
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {v ? 'Yes' : 'No'}
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-error text-[14px]">{error}</p>}

            <div className="flex gap-3 pt-2">
              <button className="btn-secondary flex-1" onClick={() => setStep(1)}>Back</button>
              <button className="btn-primary flex-1" disabled={loading} onClick={submit}>
                {loading ? 'Saving…' : 'Start monitoring'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
