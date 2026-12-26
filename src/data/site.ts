// Jediné místo pro údaje o firmě. Musí se shodovat se zápisem na Google, Mapy.cz a Firmy.cz.
export const site = {
  // TODO: doplnit skutečnou doménu (používá se pro canonical, sitemap a schema.org)
  url: 'https://www.sanacestasa.cz',
  brand: 'Sanace Stasa',
  owner: 'Ondřej Večerka',
  ico: '08015163',
  phone: '605 605 605',
  email: 'email@test.cz',
  since: 2006,
  address: {
    street: 'Hradisko 84',
    city: 'Kroměříž',
    postalCode: '767 01',
    region: 'Zlínský kraj',
  },
  areaServed: [
    'Kroměříž', 'Hulín', 'Holešov', 'Chropyně', 'Kojetín', 'Bystřice pod Hostýnem',
    'Zdounky', 'Morkovice-Slížany', 'Koryčany', 'Rataje', 'Žalkovice', 'Třebětice',
    'Střílky', 'Rymice', 'Litenčice', 'Vážany', 'Otrokovice', 'Tlumačov', 'Napajedla',
    'Zlín', 'Přerov', 'Tovačov',
  ],
  // Zobrazovat jen doložené certifikace. Soubor certifikátu dát do public/certifikaty/.
  // TODO: neověřené podklady – přidat až po potvrzení přesného názvu a skenu certifikátu:
  //   { name: 'Tondach', description: 'Certifikovaná pokládka pálené krytiny Tondach.' },
  //   { name: 'Rheinzink', description: 'Školení pro klempířské práce z titanzinku Rheinzink.' },
  certifications: [] as { name: string; description: string }[],
  social: [] as string[], // odkazy na Google, Firmy.cz, Facebook → schema.org sameAs
};

export const phoneHref = `tel:+420${site.phone.replace(/\s/g, '')}`;
export const yearsInBusiness = new Date().getFullYear() - site.since;
