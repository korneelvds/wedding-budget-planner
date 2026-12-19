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
    note: "Priced in euros, with European wedding costs. Available in Dutch now; English versions are coming soon.",
    items: [
      { name: "Het €15K Trouwplan", desc: "Dutch version, for smaller weddings.", points: ["€15.000 already split over every cost", "All tabs + filled-in demo", "Google Sheets & Excel"], buy: "", etsy: ETSY, price: "" },
      { name: "Het €20K Trouwplan", desc: "Dutch version, for a mid-size wedding.", points: ["€20.000 already split over every cost", "All tabs + filled-in demo", "Google Sheets & Excel"], buy: "", etsy: ETSY, price: "", popular: true },
      { name: "Het €25K Trouwplan", desc: "Dutch version, for larger weddings.", points: ["€25.000 already split over every cost", "All tabs + filled-in demo", "Google Sheets & Excel"], buy: "", etsy: ETSY, price: "" },
      { name: "The €20K Wedding Plan (English)", desc: "English version in euros for weddings anywhere in Europe.", points: ["Coming soon"], buy: "", etsy: "", price: "" }
    ]
  }
};
