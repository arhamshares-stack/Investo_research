// Builds src/data/stocks.json: the data behind the Stock Score tool.
//
//   npm run data:stocks
//
// For every stock in scripts/universe.mjs it downloads, from Yahoo Finance:
//   - annual reported financials (consolidated): revenue, net profit, EBIT, interest,
//     equity, total assets, current liabilities, total debt
//   - market data: price, trailing P/E, 52-week high, 1-year return, insider (promoter) holding
// and derives every metric the score uses from the LAST TWO FINANCIAL YEARS
// (latest FY compared with the FY two years earlier, averages over the last two year-ends).
// A stock that is missing any required figure is left out and reported, never guessed.

import { writeFile, mkdir } from 'node:fs/promises'
import YahooFinance from 'yahoo-finance2'
import { UNIVERSE } from './universe.mjs'

const OUT = new URL('../src/data/stocks.json', import.meta.url)
const yf = new YahooFinance({ suppressNotices: ['yahooSurvey'] })

const CR = 1e7 // rupees per crore
const r1 = (v) => (v == null || !Number.isFinite(v) ? null : Math.round(v * 10) / 10)
const r2 = (v) => (v == null || !Number.isFinite(v) ? null : Math.round(v * 100) / 100)
const cr = (v) => (v == null ? null : Math.round(v / CR))
const avg2 = (a, b) => (a != null && b != null ? (a + b) / 2 : (a ?? b))
const cagr = (now, then, years) => (now > 0 && then > 0 ? ((now / then) ** (1 / years) - 1) * 100 : null)
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b)
  const m = s.length >> 1
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function withRetry(fn, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      return await fn()
    } catch (e) {
      if (i >= tries) throw e
      await sleep(1500 * i)
    }
  }
}

