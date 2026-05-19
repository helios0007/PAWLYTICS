import { useState } from 'react';
import { logsApi } from '../api/client';
import type { Pet } from '../types';

const SYMPTOMS = [
  { key: 'vomiting', label: 'Vomiting' },
  { key: 'diarrhea', label: 'Diarrhea' },
  { key: 'coughing', label: 'Coughing' },
  { key: 'limping', label: 'Limping' },
  { key: 'lethargy', label: 'Lethargy' },
  { key: 'itching', label: 'Itching' },
  { key: 'discharge', label: 'Discharge' },
  { key: 'accidents', label: 'Accidents' },
  { key: 'difficulty_breathing', label: 'Breathing' },
  { key: 'seizure', label: 'Seizure' },
];

const MOOD_SCALE = [
  { key: 'sad', label: 'Low energy', hint: 'Needs extra rest', short: 'Low' },
  { key: 'neutral', label: 'Calm', hint: 'Relaxed and steady', short: 'Calm' },
  { key: 'happy', label: 'Bright', hint: 'Content and social', short: 'Bright' },
  { key: 'playful', label: 'Playful', hint: 'Wants to engage', short: 'Play' },
  { key: 'excited', label: 'Zoomies', hint: 'High energy', short: 'Zoom' },
];

interface Props {
  pet: Pet;
  onSaved: () => void;
  onClose: () => void;
}

export default function LogForm({ pet, onSaved, onClose }: Props) {
  const today = new Date().toISOString().split('T')[0];
  const [energy, setEnergy] = useState(3);
  const [appetite, setAppetite] = useState('normal');
  const [moodIndex, setMoodIndex] = useState(2);
  const [sleepHours, setSleepHours] = useState(12);
  const [walkHours, setWalkHours] = useState(1);
  const [playHours, setPlayHours] = useState(0.5);
  const [weightKg, setWeightKg] = useState(pet.weight_kg ? String(pet.weight_kg) : '');
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const mood = MOOD_SCALE[moodIndex] ?? MOOD_SCALE[2];

  const toggleSymptom = (key: string) =>
    setSymptoms((prev) => prev.includes(key) ? prev.filter((s) => s !== key) : [...prev, key]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await logsApi.create(pet.id, {
        log_date: today,
        energy_level: energy,
        appetite,
        mood: mood.key,
        sleep_hours: sleepHours,
        walk_hours: walkHours,
        play_hours: playHours,
        weight_kg: weightKg ? parseFloat(weightKg) : undefined,
        symptoms,
        notes: notes || undefined,
      });
      onSaved();
    } catch {
      setError('Could not save log. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center">
      <div className="bg-surface/95 w-full sm:max-w-lg rounded-t-[32px] sm:rounded-[32px] max-h-[92vh] overflow-y-auto shadow-soft">
        {/* Header */}
        <div className="sticky top-0 bg-surface/80 backdrop-blur-xl px-5 py-4 flex items-center justify-between border-b border-white/60">
          <div>
            <h2 className="text-[18px] font-semibold text-primary">Daily Health Log</h2>
            <p className="text-[13px] text-on-surface-variant">{pet.name} · {today}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-on-surface-variant">close</span>
          </button>
        </div>

        <form onSubmit={submit} className="px-5 py-5 space-y-6">
          {/* Energy */}
          <div>
            <label className="label">Energy Level</label>
            <div className="flex gap-2 mt-1.5">
              {[1, 2, 3, 4, 5].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setEnergy(v)}
                  className={`flex-1 py-2.5 rounded-2xl text-[14px] font-semibold transition-all ${
                    energy === v ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-[11px] text-on-surface-variant/60 mt-1.5 px-1">
              <span>Low</span><span>Normal</span><span>High</span>
            </div>
          </div>

          {/* Appetite */}
          <div>
            <label className="label">Appetite</label>
            <div className="grid grid-cols-2 gap-2 mt-1.5">
              {['decreased', 'normal', 'increased', 'not_fed'].map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAppetite(a)}
                  className={`py-2.5 rounded-2xl text-[14px] font-semibold capitalize transition-all ${
                    appetite === a ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {a.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Mood */}
          <div>
            <label className="label">Mood</label>
            <div className="premium-card-soft p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[15px] font-semibold text-primary">{mood.label}</p>
                  <p className="text-[12px] text-on-surface-variant">{mood.hint}</p>
                </div>
                <span className="material-symbols-outlined text-secondary" style={{ fontSize: '26px' }}>pets</span>
              </div>
              <input
                type="range"
                min={0}
                max={MOOD_SCALE.length - 1}
                step={1}
                value={moodIndex}
                onChange={(e) => setMoodIndex(Number(e.target.value))}
                className="mood-slider"
              />
              <div className="flex justify-between items-center mt-2">
                {MOOD_SCALE.map((m, i) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setMoodIndex(i)}
                    className={`mood-dot ${i === moodIndex ? 'active' : ''}`}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>pets</span>
                  </button>
                ))}
              </div>
              <div className="flex justify-between text-[11px] text-on-surface-variant/70 px-1">
                {MOOD_SCALE.map((m) => (
                  <span key={m.key}>{m.short}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Activity & Sleep */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Sleep (hrs)', value: sleepHours, set: setSleepHours, min: 0, max: 24, step: 0.5 },
              { label: 'Walk (hrs)', value: walkHours, set: setWalkHours, min: 0, max: 8, step: 0.25 },
              { label: 'Play (hrs)', value: playHours, set: setPlayHours, min: 0, max: 8, step: 0.25 },
            ].map(({ label, value, set, min, max, step }) => (
              <div key={label}>
                <label className="label text-[12px]">{label}</label>
                <input
                  className="input text-center"
                  type="number"
                  min={min} max={max} step={step}
                  value={value}
                  onChange={(e) => set(parseFloat(e.target.value))}
                />
              </div>
            ))}
          </div>

          {/* Weight */}
          <div>
            <label className="label">
              Weight (kg) <span className="text-on-surface-variant font-normal">optional</span>
            </label>
            <input
              className="input"
              type="number" min="0" step="0.1"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              placeholder={pet.weight_kg ? String(pet.weight_kg) : 'Enter weight'}
            />
          </div>

          {/* Symptoms */}
          <div>
            <label className="label">Symptoms</label>
            <div className="grid grid-cols-2 gap-2 mt-1.5">
              {SYMPTOMS.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => toggleSymptom(s.key)}
                  className={`py-2.5 px-3 rounded-2xl text-[13px] font-medium text-left transition-all ${
                    symptoms.includes(s.key)
                      ? 'bg-error/10 text-error ring-1 ring-error/30'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {symptoms.includes(s.key) && '✓ '}{s.label}
                </button>
              ))}
            </div>
            {symptoms.length === 0 && (
              <p className="text-[12px] text-on-surface-variant/60 mt-1.5">No symptoms = healthy day</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="label">
              Notes <span className="text-on-surface-variant font-normal">optional</span>
            </label>
            <textarea
              className="input resize-none"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Seemed slower on walk today…"
            />
          </div>

          {error && <p className="text-error text-[14px]">{error}</p>}

          <div className="flex gap-3 pb-4">
            <button type="button" className="btn-secondary flex-1" onClick={onClose}>Skip</button>
            <button type="submit" className="btn-primary flex-1" disabled={loading}>
              {loading ? 'Saving…' : 'Save log'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
