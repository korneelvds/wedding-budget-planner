// Edit this file to change what is sold on the site.
// buy:  your Gumroad (or other checkout) link. When set, the button becomes "Buy now".
// etsy: link to the Etsy listing (shown as backup, or as the main button when buy is empty).
// price: text shown on the button, for example "$14.99". Leave empty to hide.
// Leave both buy and etsy empty to show "Coming soon".
var ETSY = "https://www.etsy.com/shop/GridWiseDesigns";
window.PLANNERS = {
  us: {
    note: "Priced in US dollars, with typical US wedding costs.",
    items: [
      { name: "The $15K Wedding Plan", desc: "For smaller weddings and courthouse-plus-party celebrations.", points: ["$15,000 already split over every cost", "All 24 tabs + filled-in demo", "Google Sheets & Excel"], buy: "", etsy: ETSY, price: "" },
      { name: "The $20K Wedding Plan", desc: "For a mid-size wedding with a full reception.", points: ["$20,000 already split over every cost", "All 24 tabs + filled-in demo", "Google Sheets & Excel"], buy: "", etsy: ETSY, price: "", popular: true },
      { name: "The $25K Wedding Plan", desc: "For larger guest lists and more vendors.", points: ["$25,000 already split over every cost", "All 24 tabs + filled-in demo", "Google Sheets & Excel"], buy: "", etsy: ETSY, price: "" }
    ]
  },
  eu: {
    note: "Made for European weddings: euros, day and evening guests, and European prices. Comes in English, Dutch, German, French and Spanish. Launching soon. The Dutch Trouwplan is already available on Etsy.",
    items: [
      { name: "The €10K Wedding Plan", desc: "For an intimate wedding or a small celebration.", points: ["€10,000 already split over every cost", "9 tabs incl. day & evening guest list", "English, Dutch, German, French or Spanish", "Google Sheets & Excel"], buy: "", etsy: "", price: "" },
      { name: "The €15K Wedding Plan", desc: "For a mid-size wedding with dinner and party.", points: ["€15,000 already split over every cost", "9 tabs incl. day & evening guest list", "English, Dutch, German, French or Spanish", "Google Sheets & Excel"], buy: "", etsy: "", price: "", popular: true },
      { name: "The €20K Wedding Plan", desc: "For larger weddings with more guests and vendors.", points: ["€20,000 already split over every cost", "9 tabs incl. day & evening guest list", "English, Dutch, German, French or Spanish", "Google Sheets & Excel"], buy: "", etsy: "", price: "" }
    ]
  }
};
