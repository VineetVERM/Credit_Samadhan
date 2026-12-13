import { IndianRupee, Percent, CalendarDays } from 'lucide-react'

function RangeControl({ label, value, min, max, step, onChange, icon, suffix, displayValue, error, id }) {
  const percent = ((Number(value) - min) / (max - min)) * 100
  return (
    <div className={`input-group ${error ? 'has-error' : ''}`}>
      <div className="input-heading">
        <label htmlFor={id}>{label}</label>
        {error && <span className="field-error" id={`${id}-error`}>{error}</span>}
      </div>
      <div className="input-shell">
        <span className="input-icon">{icon}</span>
        <input
          id={id}
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span className="input-suffix">{suffix}</span>
      </div>
      <input
        className="range-slider"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value === '' ? min : value}
        style={{ '--range-progress': `${Number.isFinite(percent) ? Math.min(100, Math.max(0, percent)) : 0}%` }}
        onChange={(event) => onChange(event.target.value)}
        aria-label={`${label} slider`}
      />
      <div className="range-limits"><span>{displayValue(min)}</span><span>{displayValue(max)}</span></div>
    </div>
  )
}

export function LoanAmountInput({ value, onChange, error }) {
  return (
    <RangeControl
      id="loan-amount"
      label="Loan amount"
      value={value}
      min={10_000}
      max={10_000_000}
      step={5_000}
      onChange={onChange}
      icon={<IndianRupee size={16} />}
      suffix="INR"
      displayValue={(amount) => {
        if (amount === 10_000_000) return '₹1 Cr'
        if (amount === 10_000) return '₹10K'
        return `₹${(amount / 100_000).toLocaleString('en-IN')}L`
      }}
      error={error}
    />
  )
}

export function InterestRateInput({ value, onChange, error }) {
  return (
    <RangeControl
      id="interest-rate"
      label="Interest rate"
      value={value}
      min={0.1}
      max={30}
      step={0.1}
      onChange={onChange}
      icon={<Percent size={16} />}
      suffix="% p.a."
      displayValue={(rate) => `${rate}%`}
      error={error}
    />
  )
}

export function TenureInput({ years, months, totalMonths, onChange, error }) {
  const progress = ((totalMonths - 1) / 359) * 100
  return (
    <div className={`input-group ${error ? 'has-error' : ''}`}>
      <div className="input-heading">
        <label>Loan tenure</label>
        {error && <span className="field-error" id="tenure-error">{error}</span>}
      </div>
      <div className="tenure-fields">
        <label className="tenure-shell">
          <CalendarDays size={16} />
          <input
            type="number"
            min="0"
            max="30"
            value={years}
            onChange={(event) => onChange('years', event.target.value)}
            aria-label="Tenure years"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'tenure-error' : undefined}
          />
          <span>years</span>
        </label>
        <label className="tenure-shell">
          <input
            type="number"
            min="0"
            max="11"
            value={months}
            onChange={(event) => onChange('months', event.target.value)}
            aria-label="Additional tenure months"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'tenure-error' : undefined}
          />
          <span>months</span>
        </label>
      </div>
      <input
        className="range-slider"
        type="range"
        min="1"
        max="360"
        step="1"
        value={totalMonths || 1}
        style={{ '--range-progress': `${Math.min(100, Math.max(0, progress))}%` }}
        onChange={(event) => onChange('total', event.target.value)}
        aria-label="Loan tenure slider"
      />
      <div className="range-limits"><span>1 month</span><span>30 years</span></div>
    </div>
  )
}
