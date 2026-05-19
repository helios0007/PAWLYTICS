import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import type { DailyLog } from '../types';

interface Props {
  logs: DailyLog[];
}

const RISK_DOT: Record<string, string> = {
  MONITOR: '#34C759',
  VET_SOON: '#FF9F0A',
  URGENT: '#FF453A',
};

function CustomDot(props: { cx?: number; cy?: number; payload?: DailyLog }) {
  const { cx = 0, cy = 0, payload } = props;
  const color = RISK_DOT[payload?.risk_level ?? 'MONITOR'] ?? '#27AE60';
  return <circle cx={cx} cy={cy} r={4} fill={color} stroke="white" strokeWidth={2} />;
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: DailyLog }> }) {
  if (!active || !payload?.length) return null;
  const log = payload[0].payload;
  return (
    <div className="glass-card rounded-xl p-3 text-sm">
      <p className="font-semibold text-primary">{log.log_date}</p>
      <p className="text-on-surface-variant">Score: <span className="font-semibold text-primary">{log.health_score?.toFixed(0)}/100</span></p>
      <p className="text-on-surface-variant">Status: <span className="font-semibold text-primary">{log.risk_level}</span></p>
      {log.symptoms && log.symptoms.length > 0 && (
        <p className="text-pawred text-xs mt-1">⚠ {log.symptoms.join(', ')}</p>
      )}
    </div>
  );
}

export default function TrendTimeline({ logs }: Props) {
  const data = [...logs]
    .sort((a, b) => a.log_date.localeCompare(b.log_date))
    .map((l) => ({
      ...l,
      date: l.log_date.slice(5), // MM-DD
    }));

  if (data.length === 0) {
    return (
      <div className="card text-center py-8 text-on-surface-variant">
        <p className="text-4xl mb-2">📊</p>
        <p className="font-medium">No history yet</p>
        <p className="text-sm">Start logging daily to see trends</p>
      </div>
    );
  }

  return (
    <div className="card shadow-soft-sm">
      <h3 className="font-semibold text-primary mb-4">Health Trend</h3>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5ea" />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#8e8e93' }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#8e8e93' }} />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={70} stroke="#34C759" strokeDasharray="4 4" opacity={0.5} />
          <ReferenceLine y={50} stroke="#FF9F0A" strokeDasharray="4 4" opacity={0.5} />
          <Line
            type="monotone"
            dataKey="health_score"
            stroke="#0A84FF"
            strokeWidth={2.5}
            dot={<CustomDot />}
            activeDot={{ r: 6, fill: '#0A84FF' }}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex gap-4 mt-2 text-xs text-on-surface-variant">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pawgreen inline-block" />Monitor</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pawyellow inline-block" />Vet Soon</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pawred inline-block" />Urgent</span>
      </div>
    </div>
  );
}
