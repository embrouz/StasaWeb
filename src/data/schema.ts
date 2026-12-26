import { site } from './site';
import type { Faq, Service } from './services';

const businessId = `${site.url}/#firma`;

export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    '@id': businessId,
    name: site.brand,
    founder: { '@type': 'Person', name: site.owner },
    url: `${site.url}/`,
    telephone: `+420 ${site.phone}`,
    email: site.email,
    taxID: site.ico,
    foundingDate: String(site.since),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.postalCode,
      addressRegion: site.address.region,
      addressCountry: 'CZ',
    },
    areaServed: site.areaServed.map((name) => ({ '@type': 'City', name })),
    sameAs: site.social,
  };
}

export function serviceSchema(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: `${site.url}/${service.slug}/`,
    provider: { '@id': businessId },
    areaServed: site.areaServed.map((name) => ({ '@type': 'City', name })),
  };
}

export function faqSchema(faq: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}
