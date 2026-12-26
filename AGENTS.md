# Kontext projektu

Jednoduchý prezentační web pro místního tesaře, klempíře a pokrývače z Kroměříže.
Hlavním cílem jsou relevantní lokální poptávky, ne složitost webu ani samotné skóre nástrojů.
Konkurence slouží jako inspirace, nikoli ke kopírování obsahu nebo vzhledu.

## Schválený směr

- Statický web v Astru. WordPress ani CMS nyní nepřidávat; editaci řešit až podle skutečné potřeby.
- Jednoduchý, čitelný web s důrazem na mobil, rychlost, přístupnost, lokální SEO a snadný kontakt.
- Vizuální styl technického katalogu: grafitové úvody, dělicí linky místo zaoblených karet
  a zlatá hlavní akce. Vedlejší akce mají menší vizuální váhu.
- Služby zadané uživatelem: pokrývačské práce, klempířské práce, tesařské práce (krovy),
  opravy střech, okapy a svody, střešní okna, pergoly a přístřešky.
- Hlavní specializace: plechové střechy a klempířské práce. Tesařina zůstává v nabídce,
  ale na úvodu není hlavním sdělením.
- Ukázky skutečných realizací a doložené certifikace mají budovat důvěru.
  Nevymýšlet zakázky, recenze, kvalifikace, záruky ani jiné marketingové sliby.

## Údaje a otevřené věci před zveřejněním

- Uživatel zadal pracovní značku „Sanace Stasa“ a působení v oboru od roku 2006.
  Původní zadání odkazovalo na Ondřeje Večerku, IČO 08015163.
  Před zveřejněním potvrdit spojení značky s tímto podnikatelem a správnost právních údajů.
- Telefon `605 605 605` a e-mail `email@test.cz` jsou pracovní kontakty pro návrh;
  před zveřejněním nahradit nebo výslovně potvrdit.
- Doména v `src/data/site.ts` je pracovní návrh, nikoli ověřená vlastněná doména.
  Při výběru domény zkontrolovat také `astro.config.mjs`, canonical, sitemap a strukturovaná data.
- Kroměříž a okolí jsou cílovou oblastí. Konkrétní seznam obcí v datech musí potvrdit majitel.
- Certifikace nejsou ověřené. Uživatel napsal „Rheinmetall“ a „Todach“;
  nezaměňovat automaticky za Rheinzink a Tondach. Potvrdit přesné názvy a obsah dokladů.
  Seznam certifikací je proto zatím prázdný. Značky materiálů v textech nejsou důkaz certifikace.
- Fotografie, popisy skutečných realizací a doklady zatím nejsou dodané.
- Podrobné texty služeb a uváděné materiály musí před publikací potvrdit majitel.
- Hosting ani případné zpracování formuláře nejsou rozhodnuté.
  Aktuální kontakt používá telefon a e-mail, nikoli odesílací formulář.
- Úplný srovnávací průzkum konkurence není doložený. Netvrdit, že proběhl,
  ani slibovat první pozice ve vyhledávání.
- Součástí plánu zveřejnění je Google Business Profile, Firmy.cz / Mapy.com,
  konzistentní firemní údaje a Search Console; jejich zřízení ani ověření není potvrzené.

## Práce s projektem

- Spuštění, sestavení a umístění obsahu jsou v `README.md`; neduplikovat zde technický návod.
- Firemní údaje upravovat v `src/data/site.ts`, služby v `src/data/services.ts`
  a realizace v `src/data/references.ts`. Před změnou navázat na existující komponenty a styly.
- Zdrojové soubory jsou v `src/` a `public/`; neupravovat ručně generovaný `dist/`.
- Po změnách kódu použít `npm run check` a `npm run build`.
  Dokumentační změny samy o sobě build nevyžadují. Výsledky kontrol uvádět poctivě;
  úspěšný build není ověření vzhledu, přístupnosti ani SEO v provozu.
- Nepřidávat závislosti, klientský JavaScript nebo externí služby bez konkrétní potřeby.
  Významné změny chování a nové služby nejdřív projednat s uživatelem.
- Necommitovat ani nepushovat bez výslovného pokynu.
- Tento soubor udržovat stručný: aktualizovat rozhodnutí a otevřené body,
  nepsat deník úprav a neopisovat implementaci.
