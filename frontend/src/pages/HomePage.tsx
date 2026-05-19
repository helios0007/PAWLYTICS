import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePet } from '../context/PetContext';
import { logsApi } from '../api/client';
import type { HealthSummary, DailyLog } from '../types';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import LogForm from '../components/LogForm';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning.';
  if (h < 17) return 'Good afternoon.';
  return 'Good evening.';
}

export default function HomePage() {
  const { pets, activePet, setActivePet, loading: petLoading } = usePet();
  const nav = useNavigate();
  const [summary, setSummary] = useState<HealthSummary | null>(null);
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [showLog, setShowLog] = useState(false);

  useEffect(() => {
    if (!petLoading && pets.length === 0) nav('/onboarding');
  }, [petLoading, pets, nav]);

  useEffect(() => {
    if (!activePet) return;
    Promise.all([logsApi.summary(activePet.id), logsApi.list(activePet.id, 10)]).then(([s, l]) => {
      setSummary(s.data);
      setLogs(l.data);
    }).catch(() => {});
  }, [activePet]);

  const onLogSaved = () => {
    setShowLog(false);
    if (!activePet) return;
    Promise.all([logsApi.summary(activePet.id), logsApi.list(activePet.id, 10)]).then(([s, l]) => {
      setSummary(s.data);
      setLogs(l.data);
    });
  };

  if (petLoading) {
    return (
      <div className="app-shell flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-primary text-[48px] animate-pulse">pets</span>
          <p className="text-on-surface-variant text-[16px]">Loading…</p>
        </div>
      </div>
    );
  }

  const latestLog = logs[0];
  const heartRate = latestLog?.energy_level ? Math.round(60 + latestLog.energy_level * 8) : 72;
  const steps = latestLog ? Math.round((latestLog.walk_hours + latestLog.play_hours) * 3500) : 8400;
  const rest = latestLog?.sleep_hours ?? 9.2;
  const active = latestLog ? Math.round((latestLog.walk_hours + latestLog.play_hours) * 60) : 42;
  const goalPct = summary ? Math.round(summary.health_score) : 84;

  const moodTone = (mood?: string | null) => {
    if (!mood) return 'neutral';
    const positive = ['happy', 'excited', 'playful'];
    const low = ['sad', 'tired', 'low'];
    if (mood === 'sick' || mood === 'unwell') return 'sick';
    if (positive.includes(mood)) return 'happy';
    if (low.includes(mood)) return 'low';
    return 'neutral';
  };

  return (
    <div className="app-shell">
      <TopBar />

      <main className="page-content space-y-10">
        <section className="premium-card p-6 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-secondary/10 blur-2xl" />
          <div className="space-y-5 relative">
            <div className="pr-24">
              <span className="section-label">{getGreeting()}</span>
              <h1 className="text-[36px] leading-[42px] font-semibold text-primary mt-2">
                {activePet ? activePet.name : 'Your companion'}
              </h1>
              <p className="text-[15px] text-on-surface-variant mt-2">
                Here’s your curated plan to keep them calm, active, and healthy.
              </p>
            </div>

            <div className="premium-card-soft p-4 flex items-center justify-between">
              <div>
                <p className="section-label">Today’s Focus</p>
                <h3 className="text-[20px] font-semibold text-primary mt-1">Stay active</h3>
                <p className="text-[13px] text-on-surface-variant">Keep up the great routine.</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">track_changes</span>
              </div>
            </div>

            <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar">
              {pets.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActivePet(p)}
                  className={`premium-pill flex items-center gap-3 shrink-0 transition-all hover-lift ${
                    activePet?.id === p.id ? 'ring-1 ring-secondary/30' : 'opacity-80'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full overflow-hidden bg-surface-variant">
                    {p.photo_url ? (
                      <img src={p.photo_url} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-surface-sage flex items-center justify-center">
                        <span className="material-symbols-outlined text-secondary" style={{ fontSize: '13px' }}>pets</span>
                      </div>
                    )}
                  </div>
                  <span className="text-[13px] font-semibold text-primary">{p.name}</span>
                </button>
              ))}
              <button
                onClick={() => nav('/onboarding')}
                className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-dashed border-outline-variant text-outline hover:bg-surface-variant/20 transition-all shrink-0"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>add</span>
              </button>
            </div>
          </div>

          <div className="absolute right-5 top-6 w-24 h-24 hero-portrait overflow-hidden flex items-center justify-center">
            {activePet?.photo_url ? (
              <img src={activePet.photo_url} alt={activePet.name} className="w-full h-full object-cover" />
            ) : (
              <span className="material-symbols-outlined text-secondary" style={{ fontSize: '48px' }}>pets</span>
            )}
          </div>
        </section>

        {activePet && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="section-label">Today’s Plan</h2>
              <button className="text-primary text-[13px] font-semibold">View all</button>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Morning', title: 'Vitamins', time: 'Completed', icon: 'pill', done: true },
                { label: 'Afternoon', title: 'Stroll', time: '2:30 PM', icon: 'directions_walk', done: false },
                { label: 'Evening', title: 'Dinner', time: '6:00 PM', icon: 'restaurant', done: false },
              ].map((item) => (
                <div key={item.title} className="premium-card-soft p-4 flex items-center justify-between hover-lift">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-secondary">{item.icon}</span>
                    </div>
                    <div>
                      <p className="text-[12px] text-on-surface-variant">{item.label}</p>
                      <h3 className="text-[18px] font-semibold text-primary">{item.title}</h3>
                    </div>
                  </div>
                  {item.done ? (
                    <span className="px-3 py-1 rounded-full bg-primary text-on-primary text-[12px] font-semibold">Done</span>
                  ) : (
                    <span className="text-[13px] font-semibold text-on-surface-variant">{item.time}</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {activePet && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="section-label">Wellness Glance</h2>
              <div className="premium-pill text-[12px] font-semibold text-primary">Score {goalPct}/100</div>
            </div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
              {[
                { icon: 'favorite', label: 'Heart Rate', value: `${heartRate} bpm` },
                { icon: 'steps', label: 'Steps', value: `${(steps / 1000).toFixed(1)}k` },
                { icon: 'bedtime', label: 'Rest', value: `${rest} hrs` },
                { icon: 'bolt', label: 'Active', value: `${active} min` },
              ].map((item) => (
                <div key={item.label} className="premium-card-soft p-4 min-w-[150px]">
                  <span className="material-symbols-outlined text-secondary" style={{ fontSize: '20px' }}>{item.icon}</span>
                  <p className="text-[12px] text-on-surface-variant mt-3">{item.label}</p>
                  <p className="text-[18px] font-semibold text-primary mt-1">{item.value}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recent Activity */}
        {logs.length > 0 && (
          <section className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="section-label">Latest Updates</h2>
              <button
                className="text-primary text-[13px] font-semibold"
                onClick={() => nav('/health')}
              >
                View Records
              </button>
            </div>
            <div className="space-y-3">
              {logs.slice(0, 3).map((log) => {
                const iconMap = ['monitor_weight', 'directions_run', 'bedtime'];
                const icon = iconMap[logs.indexOf(log) % 3];
                const tone = moodTone(log.mood);
                const title =
                  log.symptoms?.length > 0 ? 'Symptom noted' :
                  tone === 'sick' ? 'Not feeling well' :
                  tone === 'low' ? 'Low energy' :
                  tone === 'happy' ? 'Bright day' : 'Calm check‑in';
                return (
                  <div
                    key={log.id}
                    className="premium-card-soft p-4 flex items-center gap-4 cursor-pointer group hover-lift"
                    onClick={() => nav('/health')}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary transition-transform group-hover:scale-95 shadow-soft-sm">
                      <span className="material-symbols-outlined">{icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[14px] font-semibold text-primary">{title}</h4>
                      <p className="text-on-surface-variant text-[13px]">
                        Score: {log.health_score?.toFixed(0) ?? '–'}/100
                        {log.weight_kg ? ` · ${log.weight_kg}kg` : ''}
                      </p>
                    </div>
                    <span className="text-[12px] font-medium text-on-surface-variant shrink-0">{log.log_date}</span>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section className="premium-card-soft p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary">lightbulb</span>
            </div>
            <div>
              <p className="section-label">Tip of the day</p>
              <p className="text-[15px] text-primary font-semibold">Mental games keep pets sharp and happy.</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
        </section>
      </main>

      {/* FAB */}
      {activePet && (
        <button
          onClick={() => setShowLog(true)}
          className="fixed right-6 bottom-32 w-14 h-14 bg-primary text-on-primary rounded-full shadow-soft flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40"
        >
          <span className="material-symbols-outlined">add</span>
        </button>
      )}

      <BottomNav />

      {showLog && activePet && (
        <LogForm pet={activePet} onSaved={onLogSaved} onClose={() => setShowLog(false)} />
      )}
    </div>
  );
}