async function fetchOne([symbol, name, sector, fin]) {
  const yfSym = `${symbol}.NS`
  const [q, ts] = await Promise.all([
    withRetry(() =>
      yf.quoteSummary(yfSym, { modules: ['price', 'summaryDetail', 'defaultKeyStatistics', 'majorHoldersBreakdown'] }),
    ),
    withRetry(() => yf.fundamentalsTimeSeries(yfSym, { period1: '2020-01-01', type: 'annual', module: 'all' })),
  ])

  // Annual rows with the core figures, oldest first; we need the latest three year-ends (FY-2, FY-1, FY0).
  const years = ts
    .filter((r) => r.totalRevenue != null && r.netIncome != null && r.stockholdersEquity != null && r.totalAssets != null)
    .sort((a, b) => a.date - b.date)
  if (years.length < 3) throw new Error(`only ${years.length} complete annual reports`)
  const [y2, y1, y0] = years.slice(-3) // y0 = latest FY, y2 = two years earlier

  const fy = (r) => `FY${String(r.date.getUTCFullYear() + (r.date.getUTCMonth() >= 3 ? 1 : 0)).slice(2)}`

  // Profitability over the last two years (average of the two latest year-end balances).
  const roe = (y0.netIncome / avg2(y0.stockholdersEquity, y1.stockholdersEquity)) * 100
  const roa = (y0.netIncome / avg2(y0.totalAssets, y1.totalAssets)) * 100
  const ce = (r) => (r.currentLiabilities != null ? r.totalAssets - r.currentLiabilities : null)
  const roce = y0.EBIT != null && ce(y0) ? (y0.EBIT / avg2(ce(y0), ce(y1))) * 100 : null

  // Growth: 2-year CAGR, latest FY vs two years earlier.
  // (Uses the real time between the two reports, in case a company changed its year end.)
  const span = (y0.date - y2.date) / (365.25 * 24 * 3600 * 1000)
  if (span < 1.5 || span > 3.5) throw new Error(`annual reports ${span.toFixed(1)} years apart`)
  const staleYears = (Date.now() - y0.date) / (365.25 * 24 * 3600 * 1000)
  if (staleYears > 2) throw new Error(`latest annual report is ${staleYears.toFixed(1)} years old`)
  const sales2y = cagr(y0.totalRevenue, y2.totalRevenue, span)
  const profit2y = cagr(y0.netIncome, y2.netIncome, span)

  // Balance sheet.
  const de = y0.totalDebt != null ? y0.totalDebt / y0.stockholdersEquity : 0
  const icr = y0.EBIT != null && y0.interestExpense > 0 ? y0.EBIT / y0.interestExpense : y0.EBIT > 0 ? 99 : null
  const eqAssets = (y0.stockholdersEquity / y0.totalAssets) * 100

  // Market data.
  const price = q.price?.regularMarketPrice
  const high = q.summaryDetail?.fiftyTwoWeekHigh
  const pe = q.summaryDetail?.trailingPE ?? (y0.netIncome > 0 && q.price?.marketCap ? q.price.marketCap / y0.netIncome : null)
  const ret1y = q.defaultKeyStatistics?.['52WeekChange']
  const insiders = q.majorHoldersBreakdown?.insidersPercentHeld

  const missing = []
  if (!price) missing.push('price')
  if (!high) missing.push('52-week high')
  if (ret1y == null) missing.push('1-year return')
  if (!fin && roce == null) missing.push('ROCE inputs')
  if (missing.length) throw new Error(`missing ${missing.join(', ')}`)

  return {
    symbol,
    name,
    sector,
    ...(fin ? { fin: true } : {}),
    fy: [fy(y2), fy(y1), fy(y0)],
    // Reported figures (₹ crore), oldest → latest, shown in the report.
    revenue: [cr(y2.totalRevenue), cr(y1.totalRevenue), cr(y0.totalRevenue)],
    profit: [cr(y2.netIncome), cr(y1.netIncome), cr(y0.netIncome)],
    // Derived metrics used by the score.
    roe: r1(roe),
    ...(fin ? { roa: r2(roa), eqAssets: r1(eqAssets) } : { roce: r1(roce), de: r2(de), icr: r1(Math.min(icr ?? 0, 99)) }),
    sales2y: r1(sales2y),
    profit2y: r1(profit2y),
    lossMaking: y0.netIncome <= 0,
    pe: pe && pe > 0 ? r1(pe) : null,
    promoter: insiders != null ? r1(insiders * 100) : null,
    price: r1(price),
    ret1y: r1(ret1y * 100),
    offHigh: r1(Math.max(0, (1 - price / high) * 100)),
  }
}

const stocks = []
const failed = []
for (const row of UNIVERSE) {
  try {
    stocks.push(await fetchOne(row))
    process.stdout.write('.')
  } catch (e) {
    failed.push(`${row[0]}: ${e.message}`)
    process.stdout.write('x')
  }
  await sleep(250)
}
console.log()

// Peer P/E = median P/E of profitable stocks in the same sector (falls back to the whole universe for thin sectors).
const allPe = stocks.map((s) => s.pe).filter(Boolean)
for (const s of stocks) {
  const peers = stocks.filter((p) => p.sector === s.sector && p.pe).map((p) => p.pe)
  s.sectorPe = r1(median(peers.length >= 3 ? peers : allPe))
  s.peerBasis = peers.length >= 3 ? 'sector' : 'universe'
}

await mkdir(new URL('.', OUT), { recursive: true })
const asOf = new Date().toISOString().slice(0, 10)
await writeFile(
  OUT,
  JSON.stringify({ asOf, source: 'Yahoo Finance (reported annual financials, NSE prices)', count: stocks.length, stocks }, null, 1) + '\n',
)
console.log(`Wrote ${stocks.length} stocks to src/data/stocks.json (as of ${asOf}).`)
if (failed.length) {
  console.log(`Skipped ${failed.length}:\n  ${failed.join('\n  ')}`)
}
