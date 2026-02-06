import React, { useState } from 'react'

const financialsData = {
  GOOG: {
    general: [
      { label: 'Fiscal year end', value: '2025-12-31' },
      { label: 'Last fiscal period', value: '2025-Q4' },
      { label: 'Last fiscal period end date', value: '2025-12-31' },
    ],
    valuation: [
      { label: 'Market capitalization', value: '3.89T' },
      { label: 'Enterprise value', value: '3.83T' },
      { label: 'Enterprise value/EBITDA (TTM)', value: '25.58' },
      { label: 'P/E ratio', value: '30.85' },
      { label: 'P/S ratio', value: '10.11' },
      { label: 'P/B ratio', value: '9.70' },
      { label: 'P/CF ratio', value: '24.75' },
      { label: 'P/FCF ratio', value: '55.63' },
    ],
    incomeStatement: [
      { label: 'Total revenue (TTM)', value: '403.06 B' },
      { label: 'Revenue per share (TTM)', value: '32.96' },
      { label: 'Gross profit (TTM)', value: '240.53 B' },
      { label: 'Operating income (TTM)', value: '132.77 B' },
      { label: 'Net income (TTM)', value: '132.17 B' },
      { label: 'EPS diluted (TTM)', value: '10.81' },
      { label: 'EPS diluted (FQ)', value: '2.82' },
      { label: 'Total shares outstanding', value: '5.41 B' },
      { label: 'Shares float', value: '5.02 B' },
    ],
    balanceSheet: [
      { label: 'Total assets (FQ)', value: '595.28 B' },
      { label: 'Total liabilities (FQ)', value: '180.02 B' },
      { label: 'Total equity (FQ)', value: '415.26 B' },
      { label: 'Total debt (FQ)', value: '67.00 B' },
    ],
    cashFlow: [
      { label: 'Operating cash flow (TTM)', value: '164.71 B' },
      { label: 'Investing cash flow (TTM)', value: '-120.29 B' },
      { label: 'Financing cash flow (TTM)', value: '-37.39 B' },
      { label: 'Free cash flow (TTM)', value: '73.27 B' },
      { label: 'CapEx (TTM)', value: '-91.45 B' },
    ],
    profitability: [
      { label: 'Gross margin (TTM)', value: '59.68%' },
      { label: 'Operating margin (TTM)', value: '32.94%' },
      { label: 'Pretax margin (TTM)', value: '39.40%' },
      { label: 'Net margin (TTM)', value: '32.79%' },
    ],
    efficiency: [
      { label: 'Return on assets (TTM)', value: '25.28%' },
      { label: 'Return on equity (TTM)', value: '35.70%' },
      { label: 'Return on invested capital (TTM)', value: '32.01%' },
      { label: 'Revenue per employee (FY)', value: '2.11 M' },
      { label: 'Net income per employee (FY)', value: '692.64 K' },
    ],
    priceHistory: [
      { label: 'Average volume (10 day)', value: '24.02 M' },
      { label: '1-Year beta', value: '1.13' },
      { label: '52 Week high', value: '350.15' },
      { label: '52 Week low', value: '142.66' },
      { label: '1 year price target', value: '369.30' },
    ],
    dividends: [
      { label: 'Dividend yield indicated', value: '0.25%' },
      { label: 'Dividends per share (FY)', value: '0.83' },
    ],
  },
  AAPL: {
    general: [
      { label: 'Fiscal year end', value: '2025-09-30' },
      { label: 'Last fiscal period', value: '2025-Q1' },
      { label: 'Last fiscal period end date', value: '2025-12-28' },
    ],
    valuation: [
      { label: 'Market capitalization', value: '3.45T' },
      { label: 'Enterprise value', value: '3.52T' },
      { label: 'Enterprise value/EBITDA (TTM)', value: '27.12' },
      { label: 'P/E ratio', value: '33.50' },
      { label: 'P/S ratio', value: '8.85' },
      { label: 'P/B ratio', value: '54.20' },
      { label: 'P/CF ratio', value: '27.90' },
      { label: 'P/FCF ratio', value: '31.45' },
    ],
    incomeStatement: [
      { label: 'Total revenue (TTM)', value: '390.04 B' },
      { label: 'Revenue per share (TTM)', value: '25.63' },
      { label: 'Gross profit (TTM)', value: '181.28 B' },
      { label: 'Operating income (TTM)', value: '125.03 B' },
      { label: 'Net income (TTM)', value: '102.45 B' },
      { label: 'EPS diluted (TTM)', value: '6.68' },
      { label: 'EPS diluted (FQ)', value: '2.40' },
      { label: 'Total shares outstanding', value: '15.20 B' },
      { label: 'Shares float', value: '15.18 B' },
    ],
    balanceSheet: [
      { label: 'Total assets (FQ)', value: '364.98 B' },
      { label: 'Total liabilities (FQ)', value: '302.08 B' },
      { label: 'Total equity (FQ)', value: '62.90 B' },
      { label: 'Total debt (FQ)', value: '106.63 B' },
    ],
    cashFlow: [
      { label: 'Operating cash flow (TTM)', value: '118.50 B' },
      { label: 'Investing cash flow (TTM)', value: '-8.79 B' },
      { label: 'Financing cash flow (TTM)', value: '-109.83 B' },
      { label: 'Free cash flow (TTM)', value: '108.81 B' },
      { label: 'CapEx (TTM)', value: '-9.69 B' },
    ],
    profitability: [
      { label: 'Gross margin (TTM)', value: '46.48%' },
      { label: 'Operating margin (TTM)', value: '32.05%' },
      { label: 'Pretax margin (TTM)', value: '31.51%' },
      { label: 'Net margin (TTM)', value: '26.27%' },
    ],
    efficiency: [
      { label: 'Return on assets (TTM)', value: '28.07%' },
      { label: 'Return on equity (TTM)', value: '164.59%' },
      { label: 'Return on invested capital (TTM)', value: '60.70%' },
      { label: 'Revenue per employee (FY)', value: '2.40 M' },
      { label: 'Net income per employee (FY)', value: '630.86 K' },
    ],
    priceHistory: [
      { label: 'Average volume (10 day)', value: '48.97 M' },
      { label: '1-Year beta', value: '1.24' },
      { label: '52 Week high', value: '260.10' },
      { label: '52 Week low', value: '164.08' },
      { label: '1 year price target', value: '250.94' },
    ],
    dividends: [
      { label: 'Dividend yield indicated', value: '0.44%' },
      { label: 'Dividends per share (FY)', value: '1.00' },
    ],
  },
}

