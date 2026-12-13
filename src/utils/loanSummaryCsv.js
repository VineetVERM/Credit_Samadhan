function csvCell(value) {
  const text = String(value)
  return `"${text.replaceAll('"', '""')}"`
}

export function buildLoanSummaryCsv({ principal, annualRate, tenureMonths, result }) {
  const rows = [
    ['LoanWise loan summary', ''],
    ['Principal amount (INR)', principal],
    ['Annual interest rate (%)', annualRate],
    ['Loan tenure (months)', tenureMonths],
    ['Monthly EMI (INR)', result.emi.toFixed(2)],
    ['Total interest (INR)', result.totalInterest.toFixed(2)],
    ['Total repayment (INR)', result.totalPayment.toFixed(2)],
  ]
  return rows.map((row) => row.map(csvCell).join(',')).join('\r\n')
}
