// Edit this file to change what is sold on the site.
// buy:   your Payhip product link (like https://payhip.com/b/AbC12). When set, the button becomes "Buy now", Etsy becomes the backup link and the site text switches to "Payhip or Etsy".
// etsy:  link to the Etsy listing.
// price: text shown on the button, for example "$14.99". Leave empty to hide.
// Leave both buy and etsy empty to show "Coming soon".
var L = function (id) { return "https://www.etsy.com/listing/" + id; };
var US_POINTS = function (amt) { return [amt + " already split over every cost", "All 24 tabs + filled-in demo", "Google Sheets & Excel"]; };
// Payhip links for the European plans, by language and budget.
var BUY = {
  en_10: "https://payhip.com/b/21iu5",
  en_15: "https://payhip.com/b/w5OAe",
  en_20: "https://payhip.com/b/2tE3e",
  nl_10: "https://payhip.com/b/4mWUP",
  nl_15: "https://payhip.com/b/uT1HX",
  nl_20: "https://payhip.com/b/JTvLO",
  de_10: "https://payhip.com/b/J8jzu",
  de_15: "https://payhip.com/b/P0zIN",
  de_20: "https://payhip.com/b/VuhH1",
  fr_10: "https://payhip.com/b/hfFlB",
  fr_15: "https://payhip.com/b/zGHAl",
  fr_20: "https://payhip.com/b/fcD65",
  es_10: "https://payhip.com/b/TSJ4K",
  es_15: "https://payhip.com/b/E8XIr",
  es_20: "https://payhip.com/b/SDF2W"
};
var EU = function (lang, k, amt, id, price, desc, points) {
  return { lang: lang, name: desc.name, desc: desc.text, points: [amt + " " + points[0], points[1], points[2]], buy: BUY[lang + "_" + k] || "", etsy: L(id), price: price, popular: k === 15 };
};
var EN = { p: ["already split over every cost", "Day & evening guest list, seating, checklist", "Google Sheets & Excel"] };
var NL = { p: ["al verdeeld over elke kost", "Dag- en avondgasten, tafelschikking, checklist", "Google Sheets & Excel"] };
var DE = { p: ["schon auf jede Ausgabe verteilt", "Tages- und Abendgäste, Sitzplan, Checkliste", "Google Sheets & Excel"] };
var FR = { p: ["déjà réparti sur chaque dépense", "Invités vin d'honneur et dîner, plan de table", "Google Sheets & Excel"] };
var ES = { p: ["ya repartido en cada gasto", "Invitados banquete y fiesta, mesas, checklist", "Google Sheets y Excel"] };
window.PLANNERS = {
  us: {
    note: "Priced for US weddings, with typical US wedding costs.",
    items: [
      { name: "The $15K Wedding Plan", desc: "For smaller weddings and courthouse-plus-party celebrations.", points: US_POINTS("$15,000").slice(0, 2).concat(["Excel files (also open in Google Sheets)"]), buy: "https://payhip.com/b/yPLhp", etsy: L(4636469615), price: "€12.87" },
      { name: "The $20K Wedding Plan", desc: "For a mid-size wedding with a full reception.", points: US_POINTS("$20,000"), buy: "https://payhip.com/b/JtqYr", etsy: L(4642037883), price: "€14.87", popular: true },
      { name: "The $25K Wedding Plan", desc: "For larger guest lists and more vendors.", points: US_POINTS("$25,000"), buy: "https://payhip.com/b/3x85I", etsy: L(4642041841), price: "€16.87" }
    ]
  },
  eu: {
    note: "Made for European weddings: euros, day and evening guests and European prices. Pick your language.",
    langs: { en: "English", nl: "Nederlands", de: "Deutsch", fr: "Français", es: "Español" },
    items: [
      EU("en", 10, "€10,000", 4644822377, "€10.87", { name: "The €10K Wedding Plan", text: "For an intimate wedding or a small celebration." }, EN.p),
      EU("en", 15, "€15,000", 4644823717, "€12.87", { name: "The €15K Wedding Plan", text: "For a mid-size wedding with dinner and party." }, EN.p),
      EU("en", 20, "€20,000", 4644815734, "€14.87", { name: "The €20K Wedding Plan", text: "For larger weddings with more guests and vendors." }, EN.p),
      EU("nl", 10, "€10.000", 4644810870, "€10,87", { name: "Het €10K Trouwplan", text: "Voor een kleine, intieme bruiloft." }, NL.p),
      EU("nl", 15, "€15.000", 4644818237, "€12,87", { name: "Het €15K Trouwplan", text: "Voor een middelgrote bruiloft met diner en feest." }, NL.p),
      EU("nl", 20, "€20.000", 4644820859, "€14,87", { name: "Het €20K Trouwplan", text: "Voor een grotere bruiloft met meer gasten." }, NL.p),
      EU("de", 10, "10.000 €", 4644816598, "10,87 €", { name: "Der 10K € Hochzeitsplan", text: "Für eine kleine, intime Hochzeit." }, DE.p),
      EU("de", 15, "15.000 €", 4644826551, "12,87 €", { name: "Der 15K € Hochzeitsplan", text: "Für eine mittelgroße Hochzeit mit Essen und Feier." }, DE.p),
      EU("de", 20, "20.000 €", 4644827375, "14,87 €", { name: "Der 20K € Hochzeitsplan", text: "Für eine größere Hochzeit mit mehr Gästen." }, DE.p),
      EU("fr", 10, "10 000 €", 4644820168, "10,87 €", { name: "Le plan mariage 10K €", text: "Pour un mariage intime." }, FR.p),
      EU("fr", 15, "15 000 €", 4644820998, "12,87 €", { name: "Le plan mariage 15K €", text: "Pour un mariage moyen avec dîner et soirée." }, FR.p),
      EU("fr", 20, "20 000 €", 4644830485, "14,87 €", { name: "Le plan mariage 20K €", text: "Pour un grand mariage avec plus d'invités." }, FR.p),
      EU("es", 10, "10.000 €", 4644831993, "10,87 €", { name: "Plan de boda 10K €", text: "Para una boda íntima." }, ES.p),
      EU("es", 15, "15.000 €", 4644832825, "12,87 €", { name: "Plan de boda 15K €", text: "Para una boda mediana con banquete y fiesta." }, ES.p),
      EU("es", 20, "20.000 €", 4644825346, "14,87 €", { name: "Plan de boda 20K €", text: "Para una boda grande con más invitados." }, ES.p)
    ]
  }
};

// Free checklist sign-up (MailerLite).
// action: the form URL from MailerLite, like
//   https://assets.mailerlite.com/jsonp/ACCOUNT_ID/forms/FORM_ID/subscribe
// Leave empty to hide the sign-up block.
window.SIGNUP = { action: "" };
