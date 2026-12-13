export function calculateEmi(principal, annualRate, tenureMonths) {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(tenureMonths) ||
    principal <= 0 ||
    annualRate < 0 ||
    tenureMonths < 1
  ) {
    return null
  }

  const monthlyRate = annualRate / 12 / 100
  const emi =
    monthlyRate === 0
      ? principal / tenureMonths
      : (principal *
          monthlyRate *
          (1 + monthlyRate) ** tenureMonths) /
        ((1 + monthlyRate) ** tenureMonths - 1)
  const totalPayment = emi * tenureMonths

  if (!Number.isFinite(emi) || !Number.isFinite(totalPayment)) return null

  return {
    emi,
    totalPayment,
    totalInterest: totalPayment - principal,
  }
}

export function validateLoanInputs({ amount, rate, years, months }) {
  const errors = {}
  const principal = Number(amount)
  const annualRate = Number(rate)
  const termYears = Number(years)
  const termMonths = Number(months)

  if (amount === '' || !Number.isFinite(principal) || principal < 10_000 || principal > 10_000_000) {
    errors.amount = 'Enter an amount between ₹10,000 and ₹1,00,00,000.'
  }
  if (rate === '' || !Number.isFinite(annualRate) || annualRate < 0.1 || annualRate > 30) {
    errors.rate = 'Enter a rate between 0.1% and 30%.'
  }
  if (
    years === '' ||
    months === '' ||
    !Number.isInteger(termYears) ||
    !Number.isInteger(termMonths) ||
    termYears < 0 ||
    termMonths < 0 ||
    termMonths > 11 ||
    termYears > 30 ||
    termYears * 12 + termMonths < 1 ||
    termYears * 12 + termMonths > 360
  ) {
    errors.tenure = 'Choose a tenure between 1 month and 30 years.'
  }

  return errors
}