// Generate placeholder data for other stocks
const placeholderFinancials = {
  general: [
    { label: 'Fiscal year end', value: '--' },
    { label: 'Last fiscal period', value: '--' },
    { label: 'Last fiscal period end date', value: '--' },
  ],
  valuation: [
    { label: 'Market capitalization', value: '--' },
    { label: 'Enterprise value', value: '--' },
    { label: 'P/E ratio', value: '--' },
    { label: 'P/S ratio', value: '--' },
    { label: 'P/B ratio', value: '--' },
  ],
  incomeStatement: [
    { label: 'Total revenue (TTM)', value: '--' },
    { label: 'Net income (TTM)', value: '--' },
    { label: 'EPS diluted (TTM)', value: '--' },
  ],
  balanceSheet: [
    { label: 'Total assets (FQ)', value: '--' },
    { label: 'Total liabilities (FQ)', value: '--' },
    { label: 'Total equity (FQ)', value: '--' },
  ],
  cashFlow: [
    { label: 'Free cash flow (TTM)', value: '--' },
    { label: 'Operating cash flow (TTM)', value: '--' },
  ],
  profitability: [
    { label: 'Gross margin (TTM)', value: '--' },
    { label: 'Net margin (TTM)', value: '--' },
  ],
  efficiency: [
    { label: 'Return on equity (TTM)', value: '--' },
    { label: 'Return on assets (TTM)', value: '--' },
  ],
  priceHistory: [
    { label: '52 Week high', value: '--' },
    { label: '52 Week low', value: '--' },
  ],
  dividends: [
    { label: 'Dividend yield indicated', value: '--' },
  ],
}

const sectionLabels = {
  general: 'General',
  valuation: 'Valuation',
  incomeStatement: 'Income Statement',
  balanceSheet: 'Balance Sheet',
  cashFlow: 'Cash Flow',
  profitability: 'Profitability',
  efficiency: 'Efficiency',
  priceHistory: 'Price History',
  dividends: 'Dividends',
}

const StockFinancials = ({ selectedStock }) => {
  const [expandedSections, setExpandedSections] = useState(
    Object.keys(sectionLabels).reduce((acc, key) => ({ ...acc, [key]: true }), {})
  )

  const data = financialsData[selectedStock] || placeholderFinancials
  const sections = Object.keys(sectionLabels)

  const toggleSection = (key) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="px-5 pb-5">
      {/* Header */}
      <div className="flex items-center gap-2 py-4 sticky top-0 bg-[#030810] z-10">
        <span className="text-blue-400 text-sm font-semibold">{selectedStock}</span>
        <span className="text-sm font-medium text-white">Financials</span>
      </div>

      {/* Sections */}
      <div className="flex flex-col gap-1">
        {sections.map((sectionKey) => {
          const items = data[sectionKey]
          if (!items) return null
          const isExpanded = expandedSections[sectionKey]

          return (
            <div key={sectionKey}>
              {/* Section Header */}
              <button
                onClick={() => toggleSection(sectionKey)}
                className="w-full flex items-center justify-between py-2.5 group"
              >
                <span className="text-xs font-semibold text-white tracking-wide">
                  {sectionLabels[sectionKey]}
                </span>
                <svg
                  className={`w-3.5 h-3.5 text-slate-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {/* Section Items */}
              {isExpanded && (
                <div className="flex flex-col gap-0.5 mb-2">
                  {items.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-1.5 px-1 rounded hover:bg-white/[0.02] transition-colors"
                    >
                      <span className="text-[11px] text-slate-500 leading-relaxed">{item.label}</span>
                      <span className={`text-[11px] font-medium tabular-nums ml-3 text-right ${
                        item.value.startsWith('-') ? 'text-red-400' : 'text-slate-200'
                      }`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default StockFinancials
