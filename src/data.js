// ─────────────────────────────────────────────────────────────
//  All website copy lives here so it can be edited in one place.
//  Items marked [EDIT] are placeholders — replace with real details.
// ─────────────────────────────────────────────────────────────

export const FIRM = {
  brand: 'Arham Quant',
  tagline: 'Research. Clarity. Conviction.',
  email: 'compliance@arhamquant.com',
  phone: '+91 261-6794070',
  hours: 'Mon – Sat, 9:30 AM – 6:00 PM IST',
  registeredName: 'ARHAM QUANT RESEARCH PRIVATE LIMITED',
  sebiReg: 'INH000032832',
  bseEnlistment: '7781',
  cin: 'U66190GJ2011PTC066522',
  office: 'U-8, Jolly Plaza, Athwagate, Surat, Gujarat – 395001',
  complianceOfficerName: 'Deval Shah',
  complianceOfficer: 'Deval Shah · compliance@arhamquant.com',
  grievance: 'compliance@arhamquant.com · +91 261-6794070',
  registrationStatus: 'Registered as a Research Analyst with SEBI, registration no. INH000032832',
  complianceEmail: 'compliance@arhamquant.com',
  principalOfficer: 'principalofficer@arham.com', // [EDIT]
  principalOfficerEmail: 'principalofficer@arham.com', // [EDIT]
  // Official social profiles (footer). Plain https links: on a phone with the app installed, iOS and Android
  // open them straight in the Instagram / Facebook / X app; otherwise they open in the browser.
  social: [
    { id: 'instagram', label: 'Instagram', handle: '@arham.quant_official', href: 'https://www.instagram.com/arham.quant_official/' },
    { id: 'facebook', label: 'Facebook', handle: 'Arham Quant', href: 'https://www.facebook.com/profile.php?id=61597664139400' },
    { id: 'x', label: 'X (Twitter)', handle: '@Arhamquant', href: 'https://x.com/Arhamquant' },
  ],
}

/* "Book a free call" schedule, in IST. Matches FIRM.hours above; edit both together.
   days: 0 = Sunday … 6 = Saturday. A slot can be booked only if it starts at least `leadMinutes` from now (IST),
   so at 12:35 PM the 1:00 PM slot is already closed. `closed` lists holidays as 'YYYY-MM-DD'.
   Keep these in step with CALL_* in google-apps-script/inquiry.gs, which re-checks every booking. */
export const CALL = {
  days: [1, 2, 3, 4, 5, 6], // Mon – Sat
  start: '09:30',
  end: '18:00', // last slot starts 30 min before this
  stepMinutes: 30,
  leadMinutes: 30,
  daysShown: 7,
  closed: [], // e.g. ['2026-12-25']
  callMinutes: 15,
}

