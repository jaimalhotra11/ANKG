// Typed blog content. Body is a small block union rendered by
// src/components/ArticleBody.tsx — keeps articles data-driven without
// resorting to raw HTML strings or an MDX toolchain.

import { images } from '@/lib/images'

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string }

export interface Post {
  slug: string
  title: string
  excerpt: string
  category: string
  categoryColor: string
  date: string
  readingTime: string
  image: string
  body: Block[]
}

export const categories = ['All', 'GST', 'Income Tax', 'TDS', 'ROC / MCA', 'Startup', 'NBFC', 'Succession']

export const posts: Post[] = [
  {
    slug: 'gst-return-filing-guide',
    title: 'GST Return Filing in 2026: GSTR-1, GSTR-3B, IMS and the Annual Return',
    excerpt:
      'A practical walkthrough of how the GST return-filing system fits together today — outward supply reporting, the Invoice Management System, monthly payment of tax, and annual reconciliation — and where businesses most often go wrong.',
    category: 'GST',
    categoryColor: 'bg-emerald-50 text-emerald-700',
    date: '2026-07-02',
    readingTime: '8 min read',
    image: images.deskLedgerBook,
    body: [
      { type: 'p', text: 'For most registered businesses, GST compliance today revolves around three recurring tasks: reporting outward supplies, reconciling inward supplies through the Invoice Management System (IMS), and paying tax through the monthly summary return. Understanding how these pieces connect — rather than treating each filing as an isolated chore — is what keeps a business audit-ready and refund-eligible.' },
      { type: 'h2', text: 'The core filing cycle' },
      { type: 'p', text: 'GSTR-1 captures the details of outward supplies (sales) for the period and feeds directly into your recipients\' input tax credit ledgers. GSTR-3B is the summary return used to declare tax liability and pay tax, taking into account eligible input tax credit. Businesses under the QRMP (Quarterly Return, Monthly Payment) scheme file GSTR-1 and GSTR-3B quarterly but still deposit tax monthly through a challan.' },
      { type: 'p', text: 'The two returns are meant to reconcile with each other and with your books. A persistent mismatch between GSTR-1 and GSTR-3B is one of the most common triggers for a GST department notice, so monthly reconciliation — not just annual reconciliation — is worth building into your accounting routine.' },
      { type: 'h2', text: 'Invoice Management System (IMS)' },
      { type: 'p', text: 'GSTN introduced the Invoice Management System to let recipients accept, reject, or keep pending each invoice reported by their suppliers before that credit flows into GSTR-2B. This shifts input tax credit reconciliation from a once-a-month bulk exercise to an ongoing, invoice-level review.' },
      { type: 'ul', items: [
        'Accepted invoices flow into GSTR-2B and become available as eligible credit.',
        'Rejected invoices are excluded — useful when a supplier has wrongly reported a transaction against your GSTIN.',
        'Pending invoices carry forward for review in a later period, which is useful when goods or services have not yet been received.',
      ] },
      { type: 'p', text: 'Businesses that ignore IMS and rely purely on the auto-populated GSTR-3B figures risk either under-claiming credit that is genuinely available, or carrying forward credit on invoices that should have been rejected.' },
      { type: 'h2', text: 'The annual return and reconciliation statement' },
      { type: 'p', text: 'GSTR-9 is the annual return consolidating the year\'s outward and inward supply data, tax paid, and input tax credit claimed. Businesses crossing the applicable turnover threshold for a given financial year must also file GSTR-9C, a reconciliation statement comparing GST returns with audited financial statements, along with a self-certification.' },
      { type: 'p', text: 'The most common annual-return issues we see are: credit claimed in GSTR-3B that was never actually reflected in GSTR-2B, HSN-wise summary disclosures that do not match the granularity required, and turnover reported in the annual return that does not tie back to the audited financial statements without a documented reconciliation.' },
      { type: 'h2', text: 'Practical steps for cleaner GST compliance' },
      { type: 'ul', items: [
        'Reconcile GSTR-2B against your purchase register every month, not just before the annual return.',
        'Assign someone to act on IMS (accept/reject/pending) before the GSTR-3B due date each period, rather than leaving invoices unactioned.',
        'Maintain a running HSN-wise summary through the year so the annual return does not require reconstruction from scratch.',
        'Keep e-invoice and e-way bill records aligned with your GSTR-1 data — mismatches here are increasingly picked up in automated scrutiny.',
      ] },
      { type: 'quote', text: 'Due dates, thresholds, and forms are revised periodically by the GST Council and CBIC. Always confirm current requirements on the official GST portal or with your Chartered Accountant before filing.' },
    ],
  },
  {
    slug: 'new-vs-old-tax-regime-guide',
    title: 'New Tax Regime vs Old Regime: A Framework for Choosing',
    excerpt:
      'The new tax regime under Section 115BAC is now the default for individuals, but the old regime still makes sense for many taxpayers. Here is a structured way to work out which one actually saves you more.',
    category: 'Income Tax',
    categoryColor: 'bg-blue-50 text-blue-700',
    date: '2026-06-18',
    readingTime: '7 min read',
    image: images.deskChartGlasses,
    body: [
      { type: 'p', text: 'Since the new tax regime under Section 115BAC became the default option, every salaried individual and many business taxpayers face the same annual question: stay in the new regime, or actively opt for the old one? The right answer depends less on which regime has "lower rates" in isolation, and more on how many deductions and exemptions you are actually able to claim.' },
      { type: 'h2', text: 'How the two regimes differ structurally' },
      { type: 'p', text: 'The new regime offers lower slab rates and a simpler computation but withdraws most of the exemptions and deductions available under the old regime — including HRA exemption, the Section 80C basket (PPF, ELSS, life insurance premium, principal repayment on home loans), Section 80D health insurance premium, and interest on a self-occupied home loan under Section 24(b). A standard deduction is available under both regimes.' },
      { type: 'p', text: 'The old regime retains higher slab rates but allows a taxpayer to reduce taxable income substantially where these deductions genuinely apply — particularly for taxpayers with an active home loan, high HRA-eligible rent, or a full 80C/80D contribution profile.' },
      { type: 'h2', text: 'A practical way to decide' },
      { type: 'ul', items: [
        'List every deduction you can genuinely substantiate with documentation — not what is theoretically available, but what you actually pay for (rent, insurance premiums, ELSS, home loan interest).',
        'Compute tax payable under the old regime after those deductions, and under the new regime without them.',
        'Compare the two final figures, not the headline slab rates — a lower slab rate on a larger taxable base can still mean higher tax than a higher rate on a much smaller base.',
        'Re-run the comparison each year if your deduction profile changes materially — for example, once a home loan is paid off, or HRA-eligible rent stops.',
      ] },
      { type: 'h2', text: 'Who tends to benefit from which regime' },
      { type: 'p', text: 'As a general pattern (not a substitute for computing your own numbers): taxpayers with a home loan on a self-occupied property, significant HRA-eligible rent, and a full complement of 80C/80D investments often still come out ahead under the old regime. Taxpayers with few eligible deductions — particularly those early in their career, without a home loan, or with employer-provided accommodation — usually find the new regime\'s lower slabs more favourable.' },
      { type: 'h2', text: 'For business income' },
      { type: 'p', text: 'Individuals and HUFs with business or professional income face an added consideration: once you opt for the new regime, switching back to the old regime is more restricted than it is for salaried taxpayers with only salary and other-source income. This makes the initial choice more consequential and worth modelling carefully before filing.' },
      { type: 'quote', text: 'Slab rates, exemption limits, and rebate thresholds are revised through the annual Finance Act. Always verify the rates applicable to the relevant assessment year before filing, or consult your Chartered Accountant.' },
    ],
  },
  {
    slug: 'roc-annual-filing-compliance-guide',
    title: 'ROC Annual Filing Compliance for Private Limited Companies',
    excerpt:
      'AOC-4, MGT-7/7A, ADT-1, DIR-3 KYC — a clear map of what every private limited company must file with the Registrar of Companies each year, in what order, and what typically goes wrong.',
    category: 'ROC / MCA',
    categoryColor: 'bg-purple-50 text-purple-700',
    date: '2026-06-05',
    readingTime: '7 min read',
    image: images.signingDocument,
    body: [
      { type: 'p', text: 'Every private limited company incorporated in India — whether it has active operations or is entirely dormant — has a fixed set of annual filing obligations with the Registrar of Companies (ROC) under the Companies Act, 2013. Missing these is not a minor administrative lapse: penalties accrue on a per-day basis and can also affect the personal standing of directors.' },
      { type: 'h2', text: 'The core annual filings' },
      { type: 'ul', items: [
        '**AOC-4** — Filing of the financial statements (balance sheet, profit & loss, cash flow where applicable, board\'s report, auditor\'s report) within 30 days of the Annual General Meeting.',
        '**MGT-7 / MGT-7A** — Filing of the annual return within 60 days of the AGM. MGT-7A is the abridged version available to small companies and One Person Companies.',
        '**ADT-1** — Intimation of auditor appointment, filed within 15 days of the AGM at which the auditor is appointed (typically for a five-year term, ratified annually in practice by many companies even though ratification itself is no longer mandatory).',
        '**DIR-3 KYC** — Annual KYC filing for every individual holding a Director Identification Number (DIN), due each financial year regardless of whether the director is currently active on any board.',
        '**DPT-3** — Annual return of deposits (and transactions not considered deposits, such as loans from directors) for companies that need to report such balances.',
      ] },
      { type: 'h2', text: 'The sequence that avoids errors' },
      { type: 'p', text: 'The most reliable order is: hold the AGM (or board meeting confirming exemption/extension where applicable) → file ADT-1 for the auditor → file AOC-4 with the adopted financial statements → file MGT-7/7A with the annual return. Filing AOC-4 before financial statements are formally adopted at the AGM, or filing the annual return with figures that do not match the AOC-4 filing, are two of the most frequent causes of ROC queries.' },
      { type: 'h2', text: 'What triggers penalties and disqualification' },
      { type: 'p', text: 'Additional fees for late filing of AOC-4 and MGT-7 accrue per day of delay, in addition to the normal filing fee, and can compound quickly for a company that misses multiple consecutive years. Persistent non-filing over three consecutive financial years can also result in the company being marked for strike-off by the ROC and its directors being disqualified from appointment to other companies for a period — a consequence that is often more costly than the filing fees themselves.' },
      { type: 'h2', text: 'For dormant or newly incorporated companies' },
      { type: 'p', text: 'A company that has not yet commenced business, or has no transactions in a given year, is still required to complete these filings (with nil figures where applicable) unless it has formally applied for and been granted dormant company status under Section 455. "No activity" is not the same as "no filing obligation."' },
      { type: 'quote', text: 'Specific due dates, forms, and fee structures are prescribed by the Ministry of Corporate Affairs and are periodically revised. Confirm current requirements on the MCA portal or with your Company Secretary / Chartered Accountant before filing.' },
    ],
  },
  {
    slug: 'startup-india-dpiit-tax-benefits',
    title: 'Startup India & DPIIT Recognition: Eligibility and Tax Benefits Explained',
    excerpt:
      'DPIIT recognition unlocks a genuine tax holiday and an angel-tax exemption for eligible startups — but the eligibility criteria are specific and the paperwork matters. Here is what founders actually need to know.',
    category: 'Startup',
    categoryColor: 'bg-orange-50 text-orange-700',
    date: '2026-05-20',
    readingTime: '6 min read',
    image: images.teamLaptops,
    body: [
      { type: 'p', text: 'The Startup India initiative, run through the Department for Promotion of Industry and Internal Trade (DPIIT), gives eligible early-stage companies access to two concrete tax benefits — a multi-year income tax holiday and relief from "angel tax" on share premium — along with easier compliance under labour and environmental laws. Recognition is not automatic on incorporation; it requires a specific application and ongoing eligibility.' },
      { type: 'h2', text: 'Eligibility criteria' },
      { type: 'ul', items: [
        'Incorporated as a private limited company, a registered partnership firm, or a limited liability partnership.',
        'Less than 10 years have elapsed since incorporation.',
        'Annual turnover has not exceeded the prescribed threshold in any financial year since incorporation.',
        'The entity has not been formed by splitting up or reconstructing an existing business.',
        'The entity is working towards innovation, development, or improvement of products, processes or services, or has a scalable business model with high potential for employment generation or wealth creation.',
      ] },
      { type: 'h2', text: 'The Section 80-IAC tax holiday' },
      { type: 'p', text: 'A DPIIT-recognised startup that separately obtains an Inter-Ministerial Board (IMB) certification for Section 80-IAC eligibility can claim a 100% profit-linked deduction for any three consecutive assessment years out of its first ten years from incorporation. This is a genuine tax holiday on eligible business profits, not a rate concession — but it requires a distinct application to the IMB beyond basic DPIIT recognition, and the startup chooses which three years to claim it in, typically once profitable.' },
      { type: 'h2', text: 'Angel tax exemption' },
      { type: 'p', text: 'Historically, Section 56(2)(viib) treated share premium received by a closely held company in excess of fair market value as taxable income — commonly called "angel tax." DPIIT-recognised startups meeting the prescribed conditions can obtain an exemption from this provision, which matters significantly for early-stage companies raising funding at a premium to face value.' },
      { type: 'h2', text: 'Applying for recognition' },
      { type: 'p', text: 'Recognition is applied for through the Startup India portal, with supporting documents including the certificate of incorporation, a brief on how the business is innovative or scalable, and details of directors/partners. Recognition is not permanent by default — it should be reviewed periodically against the turnover and age thresholds, since exceeding either removes eligibility going forward.' },
      { type: 'h2', text: 'Common mistakes we see' },
      { type: 'ul', items: [
        'Assuming DPIIT recognition automatically grants the Section 80-IAC tax holiday — it does not; a separate IMB application is required.',
        'Applying for angel tax exemption after receiving the share premium rather than before, which can complicate the assessment.',
        'Not tracking the turnover threshold year-on-year, and losing eligibility without realising it.',
      ] },
      { type: 'quote', text: 'Eligibility thresholds, the exemption mechanism, and the applicable forms are set by DPIIT and CBDT notifications and are revised from time to time. Verify current criteria on the Startup India portal or with your Chartered Accountant before applying.' },
    ],
  },
  {
    slug: 'tds-rates-reference-guide',
    title: 'TDS Rates Reference Guide: The Sections Every Business Needs to Track',
    excerpt:
      'A working reference to the TDS sections that come up most often in business payments — contractors, rent, professional fees, commission, and purchase of goods — and the compliance discipline around them.',
    category: 'TDS',
    categoryColor: 'bg-amber-50 text-amber-700',
    date: '2026-05-04',
    readingTime: '7 min read',
    image: images.deskCalculatorNotebook,
    body: [
      { type: 'p', text: 'Tax Deducted at Source (TDS) compliance is less about memorising rates and more about correctly identifying which section applies to a given payment, deducting at the time required, depositing on time, and filing the corresponding quarterly return. Getting the section wrong is a more common — and more expensive — error than getting the rate slightly wrong.' },
      { type: 'h2', text: 'Sections that come up most often in business payments' },
      { type: 'ul', items: [
        '**Section 194C** — Payments to contractors and sub-contractors for work contracts, including many services structured as "contract" arrangements.',
        '**Section 194J** — Fees for professional or technical services, royalty, and certain director remuneration not in the nature of salary.',
        '**Section 194H** — Commission or brokerage payments.',
        '**Section 194I** — Rent on land, building, furniture, plant or machinery, with different rate treatment for machinery versus land/building.',
        '**Section 194Q** — Purchase of goods above the prescribed annual threshold from a resident seller, applicable to buyers whose turnover exceeds the specified limit in the preceding year.',
        '**Section 194-IA** — Payment on transfer of immovable property (other than agricultural land) above the prescribed value, deducted by the buyer.',
        '**Section 194-IB** — Rent paid by individuals/HUFs not otherwise subject to tax audit, above the prescribed monthly threshold.',
      ] },
      { type: 'h2', text: 'Deposit and return discipline' },
      { type: 'p', text: 'Tax deducted in a month is generally required to be deposited with the government by the 7th of the following month (with a relaxed timeline for March deductions). Quarterly TDS returns (Form 24Q for salary, 26Q for other payments to residents, 27Q for payments to non-residents) must then be filed, followed by issuance of the corresponding TDS certificate (Form 16 for salary, Form 16A for other deductions) to the deductee.' },
      { type: 'h2', text: 'Where businesses most often go wrong' },
      { type: 'ul', items: [
        'Treating a payment as a "reimbursement" to avoid TDS when it is, in substance, part of a taxable service fee.',
        'Missing the interplay between Section 194Q (buyer\'s TDS on purchase of goods) and Section 206C(1H) (seller\'s TCS on sale of goods) — where both could apply, the buyer\'s TDS obligation under 194Q generally takes precedence.',
        'Not applying a higher deduction rate where the deductee has not furnished a PAN, or is a "specified person" who has not filed returns as required under provisions targeting non-filers.',
        'Delayed deposit, which attracts interest in addition to any late-filing fee on the quarterly return — both are avoidable with a simple monthly compliance calendar.',
      ] },
      { type: 'quote', text: 'TDS rates, thresholds, and applicable sections are amended through the annual Finance Act and periodic CBDT notifications. Confirm the rate applicable at the time of payment before deducting, or consult your Chartered Accountant.' },
    ],
  },
  {
    slug: 'rbi-scale-based-regulation-nbfc',
    title: "RBI's Scale-Based Regulation for NBFCs: The Four-Layer Framework Explained",
    excerpt:
      'The Scale-Based Regulatory framework groups NBFCs into Base, Middle, Upper, and Top Layers, with materially different governance and compliance expectations at each level. Here is how the classification works.',
    category: 'NBFC',
    categoryColor: 'bg-slate-50 text-slate-700',
    date: '2026-04-22',
    readingTime: '8 min read',
    image: images.cityTowers,
    body: [
      { type: 'p', text: 'The Reserve Bank of India\'s Scale-Based Regulation (SBR) framework for Non-Banking Financial Companies replaced a largely uniform regulatory approach with a tiered one — the larger and more systemically significant an NBFC is, the closer its regulation moves toward bank-like standards. Understanding which layer an NBFC sits in is the starting point for understanding what actually applies to it.' },
      { type: 'h2', text: 'The four layers' },
      { type: 'ul', items: [
        '**Base Layer (NBFC-BL)** — Smaller, non-deposit-taking NBFCs below the prescribed asset threshold, along with certain NBFC categories regardless of size. Subject to the lightest-touch regulation of the four layers.',
        '**Middle Layer (NBFC-ML)** — All deposit-taking NBFCs, and non-deposit-taking NBFCs above the Base Layer asset threshold, including Housing Finance Companies and Infrastructure Finance Companies. Governance and prudential requirements step up meaningfully here.',
        '**Upper Layer (NBFC-UL)** — NBFCs identified by RBI based on a scoring methodology considering size, interconnectedness, and complexity; these are named individually by RBI and subject to enhanced regulation approaching bank-like standards, including differential provisioning and a board-approved compliance function.',
        '**Top Layer (NBFC-TL)** — Currently kept empty by design; RBI retains the ability to move an Upper Layer NBFC here if its risk profile increases significantly, subjecting it to even higher capital and regulatory requirements.',
      ] },
      { type: 'h2', text: 'What changes as an NBFC moves up a layer' },
      { type: 'p', text: 'Moving from Base to Middle Layer typically brings tighter requirements around board composition, a formal risk management committee, and enhanced disclosure in financial statements. Moving into the Upper Layer brings a more substantial shift: mandatory listing within a prescribed timeline, differential provisioning norms, a dedicated Chief Risk Officer, and internal capital adequacy assessment expectations that mirror bank regulation far more closely than earlier NBFC norms did.' },
      { type: 'h2', text: 'Compliance implications for NBFCs of every size' },
      { type: 'ul', items: [
        'Regulatory return filings (NBS returns, structural liquidity, interest rate sensitivity) scale in frequency and granularity with the layer.',
        'Statutory auditor certification requirements — including on compliance with the Fair Practices Code and KYC/AML norms — apply across layers but with more extensive scope at Middle Layer and above.',
        'Corporate governance requirements, including the composition of the board and mandatory committees, are layer-dependent rather than one-size-fits-all.',
        'An NBFC should reassess its layer classification whenever its asset size grows meaningfully, since crossing a threshold shifts obligations going forward — this is a common blind spot for growing NBFCs.',
      ] },
      { type: 'quote', text: 'Asset thresholds, named Upper Layer entities, and specific compliance timelines are prescribed and periodically updated by the Reserve Bank of India. Confirm your NBFC\'s current classification and applicable requirements directly with RBI circulars or your Chartered Accountant.' },
    ],
  },
  {
    slug: 'nbfc-registration-compliance-roadmap',
    title: 'NBFC Registration in India: A Compliance Roadmap',
    excerpt:
      'From incorporating the right entity to securing a Certificate of Registration from the RBI and staying compliant afterward — a structured look at what the NBFC registration process actually involves.',
    category: 'NBFC',
    categoryColor: 'bg-slate-50 text-slate-700',
    date: '2026-04-08',
    image: images.officeExterior,
    readingTime: '7 min read',
    body: [
      { type: 'p', text: 'Setting up a Non-Banking Financial Company involves more front-loaded diligence than most other business registrations — the Reserve Bank of India scrutinises the promoters, the capital structure, and the business plan before granting a Certificate of Registration (CoR), and continues to supervise the entity closely afterward.' },
      { type: 'h2', text: 'Before applying: getting the foundation right' },
      { type: 'ul', items: [
        'Incorporate as a company under the Companies Act, 2013, with "financial activity" reflected appropriately in the objects clause.',
        'Meet the prescribed minimum Net Owned Fund (NOF) requirement, maintained as owned capital rather than borrowed funds.',
        'Ensure the promoter and director group can satisfy RBI\'s "fit and proper" criteria — this includes credit history, past regulatory conduct, and financial soundness, and is often where applications stall.',
        'Prepare a clear business plan for the next few years, since RBI evaluates the proposed activity, projected financials, and risk management approach as part of the application.',
      ] },
      { type: 'h2', text: 'The registration process' },
      { type: 'p', text: 'The application is filed online through RBI\'s COSMOS portal along with the prescribed documents — certified copies of the certificate of incorporation, memorandum and articles of association, board resolutions, net owned fund certification from a statutory auditor, and KYC/financial documents for directors and shareholders. RBI reviews the application, may seek clarifications or additional documents, and — where satisfied — issues the Certificate of Registration authorising the company to commence NBFC business.' },
      { type: 'h2', text: 'Ongoing compliance after registration' },
      { type: 'ul', items: [
        'Periodic regulatory returns to RBI (including NBS returns appropriate to the NBFC\'s classification and layer under the Scale-Based Regulation framework).',
        'A statutory auditor\'s certificate on continued compliance with NBFC registration conditions, submitted annually.',
        'A board-approved Fair Practices Code, and KYC/Anti-Money Laundering policy, implemented in substance and not just on paper.',
        'Prudential norms on asset classification, provisioning, and capital adequacy appropriate to the NBFC\'s layer.',
        'Prior RBI approval requirements for specified changes — including changes in shareholding or management beyond prescribed thresholds.',
      ] },
      { type: 'h2', text: 'Where applications commonly run into difficulty' },
      { type: 'p', text: 'The most frequent causes of delay are an incomplete or inconsistent business plan, a promoter or director group that does not clearly satisfy the fit-and-proper criteria, and net owned fund that is technically met on paper but not backed by genuinely unencumbered capital. Getting professional review of the application before submission — rather than after RBI raises queries — meaningfully shortens the process.' },
      { type: 'quote', text: 'Net owned fund thresholds, documentation requirements, and the registration process are prescribed by the Reserve Bank of India and updated from time to time. Confirm current requirements directly with RBI or your Chartered Accountant before applying.' },
    ],
  },
  {
    slug: 'succession-estate-planning-family-business',
    title: 'Succession & Estate Planning for Indian Family Businesses',
    excerpt:
      'HUF structuring, family trusts, and a properly executed will each serve a different purpose in succession planning. Here is how they fit together, and why waiting until "later" is the most common mistake.',
    category: 'Succession',
    categoryColor: 'bg-rose-50 text-rose-700',
    date: '2026-03-25',
    image: images.handshake,
    readingTime: '7 min read',
    body: [
      { type: 'p', text: 'Succession planning for a family business is often treated as an estate-planning afterthought, addressed only once a founder is ready to step back. In practice, the structures that make succession smooth — HUF arrangements, family trusts, and a properly drafted will — work best when put in place well before they are needed, while ownership and roles can still be adjusted without pressure.' },
      { type: 'h2', text: 'HUF structuring' },
      { type: 'p', text: 'A Hindu Undivided Family (HUF) is a distinct taxable entity under Indian income tax law, commonly used to hold ancestral property and certain family assets separately from an individual\'s personal income. Structured correctly, an HUF can be a legitimate vehicle for holding business assets and investments across generations, with its own PAN and its own tax filings — but it requires genuine, well-documented family assets and cannot be created merely to split income artificially.' },
      { type: 'h2', text: 'Family trusts' },
      { type: 'p', text: 'A family trust — whether structured as a specific/determinate trust or a discretionary trust — allows a business owner to transfer assets to a trustee for the benefit of named family members, with the trust deed setting out how and when beneficiaries receive income or capital. Trusts are particularly useful where a founder wants to retain a degree of control (through the choice of trustees and the terms of the trust deed) while still moving assets out of their personal estate, or where beneficiaries include minors who cannot hold assets directly.' },
      { type: 'p', text: 'The tax treatment of a trust depends heavily on how it is structured — specific trusts with named beneficiaries and determinate shares are typically taxed differently from discretionary trusts — so the drafting of the trust deed has real tax consequences and should not be templated without professional review.' },
      { type: 'h2', text: 'Wills, and why a will alone is not a succession plan' },
      { type: 'p', text: 'A clearly drafted, validly executed will remains the simplest way to direct how personal assets pass on death, and reduces the risk of intestate succession rules (which vary by personal law) producing an outcome the family did not intend. But a will only takes effect on death — it does nothing for lifetime succession of business control, management transition, or income-splitting during the founder\'s lifetime, which is where HUF and trust structures do the actual work.' },
      { type: 'h2', text: 'A practical sequence for business families' },
      { type: 'ul', items: [
        'Map the family\'s actual assets — business shareholding, real estate, financial investments — before choosing any structure.',
        'Decide what should transition during the founder\'s lifetime (often business management and some ownership) versus what is better handled through a will (personal assets not needed for the business).',
        'Document intent clearly and consistently across the will, any trust deed, and shareholder/partnership agreements — inconsistency between these documents is a common source of future family disputes.',
        'Revisit the structure periodically, particularly after a marriage, birth, business expansion, or change in family relationships.',
      ] },
      { type: 'quote', text: 'Succession structures interact with personal law, company law, and tax law simultaneously, and the right structure depends heavily on individual family circumstances. This article is general guidance only — please consult our team before implementing any structure.' },
    ],
  },
]

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}

export function getRelatedPosts(current: Post, count = 3): Post[] {
  const sameCategory = posts.filter((p) => p.slug !== current.slug && p.category === current.category)
  const others = posts.filter((p) => p.slug !== current.slug && p.category !== current.category)
  return [...sameCategory, ...others].slice(0, count)
}
