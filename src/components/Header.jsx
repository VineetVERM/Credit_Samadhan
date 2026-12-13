import { ArrowUpRight, Calculator } from 'lucide-react'

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#" aria-label="LoanWise home">
        <span className="brand-mark"><Calculator size={19} strokeWidth={2.2} /></span>
        <span>loanwise<span className="brand-period">.</span></span>
      </a>
      <p className="header-tagline">Plan your loan with confidence.</p>
      <a className="header-link" href="#calculator">EMI calculator <ArrowUpRight size={15} /></a>
    </header>
  )
}