// Header navigation. `href` is a hash: "#/..." opens a page, "#id" scrolls to a homepage section.
export const NAV = [
  { id: 'home', label: 'Home', href: '#home' },
  {
    id: 'products',
    label: 'Products',
    items: [
      {
        label: 'Our Products',
        children: [
          {
            label: 'SANKALP',
            desc: 'One stock each month, for long-term compounding',
            href: '#/product/sankalp',
            tone: 'green',
          },
          {
            label: 'EDGE',
            desc: 'Up to 15 stocks: fundamentals + price momentum',
            href: '#/product/edge',
            tone: 'navy',
          },
          {
            label: 'SHIFT',
            desc: 'Emerging sector themes through high-liquidity ETFs',
            href: '#/product/alphashift',
            tone: 'gold',
          },
        ],
      },
      { label: 'Product Comparison Matrix', desc: 'Compare SANKALP, EDGE and SHIFT side by side', href: '#/compare' },
      {
        label: 'Find Your Perfect Product',
        desc: 'Answer 3 quick questions to see which product suits you',
        href: '#/matcher',
      },
    ],
  },
  {
    id: 'desk',
    label: 'Investor Desk',
    items: [
      {
        label: 'SEBI Investor Charter',
        desc: 'Investor rights and duties, client terms and our regulatory details',
        href: '#/desk/charter',
      },
      {
        label: 'Disclosures & Grievances',
        desc: 'What you get, what we don’t do, complaint data and escalation',
        href: '#/desk/disclosures',
      },
      {
        label: 'Research FAQs',
        desc: 'Searchable answers on SEBI rules, products and the FORT process',
        href: '#/desk/faqs',
      },
    ],
  },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

// Research process: five stages, shown on the homepage.
export const JOURNEY = [
  {
    title: 'Define & Scan',
    text: 'Define the investible universe and use initial quantitative filters to identify companies worth researching.',
    tone: 'navy',
  },
  {
    title: 'Quantitative Research',
    text: 'Evaluate shortlisted companies using FORT indicators to measure their fundamentals, outlook, risk, and triggers.',
    tone: 'green',
  },
  {
    title: 'Qualitative Research',
    text: 'Investigate the business, test assumptions, and challenge the numbers.',
    tone: 'gold',
  },
  { title: 'Investment View', text: 'Bring evidence, valuation, risks, and conviction together.', tone: 'teal' },
  { title: 'Review & Refresh', text: 'Track results, triggers, and changes to the investment thesis.', tone: 'deep' },
]

// The FORT framework. `pre` + `letter` + `post` builds the title, e.g. "Growth " + "O" + "utlook".
export const FORT = [
  {
    id: 'fort-f',
    pre: '',
    letter: 'F',
    post: 'undamental Soundness',
    short: 'Fundamental',
    tone: 'white',
    examines: 'The strength and quality of the business.',
    quant: [
      'ROCE, ROE, and operating margins',
      'Revenue and PAT growth, and cash-flow conversion',
      'Debt/equity and interest coverage',
      'Promoter holding, pledge, and ownership changes',
    ],
    qual: [
      'Business model, competitive strength, and industry position',
      'Management credibility, governance, and capital allocation',
      'Sustainability of profitability and quality of ownership',
    ],
    core: 'Is the company financially sound, fundamentally strong, and supported by credible ownership?',
  },
  {
    id: 'fort-o',
    pre: 'Growth ',
    letter: 'O',
    post: 'utlook',
    short: 'Outlook',
    tone: 'blue',
    examines: 'Growth visibility and durability.',
    quant: [
      '3–5 year revenue, EBITDA/operating margin, and PAT CAGR',
      'Latest quarterly and annual growth and margin trends',
      'Consistency and earnings volatility',
      'Forward P/E, PEG, and estimate revisions',
    ],
    qual: [
      'Drivers and sustainability of historical growth',
      'Growth runway and competitive durability',
      'Results against management commentary and expectations',
      'Market sentiment and credibility of future earnings expectations',
    ],
    core: 'Can the company sustain growth, and are expectations supported by performance?',
  },
  {
    id: 'fort-r',
    pre: 'Market ',
    letter: 'R',
    post: 'isk',
    short: 'Risk',
    tone: 'red',
    examines: 'Price and valuation risk.',
    quant: [
      'Beta and standard deviation',
      'Maximum drawdown and downside deviation',
      'P/E, P/B, and EV/EBITDA relative to history and peers',
      'PEG and valuation-implied growth',
    ],
    qual: [
      'Expectations already reflected in the price',
      'Valuation comfort relative to growth quality and durability',
      'Multiple-compression and downside risk',
      'Margin of safety',
    ],
    core: 'Is the current market price justified by the company’s growth prospects, and what downside risk could investors face if expectations are not met?',
  },
  {
    id: 'fort-t',
    pre: 'Investment ',
    letter: 'T',
    post: 'rigger',
    short: 'Trigger',
    tone: 'green',
    examines: 'What may change the investment case.',
    quant: [
      'Price trend and relative strength',
      'Earnings revisions and estimate momentum',
      'Volume and delivery',
      'Institutional ownership changes',
      'Sector and industry performance',
    ],
    qual: [
      'Orders, contracts, and customer wins',
      'Capacity commissioning and ramp-up',
      'Product launches and strategic initiatives',
      'Regulatory or policy developments',
      'Industry events and potential inflection points',
    ],
    core: 'Are momentum or catalysts supporting the opportunity?',
  },
]

export const DISCIPLINE = [
  {
    title: 'Fewer blind spots',
    text: 'A shared checklist helps prevent important questions from being overlooked.',
    tone: 'green',
  },
  {
    title: 'Consistency across analysts',
    text: 'Common questions support a repeatable research process.',
    tone: 'blue',
  },
  {
    title: 'Discipline over narratives',
    text: 'Research returns to fundamentals, evidence, valuation, and risk rather than relying on an appealing story.',
    tone: 'gold',
  },
]

// The three research products. Each has its own page at #/product/<id>,
// and all three are compared side by side in the Product Comparison Matrix (#/compare).
export const SERVICES = [
  {
    id: 'sankalp',
    number: '01',
    name: 'SANKALP',
    kind: 'Stock Recommendation Service',
    nick: 'Monthly Compounders',
    tag: 'Monthly stock recommendation focused on long-term compounding',
    color: 'green',
    icon: 'trend',
    short: 'One stock each month. Selected for long-term compounding.',
    subtitle: 'One carefully researched stock each month backed by fundamentals and valuation discipline',
    text: 'A monthly stock recommendation service that identifies fundamentally strong businesses with the potential to compound earnings and shareholder wealth over the long term.',
    roleLabel: 'Intended Role',
    role: 'Designed for investors who aim to build long-term equity wealth by investing small amounts regularly each month in carefully selected, fundamentally strong stocks.',
    risk: 'Moderate – High',
    riskLevel: 4,
    horizon: 'Long-term compounding',
    approach: 'Monthly stock recommendation',
    structure: 'One new stock every month',
    about: [
      'SANKALP is a monthly stock recommendation service focused on identifying fundamentally strong businesses with the potential to compound earnings and shareholder wealth over the long term.',
      'Each month, we present one carefully researched stock, backed by business fundamentals, growth durability, valuation discipline, and a long-term investment thesis.',
      'Over time, the monthly additions build gradual diversification. You evaluate each recommendation and decide independently when and how much to invest.',
    ],
    featuresLabel: 'Key Highlights',
    features: [
      'One fundamentally researched stock recommendation every month',
      'Focus on consistent businesses with sustainable earnings growth',
      'Emphasis on business quality, financial strength, and compounding potential',
      'Valuation-conscious selection with a long-term investment perspective',
    ],
    coverage: ['One Stock Monthly', 'Long-Term Compounding', 'Business Quality', 'Gradual Diversification'],
    stats: [
      { k: 'Monthly', v: 'One Stock' },
      { k: 'Long Term', v: 'Wealth Compounding' },
      { k: 'Diversification', v: 'Gradual Diversification' },
    ],
    process: [
      {
        t: 'Business Research',
        d: 'Evaluate business fundamentals, earnings quality, growth potential, financial strength, and competitive positioning.',
      },
      {
        t: 'Selective Inclusion',
        d: 'Select only businesses that meet our fundamental quality and valuation criteria.',
      },
      {
        t: 'Monthly Stock Selection',
        d: 'Identify and recommend one carefully researched stock each month with potential for long-term wealth creation.',
      },
      {
        t: 'Investment Thesis & Review',
        d: 'Define the investment rationale, key risks, and valuation outlook. Review the thesis as business fundamentals and market conditions evolve.',
      },
    ],
  },
  {
    id: 'edge',
    number: '02',
    name: 'EDGE',
    kind: 'Model Portfolio',
    nick: 'Fundamentum Growth',
    tag: 'Fundamental strength paired with price momentum for tactical equity allocation',
    color: 'teal',
    icon: 'chart',
    short: 'Fundamentals identify the opportunity. Momentum signals the timing.',
    subtitle: 'Focused portfolio of up to 15 stocks combining business fundamentals with price momentum',
    text: 'A focused model portfolio of up to 15 stocks that combines fundamental research with price momentum to find businesses with strong growth potential and improving market recognition.',
    roleLabel: 'Investment Role',
    role: 'Designed for growth-oriented investors seeking tactical equity allocation through fundamentally researched businesses supported by positive price momentum.',
    risk: 'High',
    riskLevel: 5,
    horizon: '6 – 12 months',
    approach: 'Fundamentum: fundamentals + momentum',
    structure: 'Up to 15 stocks',
    about: [
      'EDGE combines fundamental research with price momentum to identify businesses demonstrating strong growth potential and improving market recognition.',
      'Fundamental analysis evaluates business quality, earnings growth, financial strength, and valuation. Price momentum helps identify opportunities where market trends support the investment thesis.',
      'The strategy seeks to build a focused portfolio of up to 15 stocks, combining business fundamentals with market strength and disciplined investment decisions.',
    ],
    featuresLabel: 'Our Approach',
    features: [
      'Fundamental Strength — Focus on business quality, earnings growth, and financial health.',
      'Momentum Trigger — Use price momentum to help identify when an opportunity becomes actionable.',
      'Relative Strength — Assess performance against the Nifty 500.',
      'Focused Portfolio — Up to 15 stocks with defined review and exit discipline.',
    ],
    coverage: ['Up to 15 Stocks', 'Nifty 500 Relative Strength', 'Price Momentum + Fundamental', 'Exit Discipline'],
    stats: [
      { k: 'Fundamentum', v: 'Momentum + Fundamental' },
      { k: 'Allocation', v: 'Tactical' },
      { k: 'Portfolio', v: 'Up to 15 Stocks' },
    ],
    process: [
      {
        t: 'Market & Momentum Scan',
        d: 'Identify emerging market strength through 52-week highs, multi-year breakouts, trading volumes, and relative strength against the Nifty 500.',
      },
      {
        t: 'Fundamental Validation',
        d: 'Evaluate business soundness, earnings quality, growth outlook, financial strength, and valuation to validate that momentum is supported by fundamentals.',
      },
      {
        t: 'Focused Portfolio Allocation',
        d: 'Build a concentrated portfolio of up to 15 fundamentally strong stocks supported by positive price momentum.',
      },
      {
        t: 'Ongoing Review & Exit',
        d: 'Monitor business performance, price momentum, and investment triggers. Act according to predefined review and exit criteria.',
      },
    ],
  },
  {
    id: 'alphashift',
    number: '03',
    name: 'SHIFT',
    kind: 'ETF Model Portfolio',
    nick: 'Value & Contrarian',
    tag: 'Sectors and emerging themes, positioned early, held through high-liquidity ETFs',
    color: 'lime',
    icon: 'refresh',
    short: 'Find the sectors about to grow. Own them before the crowd does.',
    subtitle: 'Research-backed ETF positions in sectors and themes entering their next growth phase',
    text: 'An ETF model portfolio that looks for sectors and emerging market themes at an early stage of growth, tests every idea with financial research, and invests only through highly liquid ETFs.',
    roleLabel: 'Intended Role',
    role: 'Designed for investors who want to take part in sector and theme-level growth over a 1–3 year horizon, without having to pick and track individual companies.',
    risk: 'Low – Moderate',
    riskLevel: 2,
    horizon: '1 – 3 years',
    approach: 'Thematic · value & contrarian',
    structure: 'Sector rotation',
    about: [
      'SHIFT looks for sectors and themes that are about to enter a growth phase, such as emerging market themes, where demand, policy support or earnings are starting to turn but prices do not yet fully reflect it.',
      'No theme enters the portfolio on a story alone. We back each one with financial research: sector earnings trends, valuations against history, and the financial health of the companies inside the ETF.',
      'We prioritise high-liquidity sectors and ETFs with strong trading volumes, so positions can be built and exited smoothly. When a theme matures or a stronger one appears, capital moves to the new opportunity.',
    ],
    featuresLabel: 'What Sets SHIFT Apart',
    features: [
      'Early-Stage Themes — Position in sectors before their growth is widely recognised by the market.',
      'Research Before Allocation — Earnings, valuation, and balance-sheet checks support every sector view.',
      'Liquidity First — Preference for high-liquidity sectors and ETFs with deep volumes and tight spreads.',
      'Contrarian When Warranted — Act against prevailing sentiment when the data points the other way.',
    ],
    coverage: ['Emerging Market Themes', 'Financial Research', 'High-Liquidity ETFs', '1–3 Year Horizon'],
    stats: [
      { k: 'Horizon', v: '1 – 3 Years' },
      { k: 'Focus', v: 'Emerging Themes' },
      { k: 'Vehicle', v: 'Liquid ETFs' },
    ],
    process: [
      {
        t: 'Spot the Next Theme',
        d: 'Track economic, policy, and demand signals to find sectors and emerging market themes nearing a growth phase.',
      },
      {
        t: 'Financial Research',
        d: 'Study sector earnings momentum, valuations versus history, and the financial strength of the underlying companies.',
      },
      {
        t: 'Liquidity Screen & Selection',
        d: 'Pick the ETF that gives the cleanest exposure to the theme, with priority to high trading volumes and low tracking error.',
      },
      {
        t: 'Review & Rotate',
        d: 'Re-check each theme as conditions change; trim maturing themes and move into the next opportunity within the 1–3 year view.',
      },
    ],
  },
]

// Side-by-side comparison (Products page). Keys match SERVICES ids.
export const COMPARE = [
  {
    k: 'Product Type',
    sankalp: 'Stock Recommendation Service',
    edge: 'Model Portfolio',
    alphashift: 'Model Portfolio',
  },
  {
    k: 'Primary Focus',
    sankalp: 'Monthly recommendations of fundamentally strong businesses with long-term compounding potential',
    edge: 'Growth-oriented stocks combining fundamental strength with positive price momentum',
    alphashift: 'Sectors and emerging market themes entering a growth phase, held through high-liquidity ETFs',
  },
  {
    k: 'Investment Approach',
    sankalp: 'Long-Term Fundamental Investing',
    edge: 'Fundamentum: Fundamental Research + Momentum',
    alphashift: 'Thematic · Value & Contrarian',
  },
  {
    k: 'Risk Considerations',
    sankalp: 'Direct equity exposure; risks vary by company and valuation',
    edge: 'Focused equity exposure; risks vary with growth expectations and market momentum',
    alphashift: 'Sector-level ETF exposure; risks vary with sector concentration and market conditions',
  },
  {
    k: 'Investment Role',
    sankalp: 'Long-term wealth creation through considered monthly stock recommendations',
    edge: 'Tactical equity allocation through a focused stock portfolio',
    alphashift: 'Thematic sector allocation through ETF-based portfolios',
  },
  {
    k: 'Portfolio Structure',
    sankalp: 'Individual stock recommendations',
    edge: 'Model portfolio of up to 15 stocks',
    alphashift: 'Sector rotation through liquid ETFs',
  },
  {
    k: 'Research & Review',
    sankalp: 'Research reassessment based on business performance, valuation, and relevant developments',
    edge: 'Review of fundamentals, market strength, and investment triggers, as relevant',
    alphashift: 'Review of sector themes, valuations, relative opportunities, and changing market conditions',
  },
  {
    k: 'Implementation',
    sankalp: 'Investors evaluate and implement recommendations independently',
    edge: 'Model portfolio research for investors to evaluate and implement independently',
    alphashift: 'ETF-based model portfolio research for investors to evaluate and implement independently',
  },
]

// "Which product sounds like you?" prompts on the Products page.
export const FIT = [
  { id: 'sankalp', want: 'I want to build long-term wealth, one strong business at a time.' },
  { id: 'edge', want: 'I want growth stocks where the business and the price trend agree.' },
  { id: 'alphashift', want: 'I want sector-level exposure and value where the crowd is not looking.' },
]

// "Find Your Perfect Product" quiz (#/matcher). Option keys: a product id, or 'combo'.
export const QUIZ = [
  {
    id: 'goal',
    question: 'What would you primarily like to achieve through this research product?',
    options: [
      {
        key: 'sankalp',
        label: 'Build long-term wealth through individual businesses',
        detail: 'Explore fundamentally strong companies with potential for long-term earnings and wealth compounding.',
      },
      {
        key: 'edge',
        label: 'Participate in growth opportunities',
        detail:
          'Identify businesses demonstrating growth potential, supported by fundamental strength and market momentum.',
      },
      {
        key: 'alphashift',
        label: 'Explore sectoral themes and overlooked opportunities',
        detail: 'Identify value and contrarian opportunities across sectors through ETF-based model portfolios.',
      },
      {
        key: 'combo',
        label: 'Build a more diversified research approach',
        detail: 'Combine different investment styles and market opportunities within my overall portfolio.',
      },
    ],
  },
  {
    id: 'approach',
    question: 'Which investment approach best reflects your preference?',
    options: [
      {
        key: 'sankalp',
        label: 'Fundamental Investing',
        detail: 'I prefer understanding business quality, financial strength, growth outlook, and valuation.',
      },
      {
        key: 'edge',
        label: 'Fundamental + Momentum',
        detail: 'I prefer fundamentally sound businesses where price momentum supports the investment thesis.',
      },
      {
        key: 'alphashift',
        label: 'Thematic & Contrarian Investing',
        detail:
          'I prefer identifying sectoral themes, overlooked opportunities, and areas where market expectations may be changing.',
      },
      {
        key: 'combo',
        label: 'A combination of approaches',
        detail:
          'I prefer combining fundamental stock research, growth-oriented investing, and thematic sector exposure.',
      },
    ],
  },
  {
    id: 'usage',
    question: 'How would you prefer to use research within your portfolio?',
    options: [
      {
        key: 'sankalp',
        label: 'Individual Stock Recommendations',
        detail: 'I prefer reviewing stock recommendations and deciding independently when and how much to invest.',
      },
      {
        key: 'edge',
        label: 'Focused Equity Model Portfolio',
        detail: 'I prefer a structured research model portfolio focused on selected growth stocks.',
      },
      {
        key: 'alphashift',
        label: 'Thematic ETF Model Portfolio',
        detail: 'I prefer sector-level exposure through ETFs based on identified themes and research views.',
      },
      {
        key: 'combo',
        label: 'Multiple Portfolio Approaches',
        detail: 'I prefer combining individual stock recommendations with one or more model portfolio strategies.',
      },
    ],
  },
]

export const QUIZ_RESULTS = {
  sankalp: {
    title: 'SANKALP',
    subtitle: 'Monthly Stock Recommendation Service',
    text: 'For investors interested in long-term fundamental stock investing through monthly research recommendations.',
  },
  edge: {
    title: 'EDGE',
    subtitle: 'Fundamentum Model Portfolio',
    text: 'For investors seeking focused growth-oriented equity exposure combining fundamental research and price momentum.',
  },
  alphashift: {
    title: 'SHIFT',
    subtitle: 'Thematic ETF Model Portfolio',
    text: 'For investors interested in sectoral themes, value and contrarian opportunities, and ETF-based allocation.',
  },
  'sankalp+edge': {
    title: 'SANKALP + EDGE',
    subtitle: 'Product Combination',
    text: 'Long-term stock recommendations combined with a focused growth model portfolio.',
  },
  'edge+alphashift': {
    title: 'EDGE + SHIFT',
    subtitle: 'Product Combination',
    text: 'Growth-oriented equity exposure combined with thematic sector allocation.',
  },
  'sankalp+alphashift': {
    title: 'SANKALP + SHIFT',
    subtitle: 'Product Combination',
    text: 'Individual stock research combined with value-oriented thematic ETF exposure.',
  },
  all: {
    title: 'SANKALP + EDGE + SHIFT',
    subtitle: 'Full Research Suite Combination',
    text: 'A combination of monthly stock recommendations, focused growth investing, and thematic sector strategies.',
  },
}

export const QUIZ_DISCLAIMER =
  'Your result reflects the research approaches that appear closest to your stated preferences. Product combinations are intended to help explore different research styles and do not imply portfolio suitability or a recommended allocation.'

export const DELIVERABLES = [
  {
    icon: 'report',
    title: 'Research Reports',
    text: 'Research views on selected companies or ETFs, covering FORT-based assessment, investment rationale, key risks, and relevant price levels or review considerations, where applicable.',
  },
  {
    icon: 'refresh',
    title: 'Periodic Research Updates',
    text: 'Research reassessments based on quarterly results, material developments, or changes in the investment thesis and relevant financial indicators, as appropriate.',
  },
  {
    icon: 'bell',
    title: 'Research & View Updates',
    text: 'Updates on relevant price levels, investment triggers, or research considerations, wherever considered suitable.',
  },
  {
    icon: 'chart',
    title: 'Market Perspective',
    text: 'Perspectives on market conditions, sector trends, market leadership, and macroeconomic factors relevant to the research coverage.',
  },
  {
    icon: 'chat',
    title: 'Analyst Interaction',
    text: 'Clarifications on published research, methodology, and key risk considerations, subject to availability and applicable policies.',
  },
]

export const EXPECT = {
  can: [
    'Independent research built on a consistent quantitative and qualitative process',
    'Clear documentation of the thesis, valuation context, and downside risks',
    'Defined entry zones, review triggers, and exit conditions stated upfront',
    'Ongoing updates as quarterly results and market signals evolve',
    'Transparent disclosures and a formal SEBI-compliant grievance mechanism',
  ],
  cannot: [
    'Guaranteed, assured, or fixed returns of any kind',
    'Discretionary management of your money, portfolio, or trading account',
    'Placing trades or executing orders on your behalf',
    'Holding your funds, demat securities, or account login credentials',
    'Informal stock tips via unofficial channels or unsolicited messages',
  ],
}

// Research FAQs (Investor Desk). `cat` drives the category filter.
export const FAQ_CATS = ['All', 'SEBI & Compliance', 'Products', 'Process']
export const FAQS = [
  {
    cat: 'SEBI & Compliance',
    q: 'Is Arham Quant registered with SEBI?',
    a: `Yes. We are registered with SEBI as a Research Analyst (registration no. ${FIRM.sebiReg}). Registration details are listed in the SEBI Investor Charter on the Investor Desk. Registration does not guarantee performance or returns.`,
  },
  {
    cat: 'SEBI & Compliance',
    q: 'Do you manage my money or trade on my behalf?',
    a: 'No. We provide research only. All investment decisions and trades are made by you, through your own broker and demat account.',
  },
  {
    cat: 'SEBI & Compliance',
    q: 'Are returns guaranteed?',
    a: 'No. Investments in the securities market are subject to market risks and returns are never guaranteed. Losses are possible.',
  },
  {
    cat: 'Products',
    q: 'Which product is right for me?',
    a: 'SANKALP suits long-term investors who want one carefully researched stock each month. EDGE suits growth-oriented investors who accept higher risk for a focused portfolio of up to 15 stocks. SHIFT suits those who prefer diversified, sector-level exposure through ETFs with a value and contrarian lens. “Find Your Perfect Product” can help you narrow it down.',
  },
  {
    cat: 'Process',
    q: 'What is the FORT framework?',
    a: 'FORT stands for Fundamental soundness, growth Outlook, market Risk and investment Trigger. Every company is examined on all four, both quantitatively and qualitatively, so the key questions stay the same whoever does the research.',
  },
  {
    cat: 'Process',
    q: 'How are reports and alerts delivered?',
    a: 'Through our official registered channels, such as email, to the contact details verified during onboarding.',
  },
  {
    cat: 'SEBI & Compliance',
    q: 'How do I raise a complaint?',
    a: 'Contact our grievance desk first. If unresolved, escalate on SEBI SCORES and then the SMART ODR portal.',
  },
  {
    cat: 'Products',
    q: 'How do SANKALP, EDGE and SHIFT differ from one another?',
    a: 'SANKALP adds one fundamentally researched stock each month for long-term compounding. EDGE builds a focused portfolio of up to 15 stocks that combine fundamental strength with price momentum. SHIFT takes value and contrarian sector positions through liquid ETFs. The Product Comparison Matrix sets them side by side.',
  },
  {
    cat: 'Products',
    q: 'Can I subscribe to more than one product?',
    a: 'Yes. Many investors combine products to blend styles, for example SANKALP for long-term compounding alongside SHIFT for sector exposure. Combinations reflect research styles only and are not a recommended allocation.',
  },
  {
    cat: 'Process',
    q: 'How does onboarding work?',
    a: 'Send an enquiry, complete mandatory KYC, review and accept the client terms (MITC), and pay the research fee through official banking channels only. Research is then delivered to your verified contact details.',
  },
]

// ── Investor Desk ────────────────────────────────────────────
export const INVESTOR_CHARTER = {
  vision: 'Invest with knowledge & safety.',
  mission:
    'Every investor should be able to invest in the right investment products based on their needs, manage and monitor them to meet their goals, access reports and enjoy financial wellness.',
  business: [
    'Publish research reports based on the research activities of the Research Analyst.',
    'Provide an independent, unbiased view on securities.',
    'Offer unbiased recommendations, disclosing financial interests in recommended securities.',
    'Base research recommendations on publicly available information and known observations.',
    'Conduct an annual audit and disclose all conflicts of interest.',
  ],
  dos: [
    'Always deal with SEBI-registered Research Analysts and verify registration on the SEBI website.',
    'Pay research fees only through official banking channels and keep the payment receipts.',
    'Read all disclosures, risk factors and terms before acting on any research report.',
    'Use SEBI SCORES or SMART ODR if any grievance remains unresolved.',
  ],
  donts: [
    'Do not share demat login credentials, OTPs or trading account passwords with anyone.',
    'Do not fall for promises of assured, guaranteed or fixed stock market returns.',
    'Do not transfer funds to personal bank accounts or act on unsolicited social-media tips.',
  ],
}

// Most Important Terms & Conditions.
export const MITC = [
  {
    title: 'Scope of Service',
    summary: 'Independent equity and ETF research only. No execution or custody.',
    detail:
      'We provide independent equity and ETF research and recommendations only. We do not execute trades, provide discretionary or non-discretionary portfolio management, handle funds, or hold client funds, demat accounts or securities.',
    tone: 'navy',
  },
  {
    title: 'Fee & Payment Rules',
    summary: 'A SEBI-regulated fee, paid through traceable banking channels only.',
    detail:
      'Research fees are charged in line with SEBI Research Analyst regulations, including the statutory fee caps for individual and HUF clients. Payment is accepted only through official, traceable banking channels (NEFT / IMPS / RTGS / UPI / cheque), never in cash or into personal accounts.',
    tone: 'green',
  },
  {
    title: 'Risk & No-Guarantee',
    summary: 'Market investments carry risk; registration does not guarantee returns.',
    detail:
      'Investments in the securities market are subject to market risks, including loss of principal. Registration granted by SEBI, enlistment with BSE and certification from NISM in no way guarantee the performance of the Research Analyst or assure returns to investors.',
    tone: 'gold',
  },
  {
    title: 'Client Consent & KYC',
    summary: 'Mandatory KYC and explicit acceptance of these terms before onboarding.',
    detail:
      'KYC verification (PAN, identity and contact details) and written or electronic consent to these terms and the client agreement are required before paid onboarding and delivery of research.',
    tone: 'teal',
  },
]

export const DISCLOSURES = [
  {
    icon: 'cpu',
    label: 'Technology & Tool Disclosure',
    title: 'AI & quantitative tool usage',
    points: [
      {
        h: 'Quantitative models with human validation',
        t: 'We use proprietary quantitative research models and data-processing tools to evaluate and rank equities and ETFs on fundamental, valuation, risk and market-signal parameters. Every output goes through structured analyst validation.',
      },
      {
        h: 'Scope, oversight & confidentiality',
        t: 'Automated and AI-assisted tools are used only for data aggregation and quantitative scoring. Final research views remain subject to analyst oversight, and client and research data are kept confidential at all times.',
      },
    ],
  },
  {
    icon: 'scale',
    label: 'Standard Disclosures',
    title: 'Conflict of interest',
    points: [
      {
        h: 'Ownership & holdings',
        t: 'The Research Analyst, the registered entity or its associates may or may not hold positions in covered securities. Report-level ownership and financial-interest disclosures are stated in every published research report, as SEBI RA regulations require.',
      },
      {
        h: 'Compensation & editorial independence',
        t: 'We have received no compensation from any company covered in our research in the past 12 months, have no investment banking, merchant banking or brokerage relationship with covered companies, and work with full editorial independence.',
      },
    ],
  },
]

// SEBI Annexure-B complaint data. [EDIT] month / figures each month.
export const COMPLAINT_MONTH = '[EDIT Month / Year]'
export const COMPLAINT_MONTHLY = [
  { source: 'Directly from investors', start: 0, received: 0, resolved: 0, pending: 0, over3: 0, avg: '0 days' },
  { source: 'SEBI (SCORES)', start: 0, received: 0, resolved: 0, pending: 0, over3: 0, avg: '0 days' },
  { source: 'Other sources (if any)', start: 0, received: 0, resolved: 0, pending: 0, over3: 0, avg: '0 days' },
  { source: 'Grand total', start: 0, received: 0, resolved: 0, pending: 0, over3: 0, avg: '0 days', total: true },
]
export const COMPLAINT_ANNUAL = [
  { year: 'FY 2023–24 [EDIT]', carried: 0, received: 0, resolved: 0, pending: 0 },
  { year: 'FY 2024–25 [EDIT]', carried: 0, received: 0, resolved: 0, pending: 0 },
  { year: 'FY 2025–26 (YTD) [EDIT]', carried: 0, received: 0, resolved: 0, pending: 0 },
]
