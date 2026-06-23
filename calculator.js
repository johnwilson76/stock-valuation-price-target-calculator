function currency(value) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  });
}

function price(value) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function percent(value) {
  if (!isFinite(value)) return "N/A";
  return (value * 100).toFixed(2) + "%";
}

function multiple(value) {
  if (!isFinite(value)) return "N/A";
  return value.toFixed(1) + "x";
}

function getValuationStatus(upsideDownside) {
  if (upsideDownside >= 0.15) {
    return {
      status: "Undervalued",
      explanation: "The blended price target is meaningfully above the current share price based on the entered assumptions."
    };
  }

  if (upsideDownside <= -0.15) {
    return {
      status: "Overvalued",
      explanation: "The blended price target is meaningfully below the current share price based on the entered assumptions."
    };
  }

  return {
    status: "Fairly Valued",
    explanation: "The blended price target is relatively close to the current share price based on the entered assumptions."
  };
}

function calculateValuation() {
  const ticker = document.getElementById("ticker").value || "Sample Company";
  const currentPrice = Number(document.getElementById("currentPrice").value);
  const sharesOutstanding = Number(document.getElementById("sharesOutstanding").value);
  const netDebt = Number(document.getElementById("netDebt").value);

  const priorRevenue = Number(document.getElementById("priorRevenue").value);
  const revenueGrowth = Number(document.getElementById("revenueGrowth").value) / 100;
  const ebitdaMargin = Number(document.getElementById("ebitdaMargin").value) / 100;
  const netIncomeMargin = Number(document.getElementById("netIncomeMargin").value) / 100;

  const peMultiple = Number(document.getElementById("peMultiple").value);
  const evEbitdaMultiple = Number(document.getElementById("evEbitdaMultiple").value);

  if (!currentPrice || !sharesOutstanding || !priorRevenue || !peMultiple || !evEbitdaMultiple) {
    document.getElementById("results").innerHTML = "<p>Please complete the core valuation fields.</p>";
    return;
  }

  const revenue = priorRevenue * (1 + revenueGrowth);
  const ebitda = revenue * ebitdaMargin;
  const netIncome = revenue * netIncomeMargin;
  const eps = netIncome / sharesOutstanding;

  const marketCap = currentPrice * sharesOutstanding;
  const currentEnterpriseValue = marketCap + netDebt;
  const currentEvRevenue = currentEnterpriseValue / revenue;
  const currentEvEbitda = currentEnterpriseValue / ebitda;
  const currentPe = currentPrice / eps;

  const impliedEquityValuePe = netIncome * peMultiple;
  const impliedSharePricePe = impliedEquityValuePe / sharesOutstanding;

  const impliedEnterpriseValue = ebitda * evEbitdaMultiple;
  const impliedEquityValueEvEbitda = impliedEnterpriseValue - netDebt;
  const impliedSharePriceEvEbitda = impliedEquityValueEvEbitda / sharesOutstanding;

  const blendedPriceTarget = (impliedSharePricePe + impliedSharePriceEvEbitda) / 2;
  const upsideDownside = blendedPriceTarget / currentPrice - 1;

  const status = getValuationStatus(upsideDownside);

  document.getElementById("results").innerHTML = `
    <div class="result-grid">
      <div><span>Company / Ticker</span><strong>${ticker}</strong></div>
      <div><span>Projected Revenue</span><strong>${currency(revenue)}</strong></div>
      <div><span>Projected EBITDA</span><strong>${currency(ebitda)}</strong></div>
      <div><span>Projected Net Income</span><strong>${currency(netIncome)}</strong></div>
      <div><span>Projected EPS</span><strong>${price(eps)}</strong></div>
      <div><span>Current Market Cap</span><strong>${currency(marketCap)}</strong></div>
      <div><span>Current Enterprise Value</span><strong>${currency(currentEnterpriseValue)}</strong></div>
      <div><span>Current P/E</span><strong>${multiple(currentPe)}</strong></div>
      <div><span>Current EV/Revenue</span><strong>${multiple(currentEvRevenue)}</strong></div>
      <div><span>Current EV/EBITDA</span><strong>${multiple(currentEvEbitda)}</strong></div>
      <div><span>P/E Implied Share Price</span><strong>${price(impliedSharePricePe)}</strong></div>
      <div><span>EV/EBITDA Implied Share Price</span><strong>${price(impliedSharePriceEvEbitda)}</strong></div>
      <div><span>Blended Price Target</span><strong>${price(blendedPriceTarget)}</strong></div>
      <div><span>Upside / Downside</span><strong>${percent(upsideDownside)}</strong></div>
    </div>

    <div class="deal ${status.status.toLowerCase().replace(" ", "-")}">
      <h3>Valuation Status: ${status.status}</h3>
      <p>${status.explanation}</p>
    </div>
  `;
}
