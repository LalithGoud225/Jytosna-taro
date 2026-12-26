/* ───────────────────────────────────────────────────────────────
   JYOTHSNA'S DETAILS: this is the only file you need to edit.
   Leave a value as "" if you don't have it yet. The site then
   hides that part, so nothing looks broken.
   ─────────────────────────────────────────────────────────────── */
const READER = {
  // WhatsApp number that receives bookings. Country code + number, digits only. Example: "919876543210"
  whatsapp: "",
  // Number to call, as you want it shown. Example: "+91 98765 43210"
  phone: "",
  // Example: "hello@example.com"
  email: "",
  // Instagram name without the @
  instagram: "",
  // Example: "Hyderabad, India"
  city: "",
  // Example: "Mon to Sat, 10 am to 7 pm"
  hours: "",
  // A few sentences in Jyothsna's own words. The "About Jyothsna" part appears once this is filled in.
  about: "",
  // A photo for the About part. Put the picture in the img folder. Example: "img/jyothsna.jpg"
  photo: "",
  // Readings on offer. time and price may stay "": the site then says "Ask".  Example: time: "30 minutes", price: "₹500"
  services: [
    { name: "One question", what: "One clear question, answered with three cards.", spread: "three", time: "", price: "" },
    { name: "Two paths", what: "For a decision between two options. Both are laid out side by side.", spread: "choice", time: "", price: "" },
    { name: "Relationship reading", what: "You, the other person, what connects you and what gets in the way.", spread: "bond", time: "", price: "" },
    { name: "Full reading", what: "The ten-card Celtic Cross, for a bigger question or a new stage of life.", spread: "celtic", time: "", price: "" }
  ],
  // Ways to have the reading, offered in the booking form
  ways: ["WhatsApp chat", "Phone call", "Video call", "In person"]
};
