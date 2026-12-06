import { readFileSync } from "node:fs";

const LOCALES = ["fr", "en", "de"];
const CATALOGUES = [
  (locale) => `messages/${locale}.json`,
  (locale) => `messages/faq/${locale}.json`,
  (locale) => `messages/legal/${locale}.json`,
];
const errors = [];

function readJson(path) {
  return JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"));
}

function richTextTokens(value) {
  return [...value.matchAll(/\{[^}]+\}|<\/?[a-zA-Z][^>]*>/g)]
    .map(([token]) => token.replace(/<([^\s/>]+)[^>]*>/, "<$1>").replace(/<\/([^>]+)>/, "</$1>"))
    .sort();
}

function compareCatalogue(reference, translation, locale, path = "") {
  if (Array.isArray(reference)) {
    if (!Array.isArray(translation) || reference.length !== translation.length) {
      errors.push(`${locale}: tableau différent à ${path || "<racine>"}`);
      return;
    }
    reference.forEach((value, index) =>
      compareCatalogue(value, translation[index], locale, `${path}[${index}]`),
    );
    return;
  }

  if (reference && typeof reference === "object") {
    if (!translation || typeof translation !== "object" || Array.isArray(translation)) {
      errors.push(`${locale}: objet manquant à ${path || "<racine>"}`);
      return;
    }
    const referenceKeys = Object.keys(reference).sort();
    const translationKeys = Object.keys(translation).sort();
    if (referenceKeys.join("\0") !== translationKeys.join("\0")) {
      errors.push(`${locale}: clés différentes à ${path || "<racine>"}`);
      return;
    }
    referenceKeys.forEach((key) =>
      compareCatalogue(reference[key], translation[key], locale, path ? `${path}.${key}` : key),
    );
    return;
  }

  if (typeof reference !== typeof translation) {
    errors.push(`${locale}: type différent à ${path}`);
  } else if (
    typeof reference === "string" &&
    richTextTokens(reference).join("\0") !== richTextTokens(translation).join("\0")
  ) {
    errors.push(`${locale}: variables ou balises différentes à ${path}`);
  }
}

for (const cataloguePath of CATALOGUES) {
  const reference = readJson(cataloguePath("fr"));
  for (const locale of LOCALES.slice(1)) {
    compareCatalogue(reference, readJson(cataloguePath(locale)), locale);
  }
}

const messages = Object.fromEntries(
  LOCALES.map((locale) => [locale, readJson(`messages/${locale}.json`)]),
);
const expectedCommercialContent = {
  fr: {
    comparisonDescription: "Flex, Flex+, Open Space, Bureau privatif et Bureau privatif+",
    secondPlan: ["Nomade", "Flex+", "90 €"],
    planPrices: ["45 €", "90 €", "150 / 250 €", "450 €", "600 €"],
    flexHours: "lun. à ven. 8h–19h",
    privateOfficeHours: "24h/24, 7j/7",
    meetingPlus: "20 h / mois offertes",
    nomadPlans: "Flex ou Flex+",
  },
  en: {
    comparisonDescription: "Flex, Flex+, Open Space, Private Office and Private Office+",
    secondPlan: ["Nomad", "Flex+", "€90"],
    planPrices: ["€45", "€90", "€150 / €250", "€450", "€600"],
    flexHours: "Mon–Fri, 8 am–7 pm",
    privateOfficeHours: "24/7",
    meetingPlus: "20 hours free / month",
    nomadPlans: "Flex or Flex+",
  },
  de: {
    comparisonDescription: "Flex, Flex+, Open Space, privates Büro und privates Büro+",
    secondPlan: ["Nomade", "Flex+", "90 €"],
    planPrices: ["45 €", "90 €", "150 / 250 €", "450 €", "600 €"],
    flexHours: "Mo.–Fr., 8–19 Uhr",
    privateOfficeHours: "24/7",
    meetingPlus: "20 Std. / Monat inklusive",
    nomadPlans: "Flex oder Flex+",
  },
};

for (const locale of LOCALES) {
  const catalogue = messages[locale];
  const expected = expectedCommercialContent[locale];
  const plan = catalogue.comparisonTable.plans[1];
  const actualPlan = [plan.kicker, plan.name, plan.price];

  if (!catalogue.metadata.comparison.description.includes(expected.comparisonDescription)) {
    errors.push(`${locale}: les formules de la meta description du comparatif divergent`);
  }
  if (actualPlan.join("\0") !== expected.secondPlan.join("\0")) {
    errors.push(`${locale}: la formule Flex+ du comparatif diverge`);
  }
  if (
    catalogue.comparisonTable.plans.map((item) => item.price).join("\0") !==
    expected.planPrices.join("\0")
  ) {
    errors.push(`${locale}: les prix du comparatif divergent`);
  }
  if (
    catalogue.comparisonTable.groups.some((group) =>
      group.rows.some((row) => row.cells.length !== 5),
    )
  ) {
    errors.push(`${locale}: le comparatif ne comporte pas cinq colonnes partout`);
  }
  for (const cellIndex of [0, 1, 2]) {
    if (catalogue.comparisonTable.groups[0].rows[2].cells[cellIndex].label !== expected.flexHours) {
      errors.push(`${locale}: les horaires Flex/Flex+/Open Space du comparatif divergent`);
    }
  }
  for (const cellIndex of [3, 4]) {
    if (
      catalogue.comparisonTable.groups[0].rows[2].cells[cellIndex].label !==
      expected.privateOfficeHours
    ) {
      errors.push(`${locale}: les horaires des bureaux privatifs divergent`);
    }
  }
  if (catalogue.comparisonTable.groups[1].rows[3].cells[4].label !== expected.meetingPlus) {
    errors.push(`${locale}: le quota de salle de réunion du Bureau privatif+ diverge`);
  }
  if (catalogue.comparisonTable.groups[2].rows[4].cells[4].label !== "PRINT50") {
    errors.push(`${locale}: le forfait impression du Bureau privatif+ diverge`);
  }
  if (catalogue.comparisonTable.groups[3].rows[2].cells[4].label !== "IA20") {
    errors.push(`${locale}: le forfait IA du Bureau privatif+ diverge`);
  }
  if (catalogue.pricing.plans.nomad.features[0] !== expected.nomadPlans) {
    errors.push(`${locale}: les noms des formules Nomade divergent`);
  }
}

if (errors.length > 0) {
  console.error(`Échec de synchronisation des traductions :\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

console.log("Traductions FR/EN/DE synchronisées.");
