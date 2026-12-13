import assert from 'node:assert/strict'
import test from 'node:test'
import { calculateEmi, validateLoanInputs } from './emiCalculator.js'
import { buildLoanSummaryCsv } from './loanSummaryCsv.js'

test('calculates the reducing-balance EMI', () => {
  const rate = 8.5 / 12 / 100
  const expected = 500_000 * rate * (1 + rate) ** 60 / ((1 + rate) ** 60 - 1)
  const result = calculateEmi(500_000, 8.5, 60)

  assert.ok(result)
  assert.ok(Math.abs(result.emi - expected) < 1e-9)
  assert.equal(result.totalPayment, result.emi * 60)
})

test('handles zero interest and boundary loan values', () => {
  assert.equal(calculateEmi(12_000, 0, 12).emi, 1_000)
  assert.ok(Math.abs(calculateEmi(10_000, 30, 1).emi - 10_250) < 1e-8)
  assert.ok(Number.isFinite(calculateEmi(10_000_000, 30, 360).totalPayment))
})

test('rejects invalid calculations and flags invalid input fields', () => {
  assert.equal(calculateEmi(0, 8, 12), null)
  assert.equal(calculateEmi(100_000, 8, 0), null)
  assert.ok(validateLoanInputs({ amount: '', rate: '8.5', years: '5', months: '0' }).amount)
  assert.ok(validateLoanInputs({ amount: '500000', rate: '31', years: '5', months: '0' }).rate)
  assert.ok(validateLoanInputs({ amount: '500000', rate: '8.5', years: '30', months: '1' }).tenure)
  assert.deepEqual(validateLoanInputs({ amount: '10000', rate: '0.1', years: '0', months: '1' }), {})
})

test('exports a complete CSV loan summary', () => {
  const result = calculateEmi(500_000, 8.5, 60)
  const csv = buildLoanSummaryCsv({ principal: 500_000, annualRate: 8.5, tenureMonths: 60, result })

  assert.match(csv, /"Principal amount \(INR\)","500000"/)
  assert.match(csv, /"Loan tenure \(months\)","60"/)
  assert.match(csv, /"Monthly EMI \(INR\)","10258\.27"/)
  assert.match(csv, /"Total repayment \(INR\)"/)
})
