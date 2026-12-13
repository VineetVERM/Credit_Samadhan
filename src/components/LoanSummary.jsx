import { ArrowRight } from 'lucide-react'
import { formatCurrency } from './EMIResultCard.jsx'

export default function LoanSummary({ result, principal, rate, years, months, valid }) {
  const tenure = years && months
    ? `${years} yr ${months} mo`
    : years
      ? `${years} ${Number(years) === 1 ? 'year' : 'years'}`
      : `${months || 0} ${Number(months) === 1 ? 'month' : 'months'}`

  return (
    <section className="panel summary-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">THE DETAILS</span>
          <h2>Loan summary</h2>
        </div>
        <span className="summary-arrow"><ArrowRight size={17} /></span>
      </div>
      <div className="summary-rows">
        <SummaryRow label="Principal amount" value={valid ? formatCurrency(principal) : '—'} />
        <SummaryRow label="Interest payable" value={valid ? formatCurrency(result.totalInterest) : '—'} highlight />
        <SummaryRow label="Total repayment" value={valid ? formatCurrency(result.totalPayment) : '—'} />
        <SummaryRow label="Loan tenure" value={valid ? tenure : '—'} />
        <SummaryRow label="Interest rate" value={valid ? `${Number(rate).toFixed(2)}% p.a.` : '—'} />
      </div>
      <p className="summary-footnote">Figures are estimates and may vary by lender.</p>
    </section>
  )
}

function SummaryRow({ label, value, highlight }) {
  return (
    <div className="summary-row">
      <span>{label}</span>
      <strong className={highlight ? 'green-value' : ''}>{value}</strong>
    </div>
  )
}
