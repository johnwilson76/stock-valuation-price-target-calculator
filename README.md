# Stock Valuation / Price Target Calculator

This is a browser-based calculator for basic stock valuation and price target analysis.

It is designed as a practical investment analysis tool for estimating implied share price based on revenue, margin, earnings, valuation multiples, net debt, and share count assumptions.

## What It Calculates

- Revenue estimate
- Revenue growth
- EBITDA
- Net income
- EPS
- Implied equity value using P/E
- Implied enterprise value using EV/EBITDA
- Implied equity value after net debt
- Implied share price
- Upside / downside to current price
- Basic valuation status: Undervalued / Fairly Valued / Overvalued

## Use Case

Investment analysts often turn operating assumptions into valuation outputs. This calculator shows how revenue, margins, earnings, valuation multiples, debt, cash, and share count can be connected to a simple price target.

## Calculator Logic

```text
Revenue = prior year revenue × (1 + growth rate)
EBITDA = revenue × EBITDA margin
Net income = revenue × net income margin
EPS = net income ÷ diluted shares

Implied equity value from P/E = net income × P/E multiple
Implied share price from P/E = implied equity value ÷ diluted shares

Implied enterprise value = EBITDA × EV/EBITDA multiple
Implied equity value from EV/EBITDA = enterprise value - net debt
Implied share price from EV/EBITDA = implied equity value ÷ diluted shares

Blended price target = average of P/E implied share price and EV/EBITDA implied share price
Upside / downside = blended price target ÷ current share price - 1
```

## Files

- `index.html` — calculator interface
- `calculator.js` — valuation logic
- `style.css` — styling
- `sample-valuations.csv` — sample valuation scenarios

## Notes

This is a sample portfolio project. It is not investment advice, a recommendation to buy or sell securities, or a substitute for full due diligence, accounting review, risk analysis, or professional financial advice.
