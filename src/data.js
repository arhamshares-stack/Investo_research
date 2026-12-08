// ─────────────────────────────────────────────────────────────
//  All website copy lives here so it can be edited in one place.
//  Items marked [EDIT] are placeholders — replace with real details.
// ─────────────────────────────────────────────────────────────

export const FIRM = {
  brand: 'Arham Quant',
  tagline: 'Research that earns trust',
  email: 'research@example.com', // [EDIT]
  phone: '+91 00000 00000', // [EDIT]
  hours: 'Mon – Fri, 9:30 AM – 6:00 PM IST', // [EDIT]
  registeredName: '[Registered Entity Name]', // [EDIT]
  sebiReg: 'INH000000000', // [EDIT] SEBI Research Analyst registration no.
  bseEnlistment: '0000', // [EDIT] BSE enlistment no.
  office: '[Registered office address, City, State – PIN]', // [EDIT]
  complianceOfficer: '[Name] · compliance@example.com', // [EDIT]
  grievance: '[Name] · grievance@example.com · +91 00000 00000', // [EDIT]
}

export const NAV = [
  { id: 'approach', label: 'Approach' },
  { id: 'research', label: 'How We Research' },
  { id: '/products', label: 'Products' },
  // { id: 'scorecard', label: 'Stock Score' }, // Stock Score hidden for now — re-enable with <Scorecard /> in App.jsx
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

// The research journey, shown as cards in the "Approach" section.
export const APPROACH = [
  {
    icon: 'filter',
    title: 'Define & scan',
    text: 'Establish the investible universe and apply quantitative filters to focus on companies worth studying.',
  },
  {
    icon: 'chart',
    title: 'Quantitative research',
    text: 'Measure FORT indicators to compare, filter and shortlist companies on evidence, not narratives.',
  },
  {
    icon: 'search',
    title: 'Qualitative research',
    text: 'Investigate the business, test assumptions and challenge the numbers before forming a view.',
  },
  {
    icon: 'scale',
    title: 'Investment view',
    text: 'Bring evidence, valuation, risks and conviction together into a considered investment view.',
  },
]

// Previous Approach content (Screen / Score / Research / Monitor), kept for future use.
/*
export const APPROACH_OLD = [
  {
    icon: 'filter',
    title: 'Screen',
    text: 'The listed universe is filtered on liquidity, governance red flags and data quality, so we only spend time on investable companies.',
  },
  {
    icon: 'chart',
    title: 'Score',
    text: 'Every company is scored on five measurable factors: quality, growth, valuation, financial strength and momentum.',
  },
  {
    icon: 'report',
    title: 'Research',
    text: 'High scorers get a full analyst review of the business, management and risks before anything reaches a client.',
  },
  {
    icon: 'refresh',
    title: 'Monitor',
    text: 'Scores are refreshed as results and prices change, with pre-defined review and exit rules for every idea.',
  },
]
*/

// The FORT framework, shown in the "How We Research" section.
export const FORT = [
  {
    letter: 'F',
    name: 'Fundamentals',
    sub: 'Strength and quality of the business',
    q: 'Is the business financially sound, fundamentally strong and backed by credible ownership?',
    quant: { label: 'Ratios & indicators', items: ['ROCE, ROE and operating margins', 'Revenue / PAT growth and cash-flow conversion', 'Debt-to-equity and interest coverage', 'Promoter holding, pledge and ownership changes'] },
    qual: { label: 'Analyst assessment', items: ['Business model, competitive strength and industry position', 'Management credibility, governance and capital allocation', 'Sustainability of profitability and quality of ownership'] },
  },
  {
    letter: 'O',
    name: 'Outlook',
    sub: 'Growth visibility and durability',
    q: 'Can the company sustain growth, and are future expectations supported by business performance?',
    quant: { label: 'Growth & expectations', items: ['3–5 year revenue, EBITDA / operating margin and PAT growth (CAGR)', 'Latest quarterly / annual growth and margin trend', 'Growth consistency and earnings volatility', 'Forward P/E, PEG and earnings estimate revisions'] },
    qual: { label: 'Durability & market view', items: ['Drivers and sustainability of historical growth', 'Longevity of the growth runway and competitive durability', 'Recent results versus management commentary and expectations', 'Market sentiment and credibility of future earnings expectations'] },
  },
  {
    letter: 'R',
    name: 'Risk',
    sub: 'Price and valuation risk',
    q: "Does the current market price adequately reflect the company's fundamentals and growth prospects?",
    quant: { label: 'Price & valuation risk measures', items: ['Beta and standard deviation (price volatility)', 'Maximum drawdown and downside deviation', 'Sharpe ratio / Sortino ratio', 'P/E, P/B and EV/EBITDA versus history and peers', 'PEG and valuation-implied growth expectations'] },
    qual: { label: 'Risk interpretation', items: ['Whether market expectations are already priced in', 'Valuation comfort relative to growth quality and durability', 'Potential for multiple compression and downside', 'Margin of safety at the prevailing price'] },
    note: 'Business, financial and governance risks are assessed under Fundamentals.',
  },
  {
    letter: 'T',
    name: 'Trend / Trigger',
    sub: 'What may change the investment case?',
    q: 'Are momentum and identifiable catalysts supporting the opportunity?',
    quant: { label: 'Track the signals', items: ['Price trend and relative strength', 'Earnings revisions and estimate momentum', 'Volume and delivery trends', 'Institutional ownership changes', 'Sector and industry performance'] },
    qual: { label: 'Understand the catalysts', items: ['New orders, contracts and customer wins', 'Capacity commissioning and ramp-up', 'Product launches and strategic initiatives', 'Regulatory changes and policy developments', 'Industry events and business inflection points'] },
  },
]

export const FORT_WHY = [
  { title: 'Less room for blind spots', text: 'A common checklist prompts analysts to examine all four dimensions instead of focusing on only the most exciting part of a story.' },
  { title: 'Consistency across analysts', text: 'Shared questions and evaluation lenses create a more comparable, repeatable research process across team members.' },
  { title: 'Discipline over narratives', text: 'FORT brings the analysis back to business fundamentals, evidence, valuation and risk, especially when sentiment is intense.' },
]

// The three research products. Each has its own page at #/product/<id>,
// and all three are explained side by side on the Products page (#/products).
export const SERVICES = [
  {
    id: 'sankalp',
    name: 'SANKALP',
    kind: 'Stock Recommendation Service',
    tag: 'Monthly stock recommendation for long-term compounding',
    color: 'green',
    icon: 'trend',
    short: 'One stock each month. Selected for long-term compounding.',
    text: 'A monthly stock recommendation service that identifies fundamentally strong businesses with the potential to compound earnings and shareholder wealth over the long term.',
    role: 'For investors who want to build long-term equity wealth by investing small amounts regularly each month in carefully selected, fundamentally strong stocks.',
    risk: 'Moderate – High',
    riskLevel: 4,
    horizon: 'Long-term',
    structure: 'One new stock every month',
    about: [
      'SANKALP is a monthly stock recommendation service focused on identifying fundamentally strong businesses with the potential to compound earnings and shareholder wealth over the long term.',
      'Each month, we present one carefully researched stock, backed by business fundamentals, growth durability, valuation discipline and a clear long-term investment thesis.',
      'Over time, the monthly additions build gradual diversification. You evaluate each recommendation and decide independently when and how much to invest.',
    ],
    features: [
      'One fundamentally researched stock recommendation every month',
      'Focus on consistent businesses with sustainable earnings growth',
      'Emphasis on business quality, financial strength and compounding potential',
      'Valuation-conscious selection with a long-term investment perspective',
    ],
    stats: [
      { k: 'Monthly', v: 'One researched stock' },
      { k: 'Long term', v: 'Wealth compounding' },
      { k: 'Gradual', v: 'Diversification over time' },
    ],
    process: [
      { t: 'Business research', d: 'Evaluate fundamentals, earnings quality, growth potential, financial strength and competitive positioning.' },
      { t: 'Selective inclusion', d: 'Only businesses that meet our fundamental quality and valuation criteria make the cut.' },
      { t: 'Monthly selection', d: 'One carefully researched stock is recommended each month for long-term wealth creation.' },
      { t: 'Thesis & review', d: 'Rationale, key risks and valuation outlook are defined, then reviewed as the business evolves.' },
    ],
  },
  {
    id: 'edge',
    name: 'EDGE',
    kind: 'Model Portfolio',
    tag: 'Fundamental strength paired with price momentum',
    color: 'teal',
    icon: 'chart',
    short: 'Fundamentals identify the opportunity. Momentum signals the timing.',
    text: 'A focused model portfolio of up to 15 stocks that combines fundamental research with price momentum to find businesses with strong growth potential and improving market recognition.',
    role: 'For growth-oriented investors seeking tactical equity allocation through fundamentally researched businesses supported by positive price momentum.',
    risk: 'High',
    riskLevel: 5,
    horizon: '6 – 12 months',
    structure: 'Up to 15 stocks',
    about: [
      'EDGE combines fundamental research with price momentum to identify businesses demonstrating strong growth potential and improving market recognition. We call this approach Fundamentum.',
      'Fundamental analysis evaluates business quality, earnings growth, financial strength and valuation. Price momentum, including 52-week highs, multi-year breakouts, volumes and relative strength against the Nifty 500, helps identify when market trends support the investment thesis.',
      'The strategy builds a focused portfolio of up to 15 stocks through gradual allocation, with defined review and exit discipline.',
    ],
    features: [
      'Fundamental strength: business quality, earnings growth and financial health',
      'Momentum trigger: price momentum signals when an opportunity is actionable',
      'Relative strength assessed against the Nifty 500',
      'Focused portfolio of up to 15 stocks with defined exit discipline',
    ],
    stats: [
      { k: '15', v: 'Stocks, maximum' },
      { k: 'Fundamentum', v: 'Fundamentals + momentum' },
      { k: 'Tactical', v: 'Equity allocation' },
    ],
    process: [
      { t: 'Momentum scan', d: '52-week highs, multi-year breakouts, volumes and relative strength against the Nifty 500.' },
      { t: 'Fundamental validation', d: 'Earnings quality, growth outlook, financial strength and valuation confirm the momentum is backed by the business.' },
      { t: 'Focused allocation', d: 'A concentrated portfolio of up to 15 fundamentally strong stocks, built gradually.' },
      { t: 'Review & exit', d: 'Business performance, momentum and triggers are monitored against predefined exit criteria.' },
    ],
  },
  {
    id: 'alphashift',
    name: 'SHIFT',
    kind: 'ETF Model Portfolio',
    tag: 'Value & contrarian sector allocation through ETFs',
    color: 'lime',
    icon: 'refresh',
    short: 'Look beyond market consensus. Find value where others see uncertainty.',
    text: 'A data-driven value and contrarian strategy that identifies undervalued or overlooked sectors and emerging themes, and allocates through liquid sector ETFs.',
    role: 'For investors seeking diversified, sector-level exposure through a disciplined value and contrarian approach, with lower dependence on individual company outcomes.',
    risk: 'Low – Moderate',
    riskLevel: 2,
    horizon: 'Through sector cycles',
    structure: 'Sector ETF allocation',
    about: [
      'SHIFT follows a data-driven value and contrarian approach to identify undervalued or overlooked sectors and emerging market themes.',
      'Rather than relying on individual stock selection, the strategy allocates across liquid sector ETFs, seeking opportunities where valuations, market sentiment and sector fundamentals point to an attractive risk-reward.',
      'As relative value and sector opportunities evolve, exposure is rotated, giving diversified, transparent sector exposure with lower reliance on any single company.',
    ],
    features: [
      'Value identification: sectors trading below their potential or historical valuations',
      'Contrarian perspective that looks beyond prevailing market sentiment',
      'Sector rotation as relative value and opportunities evolve',
      'Exposure through liquid ETFs, reducing single-stock dependence',
    ],
    stats: [
      { k: 'Value', v: 'Contrarian approach' },
      { k: 'Sector', v: 'Rotation framework' },
      { k: 'ETF', v: 'Diversified vehicle' },
    ],
    process: [
      { t: 'Theme mapping', d: 'Structural and cyclical themes shaping sector performance are mapped across the economy.' },
      { t: 'Value & sentiment', d: 'Sectors below historical valuations, or overlooked by consensus, are assessed.' },
      { t: 'ETF allocation', d: 'Sector views are expressed through liquid ETFs for diversified, transparent exposure.' },
      { t: 'Sector rotation', d: 'Exposure is reallocated as relative value, fundamentals and opportunities change.' },
    ],
  },
]

// Side-by-side comparison shown on the Products page. Keys match SERVICES ids.
export const COMPARE = [
  { k: 'Product type', sankalp: 'Stock recommendation service', edge: 'Model portfolio', alphashift: 'ETF model portfolio' },
  { k: 'Primary focus', sankalp: 'Fundamentally strong businesses with long-term compounding potential', edge: 'Growth stocks combining fundamental strength with positive price momentum', alphashift: 'Sector themes and overlooked opportunities through liquid ETFs' },
  { k: 'Investment approach', sankalp: 'Long-term fundamental investing', edge: 'Fundamentum: fundamental research + momentum', alphashift: 'Thematic, value & contrarian' },
  { k: 'Portfolio structure', sankalp: 'One new stock recommendation each month', edge: 'Model portfolio of up to 15 stocks', alphashift: 'Sector-level ETF allocation' },
  { k: 'Risk considerations', sankalp: 'Direct equity exposure; risk varies by company and valuation', edge: 'Focused equity exposure; risk varies with growth expectations and momentum', alphashift: 'Sector-level exposure; risk varies with sector concentration and market conditions' },
  { k: 'Research & review', sankalp: 'Reassessed on business performance, valuation and relevant developments', edge: 'Fundamentals, market strength and investment triggers reviewed', alphashift: 'Sector themes, valuations and relative opportunities reviewed' },
  { k: 'Implementation', sankalp: 'You evaluate and invest independently', edge: 'You evaluate and implement the model portfolio independently', alphashift: 'You evaluate and implement the ETF portfolio independently' },
]

// "Which product fits you?" prompts on the Products page.
export const FIT = [
  { id: 'sankalp', want: 'I want to build long-term wealth, one strong business at a time.' },
  { id: 'edge', want: 'I want growth stocks where the business and the price trend agree.' },
  { id: 'alphashift', want: 'I want sector-level exposure and value where the crowd is not looking.' },
]

export const DELIVERABLES = [
  { icon: 'report', title: 'Complete research reports', text: 'Detailed reports with factor scores, investment thesis, key risks, entry zones and exit rules.' },
  { icon: 'refresh', title: 'Quarterly company updates', text: 'Every covered company is reviewed after its quarterly results against the original thesis.' },
  { icon: 'bell', title: 'Entry & exit alerts', text: 'Timely alerts when a stock enters its entry zone or meets a review or exit condition.' },
  { icon: 'chart', title: 'Monthly market outlook', text: 'A monthly view of the market, sectors and macro factors that matter to our coverage.' },
  { icon: 'chat', title: 'Analyst Q&A', text: 'Ask questions about our research and get clarity directly from the analyst team.' },
]

export const EXPECT = {
  can: [
    'Independent, data-driven research with a clear, repeatable process',
    'Clear reasoning behind every idea, including risks and downside',
    'Defined entry zones, review conditions and exit rules',
    'Regular updates as results and conditions change',
    'Transparent communication and a clear grievance process',
  ],
  cannot: [
    'Guaranteed, assured or fixed returns of any kind',
    'Management of your money, portfolio or trading account',
    'Placing trades or executing orders on your behalf',
    'Holding your funds, securities or login credentials',
    'Tips through unofficial channels or unsolicited messages',
  ],
}

export const ONBOARDING = [
  { title: 'Initial contact', text: 'Reach out by email or phone. We explain our services, fees and research process.' },
  { title: 'KYC verification', text: 'Complete KYC as required by SEBI regulations for research analyst clients.' },
  { title: 'Risk profiling & agreement', text: 'We understand your risk profile and you review and accept the client agreement and terms.' },
  { title: 'Secure payment', text: 'Pay the research fee through official, traceable banking channels only.' },
  { title: 'Access research & alerts', text: 'Start receiving research reports, updates and alerts for your chosen service.' },
]

export const FAQS = [
  {
    q: 'Is Arham Quant registered with SEBI?',
    a: 'Yes. We are registered with SEBI as a Research Analyst and enlisted with BSE. Registration numbers are listed in the Contact section. Registration does not guarantee performance or returns.',
  },
  {
    q: 'Do you manage my money or trade on my behalf?',
    a: 'No. We provide research only. All investment decisions and trades are made by you, through your own broker and demat account.',
  },
  {
    q: 'Are returns guaranteed?',
    a: 'No. Investments in the securities market are subject to market risks and returns are never guaranteed. Losses are possible.',
  },
  {
    q: 'Which service is right for me?',
    a: 'SANKALP suits long-term investors who want one carefully researched stock each month. EDGE suits growth-oriented investors who accept higher risk for a focused portfolio of up to 15 stocks. SHIFT suits those who prefer diversified, sector-level exposure through ETFs with a value and contrarian lens. The Products page compares all three side by side.',
  },
  {
    q: 'How are reports and alerts delivered?',
    a: 'Through our official registered channels, such as email, to the contact details verified during onboarding.',
  },
  {
    q: 'How do I raise a complaint?',
    a: 'Contact our grievance officer first. If unresolved, escalate on SEBI SCORES and then the SMART ODR portal.',
  },
  // Stock Score FAQ hidden while the Stock Score section is disabled.
  /* {
    q: 'How is the Stock Score calculated?',
    a: 'Each stock is scored from 0 to 100 on five factors (quality, growth, valuation, financial strength and momentum) using reported financials and price data. The overall score is a weighted average. It is a research screen, not a buy or sell recommendation.',
  }, */
]
