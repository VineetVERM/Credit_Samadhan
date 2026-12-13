import { useMemo, useState } from 'react'
import { ArrowDown, Sparkles } from 'lucide-react'
import Header from './components/Header.jsx'
import { InterestRateInput, LoanAmountInput, TenureInput } from './components/LoanInput.jsx'
import EMIResultCard from './components/EMIResultCard.jsx'
import LoanBreakdownChart from './components/LoanBreakdownChart.jsx'
import LoanSummary from './components/LoanSummary.jsx'
import { calculateEmi, validateLoanInputs } from './utils/emiCalculator.js'
import { buildLoanSummaryCsv } from './utils/loanSummaryCsv.js'

const DEFAULTS = { amount: '500000', rate: '8.5', years: '5', months: '0' }

function App() {
  const [inputs, setInputs] = useState(DEFAULTS)
  const errors = useMemo(() => validateLoanInputs(inputs), [inputs])
  const valid = Object.keys(errors).length === 0
  const principal = Number(inputs.amount)
  const totalMonths = (Number(inputs.years) || 0) * 12 + (Number(inputs.months) || 0)
  const result = useMemo(
    () => valid ? calculateEmi(principal, Number(inputs.rate), totalMonths) : null,
    [valid, principal, inputs.rate, totalMonths],
  )
  const canCalculate = valid && result !== null

  function updateInput(key, value) {
    setInputs((current) => ({ ...current, [key]: value }))
  }

  function updateTenure(part, value) {
    if (part === 'total') {
      const total = Number(value)
      setInputs((current) => ({
        ...current,
        years: String(Math.floor(total / 12)),
        months: String(total % 12),
      }))
      return
    }
    updateInput(part, value)
  }

  function reset() {
    setInputs({ ...DEFAULTS })
  }

  function exportCsv() {
    if (!canCalculate) return
    const csv = buildLoanSummaryCsv({
      principal,
      annualRate: Number(inputs.rate),
      tenureMonths: totalMonths,
      result,
    })
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'loanwise-loan-summary.csv'
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="app-shell">
      <Header />
      <main>
        <section className="hero">
          <div className="hero-kicker"><Sparkles size={14} /> MAKE YOUR NEXT MOVE</div>
          <h1>A clearer view of<br /><span>what you’ll owe.</span></h1>
          <p>Plan your repayments before you borrow. A few details are all it takes.</p>
          <a className="hero-scroll" href="#calculator">Explore your numbers <ArrowDown size={15} /></a>
        </section>

        <section className="calculator-layout" id="calculator" aria-label="Loan EMI calculator">
          <div className="panel inputs-panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">LET’S RUN THE NUMBERS</span>
                <h2>Your loan details</h2>
              </div>
              <span className="step-count">01 <span>/ 03</span></span>
            </div>
            <div className="input-list">
              <LoanAmountInput value={inputs.amount} onChange={(value) => updateInput('amount', value)} error={errors.amount} />
              <InterestRateInput value={inputs.rate} onChange={(value) => updateInput('rate', value)} error={errors.rate} />
              <TenureInput
                years={inputs.years}
                months={inputs.months}
                totalMonths={totalMonths}
                onChange={updateTenure}
                error={errors.tenure}
              />
            </div>
          </div>

          <EMIResultCard result={result} valid={canCalculate} onReset={reset} onExport={exportCsv} />

          <LoanBreakdownChart result={result} principal={principal} valid={canCalculate} />
          <LoanSummary
            result={result}
            principal={principal}
            rate={inputs.rate}
            years={inputs.years}
            months={inputs.months}
            valid={canCalculate}
          />
        </section>

        <section className="explainer">
          <span className="explainer-mark">i</span>
          <div>
            <strong>How does EMI work?</strong>
            <p>Your EMI is a fixed monthly payment that gradually repays both your principal and interest. Early payments cover more interest; over time, more goes toward your principal.</p>
          </div>
          <span className="explainer-formula">P × r × (1 + r)<sup>n</sup><br /><span>÷ ((1 + r)<sup>n</sup> − 1)</span></span>
        </section>
      </main>
      <footer className="site-footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark"><span className="rupee-symbol">₹</span></span><span>loanwise<span className="brand-period">.</span></span></a>
        <span>Thoughtful borrowing starts here.</span>
        <span>© {new Date().getFullYear()} LoanWise</span>
      </footer>
    </div>
  )
}

export default App
