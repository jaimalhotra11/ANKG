import { images } from '@/lib/images'

export interface Offering {
  title: string
  desc: string
}

export interface SubService {
  slug: string
  title: string
  subtitle: string
  offerings: Offering[]
  whyUs: string[]
  documents?: string[]
  ctaLabel?: string
}

export interface ServiceCategory {
  slug: string
  title: string
  shortDesc: string
  subtitle: string
  heroImage: string
  offerings?: Offering[]
  whyUs?: string[]
  ctaLabel?: string
  subServices?: SubService[]
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: 'business-setup',
    title: 'Business Setup Services',
    shortDesc: 'Company and partnership firm incorporation, structured correctly from day one.',
    subtitle: 'From choosing the right entity to filing the incorporation certificate — the foundational work that determines how smoothly everything after it runs.',
    heroImage: images.officeExterior,
    subServices: [
      {
        slug: 'indian-company-incorporation',
        title: 'Incorporation of Indian Companies',
        subtitle: 'Private limited, One Person Company, and LLP incorporation with complete MCA filing and post-incorporation setup.',
        offerings: [
          { title: 'Private Limited Company Incorporation', desc: 'End-to-end registration with MCA filing, share allotment, director appointments, and post-incorporation compliance setup.' },
          { title: 'LLP & OPC Registration', desc: 'Limited Liability Partnership and One Person Company formation with agreement drafting and complete regulatory setup.' },
          { title: 'Name Reservation & DIN Application', desc: 'SPICe+ Part A name reservation and Director Identification Number applications for all proposed directors.' },
          { title: 'MOA / AOA Drafting', desc: 'Drafting of Memorandum and Articles of Association tailored to the company\'s specific objects and shareholder arrangement.' },
          { title: 'Post-Incorporation Compliance Setup', desc: 'Statutory register maintenance, first board meeting documentation, and bank account opening support.' },
        ],
        whyUs: [
          'One point of contact from entity selection through to the certificate of incorporation.',
          'Documentation prepared to avoid the resubmissions that commonly delay MCA approval.',
          'Post-incorporation compliance is set up immediately, not left for later.',
        ],
        documents: ['PAN & Aadhaar of all directors and shareholders', 'Passport-size photographs', 'Registered office address proof and a recent utility bill', 'No-objection certificate from the property owner if rented', 'Digital Signature Certificate for all proposed directors'],
      },
      {
        slug: 'partnership-firm-incorporation',
        title: 'Incorporation of Partnership Firm',
        subtitle: 'Partnership deed drafting and firm registration under the Indian Partnership Act, 1932.',
        offerings: [
          { title: 'Partnership Deed Drafting', desc: 'Drafting a deed that clearly sets out profit-sharing ratios, capital contribution, and partner responsibilities.' },
          { title: 'Registrar Filing', desc: 'Filing Form No. 1 with the Registrar of Firms along with the executed deed and supporting documents.' },
          { title: 'PAN Application for the Firm', desc: 'Obtaining a distinct PAN for the partnership firm, required for banking and tax compliance.' },
          { title: 'Bank Account Opening Support', desc: 'Documentation support for opening a current account in the firm\'s name.' },
          { title: 'Conversion to LLP Advisory', desc: 'Guidance on converting an existing partnership firm into an LLP for limited liability protection.' },
        ],
        whyUs: [
          'Deeds drafted to hold up in practice, not just on paper — clear on disputes before they happen.',
          'Registration handled with both the original deed and certified copies prepared correctly the first time.',
          'Ongoing compliance support available once the firm is registered.',
        ],
        documents: ['Form No. 1 application', 'Original deed of partnership, plus a copy for verification', 'Address proof of the firm\'s principal place of business (lease deed and owner NOC if rented)', 'Identity and address proof of all partners', 'Affidavit certifying that the particulars in the deed are correct'],
      },
    ],
  },
  {
    slug: 'startup',
    title: 'Startup Services',
    shortDesc: 'Registration, compliance, and funding advisory for early-stage companies.',
    subtitle: 'From your first incorporation to your first funding round — support at every stage of a startup\'s life.',
    heroImage: images.teamLaptops,
    subServices: [
      {
        slug: 'registration',
        title: 'Startup Registration',
        subtitle: 'DPIIT recognition and the right legal structure, set up correctly from day one.',
        offerings: [
          { title: 'Startup India (DPIIT) Recognition', desc: 'Application for DPIIT recognition, eligibility review, and the supporting documentation it requires.' },
          { title: 'Entity Structuring Advisory', desc: 'Guidance on choosing between a private limited company, LLP, or partnership based on the founders\' plans for funding and scale.' },
          { title: 'Section 80-IAC Tax Exemption Application', desc: 'Application to the Inter-Ministerial Board for the three-year profit-linked tax holiday available to eligible startups.' },
          { title: 'Trademark & IP Registration Support', desc: 'Coordination support for trademark filing to protect the startup\'s brand from an early stage.' },
        ],
        whyUs: [
          'CA Asha K. Sharma holds an ICAI certification in MSME & Start-Ups and actively advises early-stage companies.',
          'Recognition and tax-exemption applications prepared to match how DPIIT and the IMB actually evaluate them.',
          'Practical, cost-efficient approach suited to an early-stage company\'s cash position.',
        ],
      },
      {
        slug: 'compliance-advisory',
        title: 'Startup Compliance & Advisory',
        subtitle: 'Statutory filings, board processes, and the ongoing regulatory upkeep that keeps a growing company clean for its next round.',
        offerings: [
          { title: 'Compliance Calendar Setup', desc: 'A running calendar of ROC, tax, and labour-law filings so nothing is missed as the company scales.' },
          { title: 'ROC & Secretarial Compliance', desc: 'Board meeting documentation, annual filings, and statutory register maintenance.' },
          { title: 'ESOP Structuring', desc: 'Advisory on employee stock option plan design, vesting schedules, and the accounting/tax treatment involved.' },
          { title: 'MIS & Board Reporting', desc: 'Monthly and quarterly management reports built for founder and board decision-making, not just compliance.' },
        ],
        whyUs: [
          'Compliance built into the startup\'s rhythm from month one, rather than reconstructed before a funding round.',
          'Practical MIS formats that founders and investors both find genuinely useful.',
        ],
      },
      {
        slug: 'equity-funding',
        title: 'Equity Funding Advisory',
        subtitle: 'Investor-ready financial statements and structuring support for an equity fundraising round.',
        offerings: [
          { title: 'Financial Due Diligence Readiness', desc: 'Getting books, contracts, and cap table documentation into shape before an investor\'s due diligence begins.' },
          { title: 'Cap Table & Valuation Support', desc: 'Cap table maintenance and coordination with valuation professionals for fundraising and ESOP purposes.' },
          { title: 'Term Sheet Review', desc: 'Reviewing financial and tax implications of proposed term sheet conditions before they are signed.' },
          { title: 'FDI / FC-GPR Compliance', desc: 'Filing FC-GPR and related RBI reporting when a round includes foreign investment.' },
        ],
        whyUs: [
          'RBI empanelment and hands-on FEMA experience make foreign-investment rounds materially smoother.',
          'Financials prepared the way investors and their diligence teams actually expect to see them.',
        ],
      },
      {
        slug: 'debt-funding',
        title: 'Debt Funding Advisory',
        subtitle: 'Structuring and documentation support for working capital and term loan financing.',
        offerings: [
          { title: 'Project Report & CMA Data Preparation', desc: 'Preparing the credit monitoring arrangement (CMA) data and project reports banks require for loan appraisal.' },
          { title: 'Bank Loan Documentation', desc: 'Assembling financial and compliance documentation to support a working capital or term loan application.' },
          { title: 'Working Capital Assessment', desc: 'Assessing working capital requirements and structuring facilities to match the business\'s actual cash cycle.' },
          { title: 'Loan Restructuring Advisory', desc: 'Support in renegotiating loan terms where repayment capacity has genuinely changed.' },
        ],
        whyUs: [
          'Decades of bank-side audit experience means we know exactly what credit teams look for in an application.',
          'CMA data and projections prepared to withstand a bank\'s own scrutiny, not just look complete.',
        ],
      },
    ],
  },
  {
    slug: 'succession',
    title: 'Business Succession Planning',
    shortDesc: 'Business succession, estate planning, family trusts, and tax-efficient asset transfer.',
    subtitle: 'Protect the wealth you have built. Structure a smooth transfer of business and assets to the next generation.',
    heroImage: images.handshake,
    offerings: [
      { title: 'Business Succession Planning', desc: 'Structured strategies for transferring business ownership and management — to family members, partners, or third-party buyers.' },
      { title: 'Estate & Will Advisory', desc: 'Guidance on will drafting, estate structuring, and asset transfer mechanisms that minimise tax and legal complications.' },
      { title: 'Family Trust & HUF Planning', desc: 'Setting up family trusts and HUF structures for wealth consolidation and multi-generational asset management.' },
      { title: 'Tax-Efficient Asset Transfer', desc: 'Structuring gifts, inheritances, and property transfers to minimise capital gains, stamp duty, and related tax exposure.' },
      { title: 'Business Valuation', desc: 'Independent business valuation for succession, buyout, investment, or dispute-resolution purposes.' },
      { title: 'Shareholder & Partnership Agreements', desc: 'Drafting and review of shareholder agreements, buy-sell agreements, and partnership restructuring documents.' },
    ],
    whyUs: [
      'CA Naresh Kumar Gupta brings 32 years of business valuation, restructuring, and financial advisory experience.',
      'Tax, legal, and financial planning integrated into a single coherent succession strategy.',
      'Succession matters are handled with complete discretion and confidentiality.',
    ],
    ctaLabel: 'Plan Your Succession',
  },
  {
    slug: 'registrations',
    title: 'Registration Services',
    shortDesc: 'TAN, PAN, GST, IEC, NBFC, MSME, and NGO/Trust registration — end-to-end.',
    subtitle: 'Every registration your business needs, handled end-to-end with accuracy and speed from a single point of contact.',
    heroImage: images.signingDocument,
    subServices: [
      {
        slug: 'private-limited-company',
        title: 'Private Limited Company Registration',
        subtitle: 'Complete company registration with the MCA — from name reservation to the certificate of incorporation.',
        offerings: [
          { title: 'Name Reservation (SPICe+ Part A)', desc: 'Checking availability and reserving the proposed company name with the Registrar of Companies.' },
          { title: 'Incorporation Filing (SPICe+ Part B)', desc: 'Filing the integrated incorporation form along with PAN, TAN, and EPFO/ESIC registration.' },
          { title: 'Bank Account Opening', desc: 'Documentation support for opening the company\'s current account immediately after incorporation.' },
          { title: 'Statutory Register Setup', desc: 'Setting up the statutory registers a newly incorporated company is required to maintain from day one.' },
        ],
        whyUs: ['Filings prepared to minimise the back-and-forth that typically delays MCA approval.', 'Registration bundled with PAN, TAN, and EPFO/ESIC in a single filing.'],
        documents: ['PAN & Aadhaar of all directors and shareholders', 'Passport-size photographs', 'Registered office address proof and a recent utility bill', 'NOC from the property owner if rented', 'Digital Signature Certificate for proposed directors'],
      },
      {
        slug: 'nbfc',
        title: 'Non-Banking Finance Company (NBFC) Registration',
        subtitle: 'RBI Certificate of Registration, and the ongoing compliance that keeps an NBFC in good standing.',
        offerings: [
          { title: 'NBFC Registration & RBI CoR Application', desc: 'RBI licence application, Certificate of Registration, and ongoing regulatory compliance for all NBFC categories.' },
          { title: 'Net Owned Fund Certification', desc: 'Statutory auditor certification of Net Owned Fund, a core requirement for RBI registration.' },
          { title: 'Statutory Audit under RBI Directions', desc: 'Statutory audit including LFAR preparation, NPA identification, and the long-form audit report for RBI submission.' },
          { title: 'Debt-Equity & Capital Structuring', desc: 'Structuring optimal capital structures and project financing appraisals for financial institutions.' },
          { title: 'Due Diligence for Banks & NBFCs', desc: 'Financial and regulatory due diligence for lending decisions, mergers, acquisitions, and portfolio reviews.' },
          { title: 'AML & Fair Practices Code Compliance', desc: 'AML policy preparation, KYC compliance review, and advisory on PMLA obligations for RBI-regulated entities.' },
        ],
        whyUs: [
          'CA Naresh Kumar Gupta is an Anti-Money Laundering certified professional with 32 years of NBFC and bank audit experience.',
          'Direct RBI empanelment means recognition by the regulator itself for audit and compliance work.',
          'Full lifecycle support — from registration through ongoing compliance to audit and restructuring.',
        ],
      },
      {
        slug: 'llp-partnership-firm',
        title: 'LLP Registration',
        subtitle: 'Limited Liability Partnership incorporation — the FiLLiP filing, designated partners, and the LLP agreement.',
        offerings: [
          { title: 'FiLLiP Incorporation Filing', desc: 'End-to-end LLP incorporation filing with the Ministry of Corporate Affairs.' },
          { title: 'Designated Partner Identification Number (DPIN)', desc: 'Application for DPIN for all designated partners as part of the incorporation process.' },
          { title: 'LLP Agreement Drafting', desc: 'Drafting the LLP agreement governing profit-sharing, capital contribution, and partner rights.' },
          { title: 'Traditional Partnership Alternative Advisory', desc: 'Guidance on when a traditional partnership firm (rather than an LLP) is the more suitable structure.' },
        ],
        whyUs: ['Clear guidance on LLP vs. traditional partnership vs. private limited before you file anything.', 'Agreements drafted to prevent disputes later, not just to satisfy the filing requirement.'],
      },
      {
        slug: 'one-person-company',
        title: 'One Person Company (OPC) Registration',
        subtitle: 'A single-owner company structure with limited liability — suited to solo founders.',
        offerings: [
          { title: 'Nominee Appointment', desc: 'Appointing and documenting the mandatory nominee for the sole member, as required under the Companies Act.' },
          { title: 'SPICe+ Incorporation Filing', desc: 'Complete OPC incorporation filing including PAN, TAN, and statutory registers.' },
          { title: 'Conversion to Private Limited Advisory', desc: 'Guidance on the mandatory conversion to a private limited company once turnover or capital thresholds are crossed.' },
        ],
        whyUs: ['Structured for solo founders who want limited liability without bringing in a co-founder.', 'Conversion thresholds tracked so the transition to a private limited company is never a surprise.'],
      },
      {
        slug: 'partnership',
        title: 'Partnership Deed Modification & Firm Compliance',
        subtitle: 'Changes in partners, profit-sharing ratios, or dissolution — handled with the same rigour as the original registration.',
        offerings: [
          { title: 'Admission or Retirement of a Partner', desc: 'Drafting supplementary deeds and completing the corresponding Registrar filings.' },
          { title: 'Profit-Sharing Ratio Changes', desc: 'Documenting revised profit-sharing arrangements between existing partners.' },
          { title: 'Firm Dissolution', desc: 'Managing the dissolution process, asset distribution, and final Registrar filings.' },
          { title: 'PAN & Bank Record Updates', desc: 'Ensuring PAN and banking records are updated to reflect any change in the partner composition.' },
        ],
        whyUs: ['Changes documented properly so they hold up if a partner dispute ever arises later.', 'Handled alongside the firm\'s existing tax and accounting engagement, not as a one-off.'],
      },
      {
        slug: 'gst-registration',
        title: 'GST Registration',
        subtitle: 'New GST registration, amendments, and multi-state registration for growing businesses.',
        offerings: [
          { title: 'New GST Registration', desc: 'Registration for businesses crossing the threshold or opting in voluntarily, across all Indian states.' },
          { title: 'Additional Place of Business', desc: 'Adding new business locations to an existing GST registration.' },
          { title: 'Registration Amendment', desc: 'Amendments for changes in business details, authorised signatories, or bank account information.' },
          { title: 'Cancellation & Revocation', desc: 'Managing voluntary cancellation or revocation of a cancelled registration.' },
        ],
        whyUs: ['Registrations filed with the documentation GST officers actually expect, reducing query cycles.', 'Multi-state registration coordinated centrally instead of state-by-state.'],
      },
      {
        slug: 'iec-registration',
        title: 'Importer-Exporter Code (IEC) & Foreign Trade',
        subtitle: 'IEC registration and the FEMA, GST, and DGFT compliance that comes with international trade.',
        offerings: [
          { title: 'IEC Registration & Modification', desc: 'Import Export Code registration, modifications, and annual updation for cross-border trade.' },
          { title: 'FEMA & RBI Compliance', desc: 'Advisory and compliance for foreign remittances, FEMA filings, and RBI reporting for importers and exporters.' },
          { title: 'GST on Exports & Imports', desc: 'GST compliance for export transactions, LUT filing, and IGST refunds on exports.' },
          { title: 'Foreign Investment Compliance', desc: 'FC-GPR and FC-TRS filings and advisory for businesses receiving or making foreign investments.' },
          { title: 'DGFT Schemes & Incentives', desc: 'Advisory on RoDTEP, Advance Authorisation, and other DGFT schemes available to Indian exporters.' },
        ],
        whyUs: [
          'CA Asha K. Sharma holds a dedicated ICAI certification in Forex & Treasury Management.',
          'Combined expertise in customs, GST, FEMA, and direct tax gives integrated foreign-trade advisory.',
          'RBI empanelment lends credibility to foreign exchange regulatory filings.',
        ],
      },
      {
        slug: 'ngo-trust-darpan',
        title: 'Charitable Trust, NGO, Society & Darpan Registration',
        subtitle: 'Registration and tax-exemption advisory for charitable organisations and NGOs.',
        offerings: [
          { title: 'Trust Deed Drafting & Registration', desc: 'Drafting and registering a charitable trust deed with the appropriate authority.' },
          { title: 'Society & Section 8 Company Registration', desc: 'Registration of societies and non-profit Section 8 companies for education, charity, or social welfare purposes.' },
          { title: '12A & 80G Registration', desc: 'Registration under Sections 12A and 80G for income tax exemption and donor tax benefits.' },
          { title: 'NGO Darpan Portal Registration', desc: 'Registration on the NGO Darpan portal, required for eligibility under most government grant schemes.' },
          { title: 'FCRA Advisory', desc: 'Guidance on Foreign Contribution Regulation Act registration and compliance for NGOs receiving foreign funding.' },
        ],
        whyUs: ['Registrations sequenced correctly — 12A/80G and Darpan eligibility depend on getting the founding documents right first.', 'Ongoing compliance support so exemption status is never put at risk.'],
      },
    ],
  },
  {
    slug: 'tax-litigation',
    title: 'Tax Litigation Services',
    shortDesc: 'Representation in scrutiny, assessments, and appeals across income tax, GST, and TDS/TCS.',
    subtitle: 'When a notice arrives, response quality and timing matter. Professional representation across income tax, GST, and TDS proceedings.',
    heroImage: images.deskChartGlasses,
    subServices: [
      {
        slug: 'income-tax',
        title: 'Income Tax Litigation',
        subtitle: 'Scrutiny assessments, appeals, and dispute resolution before tax authorities.',
        offerings: [
          { title: 'Scrutiny & E-Assessment Representation', desc: 'Professional handling of scrutiny notices, e-assessment proceedings, and departmental queries.' },
          { title: 'Appeals before CIT(A) and ITAT', desc: 'Representation in appeals against assessment orders at the Commissioner and Tribunal level.' },
          { title: 'Rectification & Revision Applications', desc: 'Filing rectification applications for apparent errors and revision petitions where warranted.' },
          { title: 'Survey & Search Case Representation', desc: 'Representation in survey and search-related proceedings, handled with the discretion these matters require.' },
          { title: 'Penalty Proceedings Defence', desc: 'Responding to penalty show-cause notices and representing the case before the assessing authority.' },
        ],
        whyUs: ['Transparent, ethical approach — no aggressive positions that create future risk.', 'Quick response to notices and tight deadlines so clients are never caught unprepared.'],
      },
      {
        slug: 'gst',
        title: 'GST Litigation',
        subtitle: 'Representation in GST assessments, audits, and appellate proceedings.',
        offerings: [
          { title: 'Show Cause Notice Response', desc: 'Drafting and filing replies to GST show cause notices within the prescribed timelines.' },
          { title: 'Departmental Audit Representation', desc: 'Representation during GST department audits and the queries that arise from them.' },
          { title: 'Appeals before Appellate Authority & Tribunal', desc: 'Representation in first appeals and before the GST Appellate Tribunal.' },
          { title: 'Anti-Evasion Proceedings', desc: 'Representation in anti-evasion and enforcement proceedings.' },
          { title: 'Advance Ruling Applications', desc: 'Applications for advance rulings on classification, taxability, or place-of-supply questions.' },
        ],
        whyUs: ['CA Asha K. Sharma has active GST litigation experience alongside her advisory practice.', 'Cases built on documented reconciliation, not just legal argument.'],
      },
      {
        slug: 'tds-tcs',
        title: 'TDS & TCS Dispute Resolution',
        subtitle: 'Resolving default notices, mismatches, and TRACES-related TDS/TCS disputes.',
        offerings: [
          { title: 'TDS Default Notice Response', desc: 'Responding to short-deduction, short-payment, and late-filing default notices from TRACES.' },
          { title: 'Form 26AS / TRACES Reconciliation', desc: 'Reconciling deductor records against Form 26AS and AIS to identify and resolve mismatches.' },
          { title: 'Lower/Nil Deduction Certificate Applications', desc: 'Applications under Section 197 for lower or nil TDS deduction certificates.' },
          { title: 'TDS Return Correction & Revision', desc: 'Filing correction statements for errors in previously filed TDS returns.' },
        ],
        whyUs: ['Most TDS disputes are resolved faster through clean reconciliation than through argument.', 'Corrections filed to close out the underlying mismatch, not just the immediate notice.'],
      },
    ],
  },
  {
    slug: 'corporate-advisory',
    title: 'Corporate Advisory Services',
    shortDesc: 'Corporate governance, MIS design, and strategic business advisory.',
    subtitle: 'Advisory that goes beyond compliance — governance, reporting, and process design for companies that are scaling up.',
    heroImage: images.consultation,
    offerings: [
      { title: 'Corporate Governance Advisory', desc: 'Board structure, committee composition, and governance practices appropriate to the company\'s size and stage.' },
      { title: 'Management Information Systems (MIS) Design', desc: 'Building MIS formats and reporting cadences that give management genuinely useful, timely information.' },
      { title: 'Internal Control Framework Design', desc: 'Designing internal control frameworks that protect assets without adding unnecessary process overhead.' },
      { title: 'Board & Secretarial Advisory', desc: 'Support for board meeting processes, resolutions, and statutory record-keeping.' },
      { title: 'Business Process Re-engineering', desc: 'Reviewing and redesigning financial and operational processes for efficiency and control.' },
      { title: 'Related Party Transaction Advisory', desc: 'Structuring and documenting related-party transactions to meet disclosure and approval requirements.' },
    ],
    whyUs: [
      'Advisory grounded in audit-level understanding of how controls actually fail in practice.',
      'Recommendations sized to the company\'s actual stage — not a large-enterprise framework forced onto a smaller business.',
      'Delivered by the same team that also handles the company\'s audit and tax work, so advice stays consistent.',
    ],
  },
  {
    slug: 'tax-consultancy',
    title: 'Tax Consultancy & Advisory',
    shortDesc: 'Tax planning, return filing, and compliance advisory across income tax, GST, and TDS.',
    subtitle: 'Proactive tax planning and compliance — built to keep you ahead of deadlines, not reacting to them.',
    heroImage: images.deskCalculatorNotebook,
    subServices: [
      {
        slug: 'income-tax',
        title: 'Income Tax Consultancy',
        subtitle: 'Tax planning and return filing for individuals, businesses, HUFs, and non-residents.',
        offerings: [
          { title: 'Tax Planning & Advisory', desc: 'Tailored tax planning to legitimately minimise liabilities across all income heads.' },
          { title: 'Return Preparation & Filing', desc: 'Accurate preparation and timely filing of ITRs for salaried individuals, businesses, professionals, and corporates.' },
          { title: 'Advance Tax & Computation', desc: 'Accurate calculation of advance tax liability and timely deposit to avoid interest under Sections 234B and 234C.' },
          { title: 'NRI Taxation', desc: 'Advisory on residential status, DTAA benefits, repatriation planning, and Form 15CA/CB.' },
          { title: 'Refund & PAN Services', desc: 'Assistance with tax refund processing, PAN applications, and corrections.' },
        ],
        whyUs: ['Planning done well before the filing deadline, not as a year-end scramble.', 'One team covers planning through to filing, so nothing is lost in handoff.'],
      },
      {
        slug: 'gst',
        title: 'GST Consultancy',
        subtitle: 'Registration, return filing, reconciliation, and refunds.',
        offerings: [
          { title: 'Return Filing', desc: 'Timely filing of GSTR-1, GSTR-3B, GSTR-9, and GSTR-9C with proper reconciliation.' },
          { title: 'GST Audit & Reconciliation', desc: 'Annual GST audit, GSTR-2A/2B reconciliation, and ITC eligibility review to maximise credit utilisation.' },
          { title: 'Refund Claims', desc: 'End-to-end support for GST refund applications — exports, inverted duty structure, and excess cash ledger refunds.' },
          { title: 'Advisory & Classification', desc: 'HSN/SAC classification, taxability opinions, and structuring advice for complex transactions.' },
          { title: 'E-Way Bill & E-Invoicing Compliance', desc: 'Advisory and setup for e-way bill generation and e-invoicing implementation.' },
        ],
        whyUs: ['Proactive GSTR-2B reconciliation catches ITC mismatches before they become notices.', 'Advisory identifies refund opportunities, not just compliance obligations.'],
      },
      {
        slug: 'tds',
        title: 'TDS Consultancy',
        subtitle: 'Deduction, deposit, returns, and certificates — managed end-to-end.',
        offerings: [
          { title: 'TDS Applicability Advisory', desc: 'Identifying the correct section and rate for each category of payment before deduction.' },
          { title: 'Quarterly Return Filing', desc: 'Preparation and filing of Forms 24Q, 26Q, and 27Q within statutory deadlines.' },
          { title: 'TDS Certificate Issuance', desc: 'Timely issuance of Form 16 and Form 16A to deductees.' },
          { title: 'Deposit & Reconciliation', desc: 'Monthly deposit tracking and reconciliation against books to prevent default notices before they arise.' },
        ],
        whyUs: ['A monthly compliance rhythm that prevents late-deposit interest and default notices.', 'Advisory on correct section applicability — the single most common source of TDS errors.'],
      },
    ],
  },
  {
    slug: 'audit',
    title: 'Auditing Services',
    shortDesc: 'Statutory, internal, tax and forensic audits. Independent assurance that strengthens governance.',
    subtitle: 'Assurance you can trust. Insights you can use. Our audits go beyond compliance to deliver transparency, accountability, and a stronger business foundation.',
    heroImage: images.cityTowers,
    offerings: [
      { title: 'Statutory Audits', desc: 'Full compliance with legal and regulatory requirements, presenting a true and fair view of financial statements for companies, banks, and institutions.' },
      { title: 'Internal Audits', desc: 'Evaluating and strengthening internal controls, risk management, and governance processes to safeguard business assets and improve operational efficiency.' },
      { title: 'Tax Audits', desc: 'Statutory tax audits under Section 44AB of the Income Tax Act, identifying opportunities for effective tax management alongside full compliance.' },
      { title: 'Due Diligence Audits', desc: 'Thorough financial and operational reviews for mergers, acquisitions, investments, and strategic partnerships.' },
      { title: 'Management Audits', desc: 'Assessing business policies, processes, and performance to provide strategic recommendations that improve governance and decision-making.' },
      { title: 'Bank & Concurrent Audits', desc: 'Specialised bank statutory audits, concurrent audits, revenue audits, credit audits, stock audits, and fraud investigations including EDP environment audits.' },
      { title: 'Compliance & Special Purpose Audits', desc: 'Industry-specific regulatory audits, grant audits, subsidy certifications, and any special-purpose audit requirement.' },
    ],
    whyUs: [
      'Recognised by the Reserve Bank of India (RBI) and the Comptroller and Auditor General (C&AG) of India.',
      'CA Naresh Kumar Gupta brings 32 years of bank and institutional audit experience.',
      'Comprehensive approach combining compliance-driven auditing with operational efficiency insights.',
      'Independent and objective findings that help management make informed decisions.',
    ],
    ctaLabel: 'Request an Audit',
  },
  {
    slug: 'financial-planning',
    title: 'Financial Planning',
    shortDesc: 'Wealth management, investment advisory, retirement planning and business financial strategy.',
    subtitle: 'Financial clarity today, prosperity tomorrow. Roadmaps for security, growth, and lasting wealth.',
    heroImage: images.analyticsDashboard,
    offerings: [
      { title: 'Wealth Management', desc: 'Structured strategies to grow, protect, and manage wealth effectively across asset classes and life stages.' },
      { title: 'Tax Planning & Optimisation', desc: 'Proactive planning to reduce tax liabilities while staying fully compliant — coordinated across income tax, capital gains, and estate.' },
      { title: 'Investment Advisory', desc: 'Guidance on investments aligned with financial goals, time horizon, and risk appetite.' },
      { title: 'Retirement Planning', desc: 'Building a financially independent retirement through NPS, PPF, annuities, and property planning.' },
      { title: 'Business Financial Planning', desc: 'Cash flow optimisation, working capital planning, and financial strategy for entrepreneurs and growing businesses.' },
      { title: 'Risk & Insurance Advisory', desc: 'Assessing financial risks and designing coverage strategies that protect business, assets, and family.' },
    ],
    whyUs: [
      'Financial plans built around individual goals, not a generic product recommendation.',
      'Expertise spanning financial, legal, and tax frameworks — integrated advice, not siloed opinions.',
      'A long-term focus on tomorrow\'s opportunities, not just this year\'s tax saving.',
    ],
    ctaLabel: 'Start Planning',
  },
  {
    slug: 'accounting',
    title: 'Accounting & Book Keeping',
    shortDesc: 'Systematic bookkeeping, financial statements, payroll, and MIS reporting.',
    subtitle: 'Accuracy today, confidence tomorrow. Sound accounting is the backbone of every successful business decision.',
    heroImage: images.deskLedgerBook,
    offerings: [
      { title: 'Bookkeeping & Record Maintenance', desc: 'Systematic recording of all financial transactions to ensure accuracy, transparency, and audit-readiness at all times.' },
      { title: 'Financial Statement Preparation', desc: 'Timely preparation of balance sheets, profit & loss accounts, and cash flow statements in line with statutory requirements.' },
      { title: 'Accounts Payable & Receivable Management', desc: 'Streamlining payment cycles and receivables to optimise working capital and improve cash flow visibility.' },
      { title: 'Payroll Processing', desc: 'Efficient and compliant management of employee salaries, benefits, deductions, PF, ESI, and professional tax.' },
      { title: 'MIS & Periodic Reporting', desc: 'Insightful management reports — monthly, quarterly, annual — to monitor business performance and support decision-making.' },
      { title: 'Accounting System Setup & Automation', desc: 'Designing and implementing accounting software solutions — Tally, Zoho Books, QuickBooks — for efficiency and accuracy.' },
    ],
    whyUs: [
      'Deep knowledge of accounting principles, software tools, and industry-specific practices.',
      'Customised solutions built around how each client\'s business actually operates.',
      'Strategic insights that go beyond bookkeeping to support better financial decisions.',
    ],
  },
]

export function getCategory(slug: string) {
  return serviceCategories.find((c) => c.slug === slug)
}

export function getSubService(categorySlug: string, subSlug: string) {
  const category = getCategory(categorySlug)
  const sub = category?.subServices?.find((s) => s.slug === subSlug)
  return category && sub ? { category, sub } : undefined
}
