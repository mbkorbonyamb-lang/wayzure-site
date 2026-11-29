// Page WayKit : kit de démarrage d'entreprise édité par Wayzure et vendu en ligne (Gumroad).
// Données fournies par Moussa le 2026-11-29, à ne pas modifier sans son accord : prix, liens, périmètre v1.0.
// Le lien de l'édition FR n'existe pas encore : laisser `url: null` (bouton désactivé) jusqu'à ce que Moussa le donne.
// Les noms des 9 onglets et des 6 modèles n'ont pas été fournis : les ajouter dans SHEETS / TEMPLATES quand ils le seront.
import { Check, Page, PageHero, SectionTitle } from "@/components/chrome";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { type Locale } from "@/lib/i18n";
import { PAGE_SEO } from "@/lib/page-seo";
import { meta } from "@/lib/seo";

export const WAYKIT = {
  support: "support@wayzure.com",
  price: "19 €",
  editions: [
    { id: "fr", flag: "FR", url: null as string | null, zip: "WayKit_Business_Starter_Kit_FR.zip" },
    { id: "en", flag: "EN", url: "https://waykitbywayzure.gumroad.com/l/owowqx" as string | null, zip: "WayKit_Business_Starter_Kit_EN.zip" },
  ],
};
// Noms exacts à fournir par Moussa (laisser vide tant qu'ils ne sont pas confirmés).
const SHEETS: string[] = [];
const TEMPLATES: string[] = [];

const TX = {
  fr: {
    eyebrow: "WayKit · Business Starter Kit v1.0",
    h1: "Les documents de base de votre entreprise, prêts à remplir.",
    intro: "WayKit est un kit de démarrage conçu par Wayzure pour les créateurs d'entreprise, les indépendants et les petites entreprises : un classeur Excel pour organiser vos chiffres, votre planification et votre suivi au quotidien, et des modèles Word pour vos documents courants. Vous le téléchargez, vous l'adaptez, vous l'utilisez.",
    rule: "1 achat = 1 édition",
    ruleText: "Chaque édition s'achète séparément. La version 1.0 ne comprend pas de pack bilingue français et anglais, ni de tarif ajusté selon le pays.",
    buyEyebrow: "Choisir son édition",
    buyTitle: "Deux éditions, une seule langue chacune.",
    editions: {
      fr: { name: "Édition FR", lang: "Fichiers en français" },
      en: { name: "EN Edition", lang: "Fichiers en anglais" },
    } as Record<string, { name: string; lang: string }>,
    perEdition: "par édition, en euros",
    archive: "Archive",
    buy: "Acheter l'édition",
    soon: "Lien d'achat bientôt disponible",
    secure: "Paiement et téléchargement sur Gumroad.",
    contentEyebrow: "Contenu v1.0 & conditions d'utilisation",
    contentTitle: "Ce que contient WayKit v1.0.",
    xlsx: "1 classeur Excel (.xlsx)", xlsxD: "9 onglets pour organiser vos chiffres clés, votre planification et votre suivi au quotidien.",
    docx: "6 modèles Word modifiables (.docx)", docxD: "Des modèles pour vos documents d'entreprise courants, à personnaliser.",
    terms: [
      "Aucun fichier PDF natif n'est inclus dans la version 1.0.",
      "Usage interne uniquement : les fichiers servent à votre propre entreprise.",
      "Extrayez l'archive .zip complète avant d'ouvrir les fichiers.",
    ],
    support: "Une question sur votre achat ou les fichiers ?",
  },
  en: {
    eyebrow: "WayKit · Business Starter Kit v1.0",
    h1: "Your company's core documents, ready to fill in.",
    intro: "WayKit is a starter kit designed by Wayzure for founders, freelancers and small businesses: an Excel workbook to organise your numbers, planning and day-to-day tracking, and Word templates for your everyday documents. Download it, adapt it, use it.",
    rule: "1 purchase = 1 edition",
    ruleText: "Each edition is sold separately. Version 1.0 has no bilingual French and English bundle and no country-based pricing.",
    buyEyebrow: "Choose your edition",
    buyTitle: "Two editions, one language each.",
    editions: {
      fr: { name: "Édition FR", lang: "Files in French" },
      en: { name: "EN Edition", lang: "Files in English" },
    } as Record<string, { name: string; lang: string }>,
    perEdition: "per edition, in euros",
    archive: "Archive",
    buy: "Buy the edition",
    soon: "Purchase link coming soon",
    secure: "Payment and download on Gumroad.",
    contentEyebrow: "v1.0 contents & terms of use",
    contentTitle: "What WayKit v1.0 includes.",
    xlsx: "1 Excel workbook (.xlsx)", xlsxD: "9 tabs to organise your key numbers, planning and day-to-day tracking.",
    docx: "6 editable Word templates (.docx)", docxD: "Templates for your everyday business documents, ready to customise.",
    terms: [
      "No native PDF files are included in version 1.0.",
      "Internal use only: the files are for your own business.",
      "Extract the full .zip archive before opening the files.",
    ],
    support: "A question about your purchase or the files?",
  },
};

