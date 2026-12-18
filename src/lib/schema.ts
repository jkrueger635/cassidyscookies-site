// JSON-LD structured data, built at build time from the site's own data (src/data/site.js).
// Nothing here is invented: every value comes from text already visible on the page.
import { site, logo, currentClass as c } from '../data/site.js';

const abs = (path: string) => new URL(path, site.url).href;
const orgId = `${site.url}/#organization`;

export function buildSchema() {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: site.name,
      url: `${site.url}/`,
      logo: { '@type': 'ImageObject', url: abs(logo.path), width: logo.width, height: logo.height },
      description: site.description,
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      name: site.name,
      url: `${site.url}/`,
      publisher: { '@id': orgId },
      inLanguage: 'en-US',
    },
    {
      '@type': 'Service',
      '@id': `${site.url}/#private-classes`,
      name: 'Private Cookie Decorating Classes',
      serviceType: 'Cookie decorating class',
      provider: { '@id': orgId },
      url: `${site.url}/#private`,
      description:
        'A private cookie decorating class for an event or a group. The instructor comes to your home or venue; you provide the work space and seating, and the instructor provides everything needed for the class. ' +
        "Children's classes (ages 6-12): minimum 10 kids, maximum 20, each child decorates a 3 cookie set, about 1 to 1.5 hours. " +
        'Adult classes: minimum 10, maximum 20, each person decorates a 6 cookie set, about 2 hours. Contact for pricing.',
    },
  ];

  // The current class. Omitted automatically once its end time has passed at build time.
  if (new Date(c.end).getTime() > Date.now()) {
    graph.push({
      '@type': 'Event',
      '@id': `${site.url}/#current-class`,
      name: c.name,
      description:
        `${c.name}: a cookie decorating class. Practice basic piping and filling techniques and decorate ${c.cookies} cookies. ` +
        'No experience needed and all supplies are provided. Recommended for ages 10 and up.',
      startDate: c.start,
      endDate: c.end,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: c.venue.name,
        address: {
          '@type': 'PostalAddress',
          streetAddress: c.venue.street,
          addressLocality: c.venue.city,
          addressRegion: c.venue.region,
          addressCountry: 'US',
        },
      },
      image: [abs(c.image)],
      organizer: { '@id': orgId },
      isAccessibleForFree: false,
      offers: {
        '@type': 'Offer',
        price: String(c.price),
        priceCurrency: 'USD',
        availability: c.soldOut ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
        url: c.soldOut || !c.signupUrl ? `${site.url}/#class` : c.signupUrl,
      },
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
