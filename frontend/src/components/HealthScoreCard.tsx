import { AlertTriangle, Clock, Heart } from 'lucide-react';
import type { HealthSummary } from '../types';

interface Props {
  summary: HealthSummary;
}

const RISK_CONFIG = {
  MONITOR: {
    color: 'text-pawgreen',
    bg: 'bg-green-50',
    border: 'border-green-200',
    dot: 'bg-pawgreen',
    icon: Heart,
    label: 'Monitor',
    desc: 'Normal range — continue routine logging.',
  },
  VET_SOON: {
    color: 'text-pawyellow',
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    dot: 'bg-pawyellow',
    icon: Clock,
    label: 'Vet Soon',
    desc: 'Changes detected — schedule vet visit within 1 week.',
  },
  URGENT: {
    color: 'text-pawred',
    bg: 'bg-red-50',
    border: 'border-red-200',
    dot: 'bg-pawred',
    icon: AlertTriangle,
    label: 'Urgent',
    desc: 'Significant concern — contact vet today.',
  },
};

const TREND_ICON = {
  improving: '↗',
  stable: '→',
  declining: '↘',
};

export default function HealthScoreCard({ summary }: Props) {
  const cfg = RISK_CONFIG[summary.risk_level] || RISK_CONFIG.MONITOR;
  const Icon = cfg.icon;
  const trendIcon = TREND_ICON[summary.trend] || '→';

  // Gauge arc
  const radius = 52;
  const circ = 2 * Math.PI * radius;
  const dash = (summary.health_score / 100) * circ * 0.75;
  const offset = circ * 0.125;

  return (
    <div className="card space-y-4 shadow-soft-sm">
      {/* Score gauge */}
      <div className="flex items-center gap-6">
        <div className="relative flex-shrink-0">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle
              cx="60" cy="60" r={radius}
              fill="none" stroke="#e5e7eb" strokeWidth="10"
              strokeDasharray={`${circ * 0.75} ${circ * 0.25}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
              transform="rotate(135, 60, 60)"
            />
            <circle
              cx="60" cy="60" r={radius}
              fill="none"
              stroke={
                summary.risk_level === 'URGENT' ? '#E74C3C' :
                summary.risk_level === 'VET_SOON' ? '#F39C12' : '#27AE60'
              }
              strokeWidth="10"
              strokeDasharray={`${dash} ${circ}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
              transform="rotate(135, 60, 60)"
              style={{ transition: 'stroke-dasharray 0.8s ease' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-primary">
              {Math.round(summary.health_score)}
            </span>
            <span className="text-xs text-on-surface-variant">/100</span>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl ${cfg.bg} border ${cfg.border} mb-2`}>
            <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
            <Icon className={`w-4 h-4 ${cfg.color}`} />
            <span className={`text-sm font-semibold ${cfg.color}`}>{cfg.label}</span>
          </div>
          <p className="text-sm text-on-surface-variant">{cfg.desc}</p>

          <div className="flex gap-4 mt-3">
            {summary.avg_score_7d && (
              <div>
                <p className="text-xs text-on-surface-variant">7-day avg</p>
                <p className="text-sm font-semibold text-primary">{summary.avg_score_7d}</p>
              </div>
            )}
            {summary.avg_score_30d && (
              <div>
                <p className="text-xs text-on-surface-variant">30-day avg</p>
                <p className="text-sm font-semibold text-primary">{summary.avg_score_30d}</p>
              </div>
            )}
            <div>
              <p className="text-xs text-on-surface-variant">Trend</p>
              <p className="text-sm font-semibold text-primary capitalize">
                {trendIcon} {summary.trend}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Explanation */}
      <div className="bg-surface-container-low rounded-xl p-3">
        <p className="text-sm text-on-surface-variant leading-relaxed">{summary.explanation}</p>
      </div>

      {/* CTA for vet */}
      {summary.risk_level !== 'MONITOR' && (
        <button
          className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors shadow-soft-sm ${
            summary.risk_level === 'URGENT'
              ? 'bg-pawred text-white hover:opacity-90'
              : 'bg-pawyellow text-white hover:opacity-90'
          }`}
        >
          {summary.risk_level === 'URGENT' ? 'Contact Vet Now' : 'Schedule Vet Visit'}
        </button>
      )}
    </div>
  );
}