export const waykitMeta = (locale: Locale) => meta("/waykit", PAGE_SEO[locale].waykit.title, PAGE_SEO[locale].waykit.desc, locale);

function FileTile({ ext, color, label }: { ext: string; color: string; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-bg p-4 shadow-sm">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl text-xs font-bold uppercase text-white" style={{ background: color }}>{ext}</span>
      <span className="text-sm font-medium leading-snug">{label}</span>
    </div>
  );
}

export function WayKit({ locale = "fr" }: { locale?: Locale }) {
  const T = TX[locale];
  return (
    <Page locale={locale} path="/waykit">
      <JsonLd data={breadcrumb([["WayKit", "/waykit"]], locale)} />
      <PageHero eyebrow={T.eyebrow} title={T.h1} aside={
        <div className="relative rounded-[2rem] border border-line bg-bg/80 p-6 shadow-xl shadow-black/5 backdrop-blur sm:p-8">
          <p className="font-display text-2xl font-semibold">WayKit <span className="text-accent">v1.0</span></p>
          <p className="mt-1 text-sm text-muted">Business Starter Kit · Wayzure</p>
          <div className="mt-6 grid gap-3">
            <FileTile ext="xlsx" color="#1D6F42" label={T.xlsx} />
            <FileTile ext="docx" color="#185ABD" label={T.docx} />
          </div>
          <p className="mt-6 inline-flex rounded-full bg-sky px-3.5 py-1.5 text-sm font-medium text-accent">{T.rule} · {WAYKIT.price}</p>
        </div>
      }>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-2">{T.intro}</p>
        <div className="mt-8 max-w-2xl rounded-2xl border border-accent/30 bg-bg/70 p-5">
          <p className="font-display text-lg font-semibold text-accent">{T.rule}</p>
          <p className="mt-1 text-sm leading-relaxed text-fg-2">{T.ruleText}</p>
        </div>
      </PageHero>

      <section id="editions" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle eyebrow={T.buyEyebrow} title={T.buyTitle} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {WAYKIT.editions.map(e => {
            const E = T.editions[e.id];
            return (
              <article key={e.id} data-reveal className="flex flex-col rounded-3xl border border-line bg-bg p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{E.name}</h3>
                    <p className="mt-1 text-sm text-muted">{E.lang}</p>
                  </div>
                  <span className="rounded-lg border border-line px-2.5 py-1 text-xs font-semibold tracking-wider text-fg-2">{e.flag}</span>
                </div>
                <p className="mt-6 font-display text-4xl font-semibold">{WAYKIT.price}</p>
                <p className="text-sm text-muted">{T.perEdition}</p>
                <p className="mt-5 text-sm text-fg-2">{T.archive} : <code className="break-all rounded bg-surface px-1.5 py-0.5 text-xs">{e.zip}</code></p>
                <div className="mt-auto pt-7">
                  {e.url
                    ? <a href={e.url} target="_blank" rel="noopener" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-btn px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#055e8f]">{T.buy} {E.name} · {WAYKIT.price}</a>
                    : <span aria-disabled="true" className="inline-flex w-full cursor-not-allowed items-center justify-center rounded-full border border-dashed border-line px-6 py-3.5 text-sm font-medium text-muted">{T.soon}</span>}
                  <p className="mt-3 text-center text-xs text-muted">{T.secure}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="contenu" className="scroll-mt-24 border-y border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionTitle eyebrow={T.contentEyebrow} title={T.contentTitle} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[{ t: T.xlsx, d: T.xlsxD, list: SHEETS, ext: "xlsx", color: "#1D6F42" }, { t: T.docx, d: T.docxD, list: TEMPLATES, ext: "docx", color: "#185ABD" }].map(b => (
              <div key={b.ext} data-reveal className="rounded-3xl border border-line bg-bg p-7">
                <span className="grid size-11 place-items-center rounded-xl text-[0.65rem] font-bold uppercase text-white" style={{ background: b.color }}>{b.ext}</span>
                <h3 className="mt-5 font-display text-xl font-semibold">{b.t}</h3>
                <p className="mt-2 leading-relaxed text-fg-2">{b.d}</p>
                {b.list.length > 0 && <ol className="mt-4 list-decimal space-y-1 pl-5 text-sm text-fg-2">{b.list.map(x => <li key={x}>{x}</li>)}</ol>}
              </div>
            ))}
          </div>
          <ul data-reveal className="mt-8 grid gap-3 rounded-3xl border border-line bg-bg p-7 md:grid-cols-3">
            {T.terms.map(t => <li key={t} className="flex gap-2.5 text-sm leading-relaxed text-fg-2"><Check />{t}</li>)}
          </ul>
          <p className="mt-8 text-fg-2">{T.support} <a href={`mailto:${WAYKIT.support}`} className="font-medium text-accent hover:underline">{WAYKIT.support}</a></p>
        </div>
      </section>
    </Page>
  );
}
