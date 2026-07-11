// Curated Unsplash photography (verified to load; Unsplash License permits free
// commercial use). Helper builds a sized/cropped CDN URL from a bare photo id.
// Every image was individually fetched and visually reviewed before use — none
// show non-Indian tax forms or other jurisdiction-specific document text, since
// this is an Indian CA firm site.

function unsplash(id: string, w = 1600) {
  return `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`
}

export const images = {
  deskChartsBinders: unsplash('photo-1762427354051-a9bdb181ae3b'), // calculator, binders, pie/bar charts — accounting desk
  deskCalculatorNotebook: unsplash('photo-1762427355235-dd22e5cb010c'), // calculator, binder, notebook, pen
  deskLedgerBook: unsplash('photo-1762427907123-c7ab022a5de7'), // open ledger book with handwritten entries
  deskChartGlasses: unsplash('photo-1779729686198-117c1307894d'), // calculator, rate chart, glasses
  officeExterior: unsplash('photo-1554469384-e58fac16e23a'), // glass office building, vertical
  teamLaptops: unsplash('photo-1521737604893-d14cc237f11d'), // team working around a table
  handshake: unsplash('photo-1521791136064-7986c2920216'), // handshake close-up
  signingDocument: unsplash('photo-1450101499163-c8848c66ca85'), // hand signing a document
  consultation: unsplash('photo-1573497620053-ea5300f94f21'), // two people consulting at a table
  cityTowers: unsplash('photo-1486406146926-c627a92ad1ab'), // office towers, low angle
  analyticsDashboard: unsplash('photo-1560472354-b33ff0c44a43'), // analytics dashboard close-up
  professionalSuit: unsplash('photo-1507679799987-c73779587ccf'), // professional adjusting jacket
} as const

export type ImageKey = keyof typeof images
