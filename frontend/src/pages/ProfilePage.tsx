import { useEffect, useState } from 'react';
import { usePet } from '../context/PetContext';
import { useAuth } from '../context/AuthContext';
import { logsApi } from '../api/client';
import type { DailyLog } from '../types';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';

const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const FALLBACK_DOG =
  'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1200&q=80';

export default function ProfilePage() {
  const { activePet } = usePet();
  const { logout } = useAuth();
  const [logs, setLogs] = useState<DailyLog[]>([]);

  useEffect(() => {
    if (!activePet) return;
    logsApi.list(activePet.id, 30).then((r) => setLogs(r.data)).catch(() => {});
  }, [activePet]);

  if (!activePet) {
    return (
      <div className="app-shell flex items-center justify-center">
        <span className="material-symbols-outlined text-primary animate-pulse" style={{ fontSize: '48px' }}>pets</span>
      </div>
    );
  }

  // Weight chart
  const weightLogs = logs.filter((l) => l.weight_kg != null).slice(-6);
  const weights = weightLogs.map((l) => l.weight_kg as number);
  const minW = weights.length ? Math.min(...weights) : 0;
  const maxW = weights.length ? Math.max(...weights) : 1;
  const range = maxW - minW || 1;

  const svgPoints = weightLogs.map((_, i) => {
    const x = (i / Math.max(weightLogs.length - 1, 1)) * 400;
    const y = 85 - ((weights[i] - minW) / range) * 65;
    return { x, y };
  });

  const linePath = svgPoints.length > 1
    ? `M ${svgPoints.map((p) => `${p.x},${p.y}`).join(' L ')}`
    : 'M 0,50 L 400,50';

  const areaPath = svgPoints.length > 1
    ? `M ${svgPoints.map((p) => `${p.x},${p.y}`).join(' L ')} L ${svgPoints[svgPoints.length-1].x},100 L 0,100 Z`
    : 'M 0,50 L 400,50 L 400,100 L 0,100 Z';

  const logMonths = weightLogs.map((l) => MONTHS[new Date(l.log_date).getMonth()]);
  const lastPt = svgPoints[svgPoints.length - 1];

  // Upcoming vet (3 months from pet creation)
  const created = new Date(activePet.created_at);
  const vetDate = new Date(created);
  vetDate.setMonth(vetDate.getMonth() + 3);
  const vetLabel = `${MONTHS[vetDate.getMonth()]} ${vetDate.getDate()}`;

  const pronoun = activePet.sex === 'female' ? 'She' : 'He';

  return (
    <div className="app-shell">
      <TopBar />

      <main className="pb-40 pt-16">
        {/* Hero */}
        <section
          className="relative w-full overflow-hidden bg-primary-container"
          style={{ height: '55vh', minHeight: '360px' }}
        >
          {activePet.photo_url ? (
            <img
              src={activePet.photo_url}
              alt={activePet.name}
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
          ) : (
            <img
              src={FALLBACK_DOG}
              alt="Dog profile"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-5 z-10">
            <h1 className="text-[48px] leading-[56px] font-semibold text-white/90 translate-y-4 select-none drop-shadow-lg">
              {activePet.name}
            </h1>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-surface via-surface/40 to-transparent z-20" />
        </section>

        {/* Quick Stats */}
        <section className="px-5 -mt-14 relative z-40 grid grid-cols-3 gap-3">
          {[
            { label: 'Weight', value: activePet.weight_kg ? `${activePet.weight_kg}kg` : '–', icon: 'scale' },
            { label: 'Next Vet', value: vetLabel, icon: 'calendar_today' },
            { label: 'Age', value: `${activePet.age_years}y`, icon: 'cake' },
          ].map((s) => (
            <div key={s.label} className="premium-card p-4 flex flex-col items-center justify-center text-center gap-1 hover-lift">
              <span className="text-[12px] font-medium text-on-surface-variant">{s.label}</span>
              <span className="text-[20px] font-semibold text-primary">{s.value}</span>
              <span className="material-symbols-outlined text-on-tertiary-container opacity-40" style={{ fontSize: '20px' }}>{s.icon}</span>
            </div>
          ))}
        </section>

        {/* Weight Progress */}
        {weights.length > 1 && (
          <section className="mt-12 px-5">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-[28px] leading-8 font-semibold text-primary">Weight Progress</h2>
                <p className="text-[15px] text-on-surface-variant mt-0.5">
                  {activePet.name}'s weight trend
                </p>
              </div>
            </div>
            <div className="w-full premium-card-soft p-6 relative overflow-hidden hover-lift" style={{ height: '200px' }}>
              <svg className="w-full" style={{ height: '120px' }} viewBox="0 0 400 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="wGrad" x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#5a605d" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#5a605d" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="0" x2="400" y1="25" y2="25" stroke="#c4c7c7" strokeWidth="0.5" />
                <line x1="0" x2="400" y1="55" y2="55" stroke="#c4c7c7" strokeWidth="0.5" />
                <line x1="0" x2="400" y1="85" y2="85" stroke="#c4c7c7" strokeWidth="0.5" />
                <path d={areaPath} fill="url(#wGrad)" />
                <path d={linePath} fill="none" stroke="#5a605d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                {lastPt && <circle cx={lastPt.x} cy={lastPt.y} r="4.5" fill="#181919" />}
              </svg>
              <div className="flex justify-between mt-3">
                {logMonths.map((m, i) => (
                  <span
                    key={i}
                    className={`text-[11px] font-medium ${i === logMonths.length - 1 ? 'text-primary font-bold' : 'text-on-surface-variant/50'}`}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Milestones */}
        <section className="mt-12 px-5 mb-12">
          <h2 className="text-[28px] leading-8 font-semibold text-primary mb-6">Upcoming Milestones</h2>
          <div className="space-y-3">
            {[
              { icon: 'medical_services', title: 'Annual Exam', sub: 'Schedule with your vet', date: vetLabel },
              { icon: 'content_cut', title: 'Grooming', sub: 'Full wash & trim', date: '' },
            ].map((m) => (
              <div
                key={m.title}
                  className="premium-card-soft p-6 flex items-center justify-between group hover:bg-secondary-container transition-all duration-300 cursor-pointer hover-lift"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>{m.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-[20px] leading-7 font-medium text-primary">{m.title}</h3>
                    <p className="text-[14px] text-on-surface-variant">{m.sub}</p>
                  </div>
                </div>
                {m.date && (
                  <span className="text-[14px] font-semibold text-primary shrink-0">{m.date}</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section className="px-5 grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
          <div className="md:col-span-2 premium-card-soft p-8 hover-lift">
            <h3 className="text-[22px] font-medium text-primary mb-4">About {activePet.name}</h3>
            <p className="text-[17px] leading-7 text-on-surface-variant">
              {activePet.name} is a {activePet.breed}.{' '}
              {pronoun} is {activePet.age_years} year{activePet.age_years !== 1 ? 's' : ''} old
              {activePet.neutered ? ' and is neutered.' : '.'}
              {activePet.sex ? ` ${pronoun} loves to stay active and healthy.` : ''}
            </p>
          </div>
          <div className="premium-card-soft p-8 flex flex-col justify-center hover-lift">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant mb-2">Breed</span>
            <span className="text-[22px] font-semibold text-primary">{activePet.breed}</span>
            <hr className="my-4 border-outline-variant/30" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant mb-2">Species</span>
            <span className="text-[16px] text-primary capitalize">{activePet.species}</span>
          </div>
        </section>

        {/* Sign out */}
        <div className="px-5 flex justify-center">
          <button
            onClick={logout}
            className="flex items-center gap-2 text-[14px] font-semibold text-on-surface-variant hover:text-error transition-colors py-3 px-6 rounded-full hover:bg-surface-container"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>logout</span>
            Sign out
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
