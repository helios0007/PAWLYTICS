import { useEffect, useState } from 'react';
import { logsApi } from '../api/client';
import type { HealthSummary, DailyLog } from '../types';
import { usePet } from '../context/PetContext';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import LogForm from '../components/LogForm';

function getRiskBadge(risk: string | null) {
  if (risk === 'URGENT') return { label: 'Urgent', cls: 'bg-error/10 text-error border-error/20' };
  if (risk === 'VET_SOON') return { label: 'Observation', cls: 'bg-[#FF9F0A]/10 text-[#FF9F0A] border-[#FF9F0A]/20' };
  return { label: 'Healthy', cls: 'bg-[#34C759]/10 text-[#34C759] border-[#34C759]/20' };
}

const LOG_ICONS = ['stethoscope', 'water_drop', 'potted_plant', 'monitor_weight', 'directions_run', 'bedtime'];

export default function HealthPage() {
  const { activePet } = usePet();
  const [summary, setSummary] = useState<HealthSummary | null>(null);
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [showLog, setShowLog] = useState(false);

  useEffect(() => {
    if (!activePet) return;
    Promise.all([logsApi.summary(activePet.id), logsApi.list(activePet.id, 30)]).then(([s, l]) => {
      setSummary(s.data);
      setLogs(l.data);
    }).catch(() => {});
  }, [activePet]);

  const onLogSaved = () => {
    setShowLog(false);
    if (!activePet) return;
    Promise.all([logsApi.summary(activePet.id), logsApi.list(activePet.id, 30)]).then(([s, l]) => {
      setSummary(s.data);
      setLogs(l.data);
    });
  };

  const latest = logs[0];
  const heartRate = latest?.energy_level ? Math.round(60 + latest.energy_level * 8) : 82;
  const activity = latest ? +(latest.walk_hours + latest.play_hours).toFixed(1) : 4.2;
  const sleep = latest?.sleep_hours ?? 9.5;
  const moodTone = (mood?: string | null) => {
    if (!mood) return 'neutral';
    const positive = ['happy', 'excited', 'playful'];
    const low = ['sad', 'tired', 'low'];
    if (mood === 'sick' || mood === 'unwell') return 'sick';
    if (positive.includes(mood)) return 'happy';
    if (low.includes(mood)) return 'low';
    return 'neutral';
  };
  const tone = moodTone(latest?.mood);

  return (
    <div className="app-shell">
      <TopBar />

      <main className="page-content space-y-10">
        <div className="premium-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="section-label">Health Log</span>
              <h2 className="text-[26px] leading-[32px] font-semibold text-primary mt-1">Daily Summary</h2>
              <p className="text-[14px] text-on-surface-variant">Latest check‑in for {activePet?.name}</p>
            </div>
            {summary && (
              <span className={`px-3 py-1.5 rounded-full text-[12px] font-semibold border ${getRiskBadge(summary.risk_level).cls}`}>
                {summary.risk_level === 'MONITOR' ? 'Healthy' : summary.risk_level === 'VET_SOON' ? 'Observe' : 'Urgent'}
              </span>
            )}
          </div>
          {summary && (
            <div className="flex items-end gap-3">
              <span className="text-[48px] leading-none font-semibold text-primary">
                {Math.round(summary.health_score)}
              </span>
              <span className="text-[16px] text-on-surface-variant font-medium">/100</span>
              <span className="ml-auto text-[12px] text-on-surface-variant capitalize">{summary.trend} trend</span>
            </div>
          )}
        </div>

        <div className="premium-card-soft p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[18px] font-semibold text-primary">Vitals</h3>
            <span className="text-[12px] text-on-surface-variant">Today</span>
          </div>
          <div className="space-y-3">
            {[
              { icon: 'favorite', label: 'Heart rate', value: `${heartRate} bpm` },
              { icon: 'directions_run', label: 'Activity', value: `${activity} hrs` },
              { icon: 'bedtime', label: 'Sleep', value: `${sleep} hrs` },
              { icon: 'monitor_weight', label: 'Weight', value: latest?.weight_kg ? `${latest.weight_kg} kg` : '—' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-white/60 last:border-b-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary" style={{ fontSize: '18px' }}>{item.icon}</span>
                  </div>
                  <span className="text-[14px] font-medium text-on-surface-variant">{item.label}</span>
                </div>
                <span className="text-[15px] font-semibold text-primary">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="premium-card-soft p-5 flex items-center justify-between">
          <div>
            <p className="section-label">Mood</p>
            <p className="text-[18px] font-semibold text-primary mt-2">
              {tone === 'happy' ? 'Bright & playful' : tone === 'low' ? 'Low energy' : tone === 'sick' ? 'Not feeling well' : 'Calm & content'}
            </p>
            <p className="text-[13px] text-on-surface-variant mt-1">Based on today’s log</p>
          </div>
          <span className="material-symbols-outlined text-secondary" style={{ fontSize: '32px' }}>pets</span>
        </div>

        {/* Recent Logs */}
        {logs.length > 0 ? (
          <section>
            <div className="flex items-center justify-between mb-4 px-1">
              <h3 className="text-[22px] leading-7 font-semibold text-primary">Recent Logs</h3>
            </div>
            <div className="space-y-3">
              {logs.slice(0, 10).map((log, i) => {
                const { label, cls } = getRiskBadge(log.risk_level);
                const icon = LOG_ICONS[i % LOG_ICONS.length];
                const title =
                  log.symptoms?.length > 0 ? 'Symptom observed' :
                  moodTone(log.mood) === 'happy' ? 'Bright day' :
                  moodTone(log.mood) === 'sick' ? 'Feeling unwell' :
                  moodTone(log.mood) === 'low' ? 'Low energy' : 'Daily health log';
                return (
                  <div key={log.id} className="premium-card-soft p-4 flex items-center justify-between hover-lift">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-surface-sage flex items-center justify-center">
                        <span className="material-symbols-outlined text-secondary">{icon}</span>
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-primary">{title}</p>
                        <p className="text-[12px] font-medium text-on-surface-variant">{log.log_date}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[12px] font-medium border ${cls}`}>{label}</span>
                  </div>
                );
              })}
            </div>
          </section>
        ) : (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-outline-variant" style={{ fontSize: '64px' }}>health_metrics</span>
            <h3 className="text-[22px] font-medium text-primary mt-4 mb-2">No logs yet</h3>
            <p className="text-on-surface-variant text-[15px]">Start logging to track health trends</p>
          </div>
        )}
      </main>

      {/* Log Button above nav */}
      {activePet && (
        <div className="fixed bottom-32 left-0 w-full px-5 pointer-events-none z-40">
          <div className="max-w-2xl mx-auto flex justify-center">
            <button
              className="pointer-events-auto h-[52px] px-8 bg-primary text-on-primary superellipse text-[14px] font-semibold flex items-center gap-3 shadow-soft hover:shadow-soft-sm hover:scale-[1.02] transition-all active:scale-95"
              onClick={() => setShowLog(true)}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>add</span>
              Log New Entry
            </button>
          </div>
        </div>
      )}

      <BottomNav />

      {showLog && activePet && (
        <LogForm pet={activePet} onSaved={onLogSaved} onClose={() => setShowLog(false)} />
      )}
    </div>
  );
}
