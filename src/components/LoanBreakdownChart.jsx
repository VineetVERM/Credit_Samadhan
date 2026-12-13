import { formatCurrency } from './EMIResultCard.jsx'

export default function LoanBreakdownChart({ result, principal, valid }) {
  const principalShare = valid ? (principal / result.totalPayment) * 100 : 0
  const interestShare = valid ? 100 - principalShare : 0
  return (
    <section className="panel breakdown-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">AT A GLANCE</span>
          <h2>Payment breakdown</h2>
        </div>
        <span className="panel-icon">↗</span>
      </div>
      {valid ? (
        <div className="breakdown-content">
          <div
            className="donut-chart"
            style={{ '--principal-share': `${principalShare}%` }}
            role="img"
            aria-label={`Principal ${principalShare.toFixed(1)} percent, interest ${interestShare.toFixed(1)} percent`}
          >
            <div className="donut-center">
              <span>Total repayment</span>
              <strong>{formatCurrency(result.totalPayment)}</strong>
            </div>
          </div>
          <div className="legend">
            <div className="legend-item">
              <span className="legend-dot principal-dot" />
              <div className="legend-label"><span>Principal</span><strong>{principalShare.toFixed(1)}%</strong></div>
              <strong className="legend-amount">{formatCurrency(principal)}</strong>
            </div>
            <div className="legend-item">
              <span className="legend-dot interest-dot" />
              <div className="legend-label"><span>Interest</span><strong>{interestShare.toFixed(1)}%</strong></div>
              <strong className="legend-amount">{formatCurrency(result.totalInterest)}</strong>
            </div>
          </div>
        </div>
      ) : (
        <div className="chart-empty">
          <span className="empty-ring" />
          <p>Enter valid loan details to see your breakdown.</p>
        </div>
      )}
    </section>
  )
}
