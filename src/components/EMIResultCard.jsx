import { ArrowDownToLine, RotateCcw, ShieldCheck } from 'lucide-react'

export default function EMIResultCard({ result, valid, onReset, onExport }) {
  return (
    <section className="result-card" aria-live="polite">
      <div className="result-topline">
        <div>
          <span className="eyebrow eyebrow-light">YOUR MONTHLY PAYMENT</span>
          <div className="emi-value">{valid ? formatCurrency(result.emi) : '—'}</div>
          <span className="result-caption">per month, for the selected tenure</span>
        </div>
        <span className="result-icon"><span className="rupee-symbol">₹</span></span>
      </div>
      <div className="result-divider" />
      <div className="result-metrics">
        <div className="result-metric">
          <span>Total interest</span>
          <strong>{valid ? formatCurrency(result.totalInterest) : '—'}</strong>
        </div>
        <div className="metric-separator" />
        <div className="result-metric">
          <span>Total payment</span>
          <strong>{valid ? formatCurrency(result.totalPayment) : '—'}</strong>
        </div>
      </div>
      <div className="result-actions">
        <button className="button button-white" type="button" onClick={onExport} disabled={!valid}>
          <ArrowDownToLine size={16} /> Export summary
        </button>
        <button className="button button-quiet" type="button" onClick={onReset}>
          <RotateCcw size={15} /> Reset
        </button>
      </div>
      <div className="secure-note"><ShieldCheck size={14} /> Your calculations stay private</div>
    </section>
  )
}

export function formatCurrency(value) {
  if (!Number.isFinite(value)) return '—'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}
