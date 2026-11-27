// ─────────────────────────────────────────────────────────────
//  All website copy lives here so it can be edited in one place.
//  Items marked [EDIT] are placeholders — replace with real details.
// ─────────────────────────────────────────────────────────────

export const FIRM = {
  brand: 'Investo Research',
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
  { id: 'framework', label: 'Our Process' },
  { id: 'services', label: 'Services' },
  { id: 'report', label: 'Sample Report' },
  { id: 'calculator', label: 'SIP Calculator' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

// The FORT Research Framework — four sequential walls, six parameters each.
export const FORT = [
  {
    key: 'F',
    name: 'Fundamental',
    color: 'cyan',
    question: 'Is the business financially strong?',
    summary:
      'We start with the numbers. A company must show real, cash-backed growth, efficient use of capital, a manageable balance sheet and a sensible price.',
    params: [
      { name: 'Revenue & profit growth', criteria: 'Consistent multi-year growth in sales and net profit that is not driven by one-off gains.' },
      { name: 'Operating cash flow', criteria: 'Reported profits are backed by cash, with operating cash flow tracking earnings over time.' },
      { name: 'ROCE', criteria: 'Return on capital employed is assessed against the cost of capital and industry peers.' },
      { name: 'Debt-to-equity', criteria: 'Leverage the business can comfortably service through a full economic cycle.' },
      { name: 'Working capital', criteria: 'Receivable, inventory and payable cycles are stable or improving, not stretching.' },
      { name: 'Fair valuation', criteria: 'Market price is compared with intrinsic value estimates and historical and peer multiples.' },
    ],
    pass:
      'Sustained growth backed by operating cash flow, healthy ROCE, manageable debt, efficient working capital and a price at or below our fair-value range.',
  },
  {
    key: 'O',
    name: 'Overview',
    color: 'green',
    question: 'Is the business well placed to win?',
    summary:
      'Strong numbers need a strong story. We study the industry, the moat, the people running the company and the wider economy before writing a thesis.',
    params: [
      { name: 'Industry growth', criteria: 'Size, growth runway and structural tailwinds or headwinds of the industry.' },
      { name: 'Competitive advantage', criteria: 'Durability of the moat: brand, cost, network, switching costs or regulation.' },
      { name: 'Management quality', criteria: 'Track record, capital allocation decisions, disclosures and alignment with shareholders.' },
      { name: 'Macroeconomic factors', criteria: 'Sensitivity to interest rates, inflation, commodity prices, currency and policy.' },
      { name: 'Market share', criteria: 'Position within the industry and the direction of market share over time.' },
      { name: 'Investment thesis', criteria: 'A clear, written reason why the company can create value, and what would prove it wrong.' },
    ],
    pass:
      'A growing industry, a durable competitive edge, credible management and a clear written investment thesis that holds under current macro conditions.',
  },
  {
    key: 'R',
    name: 'Risk',
    color: 'gold',
    question: 'What could go wrong, and how badly?',
    summary:
      'Before any upside, we look for what can hurt. Governance, pledges, liquidity, valuation and regulation are stress-tested and a downside case is written.',
    params: [
      { name: 'Corporate governance', criteria: 'Related-party transactions, auditor remarks, board independence and disclosure quality.' },
      { name: 'Promoter pledging', criteria: 'Level and trend of pledged promoter holding and the risk of forced selling.' },
      { name: 'Liquidity', criteria: 'Trading volumes and free float, so positions can be entered and exited sensibly.' },
      { name: 'Valuation & regulatory risk', criteria: 'Risk of de-rating from stretched valuations, and exposure to regulatory or policy changes.' },
      { name: 'Downside potential', criteria: 'A written bear case estimating how far the price could fall if the thesis fails.' },
      { name: 'Portfolio allocation', criteria: 'A suggested maximum allocation that reflects the risk identified above.' },
    ],
    pass:
      'No material governance red flags or concerning promoter pledge, adequate liquidity, an acceptable downside case and a defined maximum allocation.',
  },
  {
    key: 'T',
    name: 'Trigger',
    color: 'orange',
    question: 'When to act, and when to step away?',
    summary:
      'A good company at the wrong time can still be a poor idea. The final wall defines the catalyst, the entry zone and the rules for review and exit.',
    params: [
      { name: 'Catalysts', criteria: 'Identifiable events such as capacity additions, margin recovery or sector re-rating.' },
      { name: 'Entry price zone', criteria: 'A defined price range where the risk-reward is considered attractive.' },
      { name: 'Technical confirmation', criteria: 'Price trend, volume and structure supporting the fundamental view.' },
      { name: 'Review conditions', criteria: 'Pre-defined events that prompt a re-assessment of the thesis.' },
      { name: 'Exit rules', criteria: 'Written conditions for exiting, whether the thesis plays out or breaks.' },
      { name: 'Target range & horizon', criteria: 'An expected value range and the investment horizon over which it is assessed.' },
    ],
    pass:
      'An identifiable catalyst, a defined entry zone with technical confirmation, and pre-written review and exit rules with a target range and investment horizon.',
  },
]

// The three research products. Each has its own page at #/product/<id>.
export const SERVICES = [
  {
    id: 'sankalp',
    name: 'SANKALP SIP',
    tag: 'Disciplined, research-driven stock investing',
    color: 'green',
    text: 'A research-driven equity strategy that builds long-term wealth through disciplined, monthly investing in a concentrated portfolio of high-conviction stocks.',
    about: [
      'SANKALP SIP is a research-driven equity investment strategy designed to build long-term wealth through disciplined investing in a concentrated portfolio of high-conviction stocks.',
      'The strategy identifies promising businesses by analysing their fundamentals, growth potential and sectoral opportunities. It follows a systematic investment approach with a 36-month commitment, focusing on cost averaging, valuation discipline and selective stock allocation.',
      'One of its key features is capital recycling: partial exits are made when stocks achieve predefined targets, allowing the recovered capital to be deployed into new opportunities while profits remain invested for potential long-term compounding. SANKALP combines a business-owner mindset with rigorous research and portfolio discipline.',
    ],
    features: [
      'Concentrated portfolio of high-conviction stocks',
      'Systematic 36-month investment commitment',
      'Cost averaging with valuation discipline',
      'Capital recycling through partial exits at targets',
    ],
    stats: [
      { k: '36', v: 'Month commitment' },
      { k: 'SIP', v: 'Monthly, cost-averaged' },
      { k: 'Recycle', v: 'Partial exits at targets' },
    ],
    process: [
      { t: 'Business research', d: 'Fundamentals, growth potential and sectoral opportunities are analysed for every company.' },
      { t: 'Selective allocation', d: 'Only high-conviction businesses enter a concentrated portfolio, with valuation discipline.' },
      { t: 'Monthly accumulation', d: 'A systematic SIP over 36 months averages cost across market cycles.' },
      { t: 'Capital recycling', d: 'Partial exits at predefined targets redeploy capital while profits stay invested.' },
    ],
  },
  {
    id: 'edge',
    name: 'EDGE',
    tag: 'Growth identification through technical & fundamental analysis',
    color: 'gold',
    text: 'A growth-oriented strategy that combines market-strength indicators with detailed fundamental evaluation to find companies with strong growth potential.',
    about: [
      'EDGE is a growth-oriented equity investment strategy that combines market indicators with detailed fundamental business evaluation to identify companies with strong growth potential.',
      'Stocks are evaluated on market strength, including 52-week highs, multi-year breakouts, trading volumes and relative performance against the Nifty 500. These indicators are further supported by fundamental analysis covering sales and profit growth, improving profitability, liquidity and reasonable valuations.',
      'EDGE follows a selective portfolio approach with exposure to up to 15 stocks, supported by continuous market assessment, fundamental reviews, gradual allocation and defined exit discipline. Its objective is to identify emerging opportunities while maintaining a structured and disciplined investment process.',
    ],
    features: [
      '52-week highs, multi-year breakouts & volumes',
      'Relative strength vs the Nifty 500',
      'Growth, profitability & valuation checks',
      'Up to 15 stocks with defined exit discipline',
    ],
    stats: [
      { k: '15', v: 'Stocks, maximum' },
      { k: 'Nifty 500', v: 'Relative-strength benchmark' },
      { k: '2-way', v: 'Technical + fundamental' },
    ],
    process: [
      { t: 'Market strength scan', d: '52-week highs, multi-year breakouts, volumes and relative performance against the Nifty 500.' },
      { t: 'Fundamental check', d: 'Sales and profit growth, improving profitability, liquidity and reasonable valuations.' },
      { t: 'Gradual allocation', d: 'A selective portfolio of up to 15 stocks, built step by step.' },
      { t: 'Review & exit', d: 'Continuous market assessment, fundamental reviews and defined exit discipline.' },
    ],
  },
  {
    id: 'alphashift',
    name: 'AlphaShift',
    tag: 'Data-driven sector rotation through ETFs',
    color: 'cyan',
    text: 'A data-driven sector rotation strategy that captures changing sector leadership by dynamically reallocating capital across sector ETFs.',
    about: [
      'AlphaShift is a data-driven sector rotation investment strategy designed to capture emerging market trends and changing sector leadership through Exchange Traded Funds (ETFs).',
      'Instead of maintaining exposure to the same sectors throughout the market cycle, AlphaShift identifies sectors showing early signs of strength and dynamically reallocates capital towards them.',
      'By investing through ETFs, the strategy provides diversified exposure to selected sectors while reducing dependence on individual stocks. AlphaShift aims to capture sectoral opportunities through systematic research, disciplined allocation and continuous monitoring of changing market trends.',
    ],
    features: [
      'Spots sectors showing early signs of strength',
      'Diversified exposure through sector ETFs',
      'Lower dependence on individual stocks',
      'Continuous monitoring and dynamic rotation',
    ],
    stats: [
      { k: '4', v: 'Stage process' },
      { k: 'ETF', v: 'Diversified vehicle' },
      { k: 'Dynamic', v: 'Capital rotation' },
    ],
    process: [
      { t: 'Theme mapping', d: 'Emerging market themes and trends are mapped across the economy.' },
      { t: 'Sector leadership ranking', d: 'Sectors are ranked on data to find early signs of strength.' },
      { t: 'ETF-based exposure', d: 'Capital is deployed through sector ETFs for diversified exposure.' },
      { t: 'Dynamic capital rotation', d: 'Allocation shifts as sector leadership changes through the cycle.' },
    ],
  },
]

export const SAMPLE_REPORT = {
  company: 'Hypothetical Industries Ltd.',
  sector: 'Industrial Manufacturing',
  scores: { F: 82, O: 76, R: 71, T: 68 },
  risk: 'Moderate',
  horizon: '18 – 36 months',
  allocation: 'Up to 4% of equity portfolio',
  entry: { from: 820, to: 870 },
  target: { from: 1050, to: 1150 },
  review: [
    'Two consecutive quarters of revenue growth below 10%',
    'Operating cash flow falls below 70% of net profit',
    'Any increase in promoter pledge',
    'Change in key management personnel',
  ],
  exit: [
    'Price reaches the upper end of the target range',
    'The investment thesis is broken by a structural change',
    'Material governance concern is identified',
    'Price closes below the defined invalidation level',
  ],
}

export const DELIVERABLES = [
  { icon: 'report', title: 'Complete research reports', text: 'Detailed reports covering all four FORT walls, with scores, thesis, risks and trigger levels.' },
  { icon: 'refresh', title: 'Quarterly company updates', text: 'Every covered company is reviewed after its quarterly results against the original thesis.' },
  { icon: 'bell', title: 'Entry & exit alerts', text: 'Timely alerts when a stock enters its entry zone or meets a review or exit condition.' },
  { icon: 'chart', title: 'Monthly market outlook', text: 'A monthly view of the market, sectors and macro factors that matter to our coverage.' },
  { icon: 'chat', title: 'Analyst Q&A', text: 'Ask questions about our research and get clarity directly from the analyst team.' },
]

export const EXPECT = {
  can: [
    'Independent, process-driven research using the FORT framework',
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
    q: 'Is Investo Research registered with SEBI?',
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
    a: 'SANKALP suits disciplined, long-term monthly investors. EDGE suits investors looking for growth stocks who accept higher risk. AlphaShift suits those who prefer diversified, sector-level exposure through ETFs.',
  },
  {
    q: 'How are reports and alerts delivered?',
    a: 'Through our official registered channels, such as email, to the contact details verified during onboarding.',
  },
  {
    q: 'How do I raise a complaint?',
    a: 'Contact our grievance officer first. If unresolved, escalate on SEBI SCORES and then the SMART ODR portal.',
  },
]
