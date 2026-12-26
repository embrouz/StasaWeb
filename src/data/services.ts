export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  includes: string[];
  materials?: string[];
  faq: Faq[];
}

export const services: Service[] = [
  {
    slug: 'pokryvacske-prace',
    name: 'Pokrývačské práce',
    title: 'Pokrývač Kroměříž – nové střechy a výměna krytiny',
    description:
      'Pokrývačské práce v Kroměříži a okolí: pokládka pálené, betonové i plechové krytiny, výměna střechy, pojistná hydroizolace a zateplení.',
    h1: 'Pokrývačské práce v Kroměříži a okolí',
    lead:
      'Pokládáme nové střechy a měníme dosloužilou krytinu na rodinných domech, chalupách i hospodářských budovách. Střechu řešíme celou – od laťování po hřebenáč.',
    includes: [
      'Pokládka pálené a betonové tašky',
      'Plechové a falcované krytiny',
      'Výměna staré krytiny včetně demontáže a odvozu',
      'Pojistná hydroizolace a kontralatě',
      'Zateplení střechy a podkroví',
      'Hřebeny, nároží, úžlabí a prostupy',
    ],
    materials: ['Pálená taška Tondach', 'Betonová taška', 'Plechová krytina', 'Falcovaný plech'],
    faq: [
      {
        q: 'Kdy se vyplatí střechu opravit a kdy vyměnit celou krytinu?',
        a: 'Pokud je poškozených jen několik tašek nebo detail u komína, stačí oprava. Když krytina praská, odlupuje se, je nasáklá nebo chybí pojistná hydroizolace a zatéká na více místech, je výměna dlouhodobě levnější než opakované opravy. Rozhodneme po prohlídce střechy.',
      },
      {
        q: 'Potřebuji na výměnu krytiny stavební povolení?',
        a: 'Výměna krytiny bez změny konstrukce a vzhledu je obvykle udržovací práce bez povolení. V městské památkové rezervaci Kroměříž a v památkových zónách je ale potřeba závazné stanovisko orgánu památkové péče. Pokud si nejste jistí, zeptejte se na stavebním úřadě – rádi poradíme, co si připravit.',
      },
      {
        q: 'Jak dlouho trvá výměna střechy na rodinném domě?',
        a: 'U běžného rodinného domu obvykle jednotky týdnů podle velikosti, členitosti střechy a počasí. Přesný harmonogram dostanete s nabídkou.',
      },
    ],
  },
  {
    slug: 'klempirske-prace',
    name: 'Klempířské práce',
    title: 'Klempíř Kroměříž – oplechování, okapy, klempířské prvky',
    description:
      'Klempířské práce v Kroměříži a okolí: oplechování komínů, atik a parapetů, okapy a svody, výroba atypických prvků z titanzinku, mědi i lakovaného plechu.',
    h1: 'Klempířské práce v Kroměříži a okolí',
    lead:
      'Klempířské detaily rozhodují o tom, jestli střecha nezatéká. Oplechování vyrábíme na míru a osazujeme ho tak, aby voda šla vždy tam, kam má.',
    includes: [
      'Oplechování komínů, atik, zdí a vikýřů',
      'Parapety a římsy',
      'Úžlabí, lemování a závětrné lišty',
      'Okapové systémy a svody',
      'Výroba atypických prvků na míru',
      'Opravy a výměna starého oplechování',
    ],
    materials: ['Rheinzink (titanzinek)', 'Měď', 'Pozinkovaný a lakovaný plech', 'Hliník'],
    faq: [
      {
        q: 'Jaký materiál zvolit na oplechování?',
        a: 'Lakovaný pozinkovaný plech je cenově nejdostupnější a lze ho barevně sladit se střechou. Titanzinek a měď jsou dražší, ale vydrží desítky let bez nátěrů a hodí se i na historické stavby.',
      },
      {
        q: 'Proč zatéká kolem komína?',
        a: 'Nejčastěji kvůli prasklému tmelu, uvolněnému nebo zkorodovanému oplechování či chybějící zadní úžlabní části. Tmel je jen dočasné řešení – trvale pomůže správně provedené oplechování.',
      },
    ],
  },
  {
    slug: 'tesarske-prace',
    name: 'Tesařské práce a krovy',
    title: 'Tesař Kroměříž – krovy, výměna a opravy krovů',
    description:
      'Tesařské práce v Kroměříži a okolí: nové krovy, výměna a opravy poškozených krovů, podbití, vikýře a dřevěné konstrukce.',
    h1: 'Tesařské práce a krovy',
    lead:
      'Krov je základ každé šikmé střechy. Stavíme nové krovy, opravujeme poškozené prvky a připravíme konstrukci tak, aby na ní krytina vydržela desítky let.',
    includes: [
      'Nové krovy pro novostavby',
      'Výměna a zesílení poškozených krokví a vaznic',
      'Ošetření dřeva proti škůdcům a houbám',
      'Vikýře a úpravy střechy pro podkroví',
      'Podbití přesahů střechy',
      'Bednění a dřevěné konstrukce',
    ],
    faq: [
      {
        q: 'Jak poznám, že je krov potřeba opravit?',
        a: 'Varovné signály jsou prohnutá střecha, praskliny v trámech, stopy po zatékání, hniloba u pozednice nebo požerky od dřevokazného hmyzu. Při prohlídce krov zkontrolujeme a navrhneme, co stačí opravit a co vyměnit.',
      },
      {
        q: 'Má smysl měnit krov zároveň s krytinou?',
        a: 'Ano. Při výměně krytiny je krov odkrytý, takže oprava je nejjednodušší a nejlevnější. Později by to znamenalo znovu sundávat krytinu.',
      },
    ],
  },
  {
    slug: 'opravy-strech',
    name: 'Opravy střech',
    title: 'Oprava střechy Kroměříž – zatékání, poškozená krytina',
    description:
      'Opravy střech v Kroměříži a okolí: zatékání, uvolněné a prasklé tašky, poškození po bouřce, opravy hřebenů, komínů a klempířských detailů.',
    h1: 'Opravy střech a odstranění zatékání',
    lead:
      'Zatéká vám? Najdeme příčinu, ne jen místo, kde se objevila skvrna. Opravujeme šikmé střechy všech typů – od výměny pár tašek po opravu celé části střechy.',
    includes: [
      'Hledání a odstranění příčiny zatékání',
      'Výměna prasklých a uvolněných tašek',
      'Opravy po bouřce, vichřici a krupobití',
      'Přetmelení a oprava hřebenů a nároží',
      'Opravy oplechování a úžlabí',
      'Kontrola stavu střechy',
    ],
    faq: [
      {
        q: 'Co dělat, když začne zatékat?',
        a: 'Zachyťte vodu, odstraňte z dosahu elektrospotřebiče a pokud je to bezpečné, vyfoťte místo na půdě i zvenku. Na střechu za deště nelezte. Zavolejte nám a fotky pošlete e-mailem – podle nich často odhadneme příčinu už předem.',
      },
      {
        q: 'Platí opravu po bouřce pojišťovna?',
        a: 'Škody způsobené vichřicí nebo krupobitím obvykle kryje pojištění nemovitosti. Před opravou škodu nafoťte a nahlaste pojišťovně. Na vyžádání připravíme nabídku a fakturu pro pojišťovnu.',
      },
    ],
  },
  {
    slug: 'okapy-a-svody',
    name: 'Okapy a svody',
    title: 'Okapy a svody Kroměříž – montáž, výměna, čištění',
    description:
      'Montáž a výměna okapů a svodů v Kroměříži a okolí. Pozink, lakovaný plech, titanzinek i měď. Opravy, čištění a ochrana proti listí.',
    h1: 'Okapy a svody – montáž a výměna',
    lead:
      'Funkční okapy chrání fasádu i základy domu před vodou. Montujeme nové okapové systémy, měníme staré a opravujeme ty, které přetékají nebo tečou.',
    includes: [
      'Montáž nových okapů a svodů',
      'Výměna starých a děravých žlabů',
      'Opravy spojů, háků a sklonu žlabu',
      'Čištění okapů',
      'Lapače listí a sněhové zábrany',
      'Napojení svodů na kanalizaci nebo nádrž',
    ],
    materials: ['Pozinkovaný plech', 'Lakovaný plech', 'Titanzinek', 'Měď'],
    faq: [
      {
        q: 'Proč okap přetéká?',
        a: 'Nejčastěji je ucpaný listím, má špatný spád nebo je poddimenzovaný pro velikost střechy. Někdy stačí vyčistit a přenastavit háky, jindy je lepší okap vyměnit za větší.',
      },
      {
        q: 'Kdy je nejlepší okapy čistit?',
        a: 'Ideálně na podzim po opadu listí a na jaře. Pokud máte u domu stromy, vyplatí se lapače listí nebo síťky do žlabu.',
      },
    ],
  },
  {
    slug: 'stresni-okna',
    name: 'Střešní okna',
    title: 'Střešní okna Kroměříž – montáž a výměna',
    description:
      'Montáž a výměna střešních oken v Kroměříži a okolí. Osazení do nové i stávající střechy včetně lemování, izolace a vnitřního ostění.',
    h1: 'Montáž a výměna střešních oken',
    lead:
      'Střešní okno musí být správně osazené v krytině i v izolaci, jinak zatéká nebo se rosí. Okna montujeme do nových i stávajících střech včetně lemování a napojení na parozábranu.',
    includes: [
      'Montáž nových střešních oken',
      'Výměna starých oken',
      'Lemování a napojení na krytinu',
      'Zateplení a parotěsné napojení',
      'Vnitřní ostění',
      'Výlezy na střechu',
    ],
    faq: [
      {
        q: 'Jde přidat střešní okno do hotové střechy?',
        a: 'Ano. Krytinu v místě okna rozebereme, upravíme laťování a případně krokve, osadíme okno s lemováním a krytinu vrátíme zpět.',
      },
      {
        q: 'Proč se střešní okno rosí?',
        a: 'Často kvůli chybějící izolaci kolem rámu nebo špatnému napojení parozábrany. Pomáhá i správné větrání a umístění topení pod oknem.',
      },
    ],
  },
  {
    slug: 'pergoly-a-pristresky',
    name: 'Pergoly a přístřešky',
    title: 'Pergoly a přístřešky Kroměříž – dřevěné na míru',
    description:
      'Dřevěné pergoly, přístřešky na auto, altány a kryté terasy na míru v Kroměříži a okolí. Včetně střešní krytiny a okapů.',
    h1: 'Dřevěné pergoly a přístřešky na míru',
    lead:
      'Navrhneme a postavíme pergolu, přístřešek na auto nebo altán přesně podle vašeho místa. Postaráme se o konstrukci, střechu i odvodnění.',
    includes: [
      'Pergoly k domu i volně stojící',
      'Přístřešky na auto (carporty)',
      'Zahradní altány',
      'Kryté terasy a vstupy',
      'Střešní krytina a okapy',
      'Ošetření dřeva',
    ],
    faq: [
      {
        q: 'Potřebuji na pergolu povolení?',
        a: 'Záleží na velikosti, umístění a tom, zda je spojená s domem. Menší stavby do určité plochy u rodinného domu často povolení nevyžadují, ale vždy si to ověřte na stavebním úřadě.',
      },
    ],
  },
];
