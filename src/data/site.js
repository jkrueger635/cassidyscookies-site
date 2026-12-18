// Everything client-specific lives here.
export const site = {
  name: "Cassidy's Cookies",
  short: "Cassidy's Cookies",
  url: 'https://cassidyscookies.com', // no trailing slash; same as astro.config.mjs `site`
  title: "Cassidy's Cookies",
  description: 'Learn to decorate sugar cookies in a beginner-friendly cookie decorating class. No experience needed, and all supplies are provided.',
  email: 'cassidyscookies5@gmail.com',
  elfsightId: 'b1fef628-4cf9-44f2-bc52-3ece5019c720',
};

export const logo = { path: '/images/cassidys-cookies-logo.png', width: 692, height: 350 };

// The class shown in "This Month's Class". Edit here when a new class is announced:
// the page AND its structured data (JSON-LD) both read from this object.
export const currentClass = {
  name: 'Letters to Santa',
  start: '2026-12-20T09:00:00-06:00', // Central time (Yankton, SD)
  end: '2026-12-20T11:00:00-06:00',
  dateLabel: 'December 20, 2026',
  timeLabel: '9:00am - 11:00am',
  price: 55,
  soldOut: true, // true shows a disabled "Sold Out" button; false shows "Sign up" linking to signupUrl
  signupUrl: '', // Stripe payment link for this class (needed when soldOut is false)
  image: '/images/letters-to-santa.webp',
  imageAlt: 'Letters to Santa cookie set: a sleigh, a Christmas tree, a North Pole sign, a Santa Mail box, a shop and a Dear Santa letter',
  heroAlt: 'Six Santa-themed decorated cookies: a sleigh, a Christmas tree, a North Pole sign, a Santa Mail box, a shop and a Dear Santa letter',
  cookies: 6,
  venue: { name: 'The Den', street: '235 Broadway Ave', city: 'Yankton', region: 'SD' },
};
