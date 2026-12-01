// Single source of truth for firm-wide content: identity, contact details,
// partner bios, service list and factual credentials. Referenced by
// Navbar, Footer, ServiceLayout, and the various page components so that
// facts (address, phone, qualifications) only ever live in one place.

export const firm = {
  name: 'ANKG & Associates',
  fullName: 'ANKG & Associates, Chartered Accountants',
  tagline: 'Where Expertise Meets Integrity',
  foundingYear: 2005,
  phone: '+91 81300 76256',
  phoneE164: '+918130076256',
  phoneHref: 'tel:+918130076256',
  email: 'info@ankgassociates.com',
  emailSecondary: 'ankgassociates@gmail.com',
  website: 'https://ankgassociates.com',
  logoUrl: '/images/logo.png',
  address: {
    line1: '228, 2nd Floor, Amrapali Corporate Hub',
    line2: 'Sector-2, IMT Manesar',
    city: 'Gurugram',
    state: 'Haryana',
    postalCode: '122050',
    country: 'India',
    full: '228, 2nd Floor, Amrapali Corporate Hub, Sector-2, IMT Manesar, Gurugram – 122050, Haryana',
    mapQuery: '228, 2nd Floor, Amrapali Corporate Hub, Sector-2, IMT Manesar, Gurugram, Haryana 122050',
    geo: { latitude: 28.3671, longitude: 76.9476 },
  },
  delhiOffice: 'Available for personal meetings by prior appointment.',
  officeHours: [
    { day: 'Monday – Friday', hours: '9:30 AM – 6:30 PM' },
    { day: 'Saturday', hours: '10:00 AM – 2:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ],
  socials: {
    linkedin: 'https://www.linkedin.com/company/ankgassociates',
    facebook: 'https://www.facebook.com/ankgassociates',
  },
}

// Factual, verifiable credentials only — no subjective or superlative language,
// consistent with ICAI's Code of Ethics restrictions on advertising claims.
export const credentialsFull = [
  'RBI Empanelled — Reserve Bank of India',
  'C&AG Empanelled — Comptroller & Auditor General',
  'ICAI Registered Chartered Accountancy Firm',
  'Social Auditor — Institute of Social Auditors (ISAID)',
  'Peer Reviewer — ICAI Peer Review Board',
  'Empanelled with IICA for Independent Directors',
  'Anti-Money Laundering Certified Professional',
  'NIRC Certificate of Appreciation, 2023-24 & 2024-25',
]

export const credentialsShort = [
  'RBI Empanelled',
  'C&AG Empanelled',
  'ICAI Registered',
  'Peer Review Board',
]

export const trustBar = [
  'RBI Empanelled',
  'C&AG Empanelled',
  'ICAI Registered Firm',
  'Est. 2005',
  'IMT Manesar, Gurugram',
  'Peer Review Board ICAI',
]

export const servingEntities =
  'Individuals (Resident & NRI) · Corporates (SME, Large, MNC) · Partnership Firms · HUF · AOP · BOI · NGOs · Trusts · NBFCs · Startups'

export interface Partner {
  slug: string
  name: string
  quals: string
  role: string
  experience: string
  photo: string
  badges: string[]
  shortSummary: string
  bio: string[]
  specializations: string[]
  recognitions?: string[]
}

export const partners: Partner[] = [
  {
    slug: 'naresh-kumar-gupta',
    name: 'CA Naresh Kumar Gupta',
    quals: 'B.Com., F.C.A.',
    role: 'Founding Partner',
    experience: '32 years',
    photo: '/images/partners/naresh-kumar-gupta.jpeg',
    badges: ['Statutory Audits', 'Bank Audits', 'NBFC & RBI', 'AML Certified', 'Business Valuation'],
    shortSummary:
      'With 32 years of professional experience, specialising in auditing, banking, income tax, NBFC regulations and business valuation. Certified Anti-Money Laundering professional.',
    bio: [
      'With 32 years of professional experience, CA Naresh Kumar Gupta has gained extensive expertise across various domains, particularly auditing, finance, banking, income tax, and taxation. His proficiency includes critical scrutiny and compilation of financial data, enhancing internal control systems, financial management, and conducting internal and statutory audits for public and private sector entities, banks, financial institutions, and cooperative societies.',
      'His audit experience spans bank statutory audits, concurrent audits, government audits, revenue audits, credit audits, stock audits, and fraud investigations, including audits in an EDP (Electronic Data Processing) environment.',
      'In addition, he has comprehensive experience in tax and financial advisory services for corporate and non-corporate entities. His expertise extends to debt-equity planning, project financing, appraisal, monitoring, restructuring, rehabilitation, business valuation, audits, and RBI-related matters, including NBFC regulations and due diligence for banks and companies.',
      'He is also a certified professional in "Anti-Money Laundering and Allied Laws."',
    ],
    specializations: [
      'Statutory & Internal Audits',
      'Bank Statutory Audits',
      'Concurrent & Revenue Audits',
      'Credit & Stock Audits',
      'Fraud Investigations',
      'NBFC Regulations & RBI Matters',
      'Debt-Equity Planning',
      'Project Financing & Appraisal',
      'Business Valuation',
      'Anti-Money Laundering',
      'EDP Environment Audits',
      'Due Diligence for Banks',
    ],
  },
  {
    slug: 'asha-k-sharma',
    name: 'CA Asha K. Sharma',
    quals: 'B.Com. (Hons), F.C.A., DISA, Social Auditor (ISAID)',
    role: 'Partner',
    experience: '14+ years',
    photo: '/images/partners/asha-k-sharma.jpeg',
    badges: ['NIRC Award 2023-24 & 2024-25', 'MEC STBA Delhi 2025-27', 'DISA Certified', 'GST Specialist', 'Social Auditor'],
    shortSummary:
      '14+ years of expertise in GST, income tax litigation, investigation audits, startup advisory and corporate training. Elected MEC of Sales Tax Bar Association Delhi 2025-27.',
    bio: [
      'CA Asha K. Sharma is a seasoned professional with over 14 years of post-qualification experience in audit and taxation. Her expertise spans investigation audits, financial due diligence, advisory and litigation practice in GST and income tax matters, start-up advisory and compliance services. She is also engaged in corporate training and MIS development, assisting entrepreneurs in building and strengthening their in-house accounts and finance teams.',
      'Committed to continuous learning, she has successfully completed several specialised courses including DISA, Certificate Courses on Cooperatives & NPOs, Indirect Taxes, Forensic Audit and Fraud Prevention, Concurrent Audit of Banks, GST, Forex & Treasury Management, Business Responsibility & Sustainability Reporting (BSR), MSME & Start-Ups, and Artificial Intelligence (AICA-1) from ICAI.',
      'She is a qualified Social Auditor and a member of the Institute of Social Auditors of India. She is additionally empanelled with the Indian Institute of Corporate Affairs (IICA) for the Independent Director panel and is a Peer Reviewer empanelled with the Peer Review Board of ICAI.',
    ],
    specializations: [
      'GST Advisory & Litigation',
      'Income Tax Litigation',
      'Investigation Audits',
      'Financial Due Diligence',
      'Startup Advisory',
      'Corporate Training & MIS',
      'Forensic Audit & Fraud Prevention',
      'Concurrent Audit of Banks',
      'Social Audit (ISAID)',
      'Independent Director Panel (IICA)',
      'Peer Review (ICAI)',
      'Business Responsibility & Sustainability Reporting',
    ],
    recognitions: [
      'Member Executive Committee (MEC) 2025-27, Sales Tax Bar Association (Regd), Delhi',
      'Convenor, Lady Member Welfare Committee, STBA Delhi (2025-27)',
      'Co-Convenor, Member Grievance Redressal Committee, STBA Delhi (2025-27)',
      'Dy. Convenor, Laxmi Nagar CPE Study Circle, NIRC of ICAI (2022-2025)',
      'Nominated Special Invitee — Study Circle Coordination Committee, NIRC of ICAI (2024-25)',
      'NIRC of ICAI Certificate of Appreciation — 2023-24 & 2024-25',
      'Founder Trustee & Secretary, GWCAA — Gurugram Women Chartered Accountants Association',
    ],
  },
]

export const aboutLinks = [
  { href: '/about/firm', label: 'About the Firm' },
  { href: '/about/partners', label: 'Our Partners' },
  { href: '/about/values', label: 'Values & Strength' },
]

export const clientSectors = [
  'Manufacturing Industries',
  'Wholesalers & Retailers',
  'Builders & Developers',
  'Interior & Fashion Designers',
  'Manpower Management Firms',
  'Hospitality Industry',
  'Chit Fund Companies & NBFCs',
  'Advocates & Consultants',
  'Custom House Agents',
  'Startups & SMEs',
  'NGOs & Charitable Trusts',
  'NRI Individuals',
]

// Categories used to organise documents in the client portal.
export const documentCategories = [
  'Income Tax / ITR',
  'GST',
  'TDS / TCS',
  'Audit & Reports',
  'ROC / MCA',
  'Invoices & Statements',
  'Other',
]
