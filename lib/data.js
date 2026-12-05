export const coreStaples = [
  { name: "Smoky chicken & herbed rice", type: "CHICKEN", detail: "A familiar high-protein staple" },
  { name: "Pepper paneer power bowl", type: "VEGETARIAN", detail: "A hearty plant-forward option" },
  { name: "Lemon pepper fish & rice", type: "FISH", detail: "A bright, herb-led staple" },
];

export const menu = [
  {
    day: 1,
    name: "Smoky chicken & herbed rice",
    special: "Charred pepper chicken",
    ingredients: "Grilled chicken · jeera rice · greens · mint yogurt",
    allergens: "Dairy",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85",
    nutrition: {
      cut: { calories: 510, protein: 43, carbs: 52, fats: 14 },
      recomp: { calories: 650, protein: 51, carbs: 69, fats: 18 },
      bulk: { calories: 810, protein: 57, carbs: 94, fats: 23 },
    },
  },
  {
    day: 2,
    name: "Pepper paneer power bowl",
    special: "Northeast pepper paneer",
    ingredients: "Paneer · black rice · seasonal vegetables · sesame",
    allergens: "Dairy · Sesame",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85",
    nutrition: {
      cut: { calories: 490, protein: 32, carbs: 46, fats: 19 },
      recomp: { calories: 620, protein: 39, carbs: 62, fats: 24 },
      bulk: { calories: 790, protein: 44, carbs: 88, fats: 31 },
    },
  },
  {
    day: 3,
    name: "Ginger-garlic chicken bowl",
    special: "Citrus chilli chicken",
    ingredients: "Chicken · brown rice · cabbage slaw · ginger dressing",
    allergens: "Soy",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
    nutrition: {
      cut: { calories: 520, protein: 45, carbs: 50, fats: 15 },
      recomp: { calories: 660, protein: 53, carbs: 67, fats: 19 },
      bulk: { calories: 830, protein: 59, carbs: 95, fats: 24 },
    },
  },
  {
    day: 4,
    name: "Lemon pepper fish & rice",
    special: "Assamese-style herb fish",
    ingredients: "Seasonal fish · steamed rice · greens · lemon herbs",
    allergens: "Fish",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=85",
    nutrition: {
      cut: { calories: 500, protein: 41, carbs: 49, fats: 13 },
      recomp: { calories: 640, protein: 49, carbs: 67, fats: 17 },
      bulk: { calories: 800, protein: 56, carbs: 92, fats: 22 },
    },
  },
  {
    day: 5,
    name: "Masala egg & chickpea bowl",
    special: "Smoky tomato chickpeas",
    ingredients: "Egg · chickpeas · basmati rice · tomato masala",
    allergens: "Egg",
    image:
      "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=1200&q=85",
    nutrition: {
      cut: { calories: 505, protein: 34, carbs: 58, fats: 14 },
      recomp: { calories: 650, protein: 41, carbs: 76, fats: 18 },
      bulk: { calories: 820, protein: 47, carbs: 105, fats: 23 },
    },
  },
  {
    day: 6,
    name: "Sesame chicken & greens",
    special: "Sticky sesame chicken",
    ingredients: "Chicken · rice · bok choy · toasted sesame",
    allergens: "Soy · Sesame",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=85",
    nutrition: {
      cut: { calories: 515, protein: 44, carbs: 51, fats: 15 },
      recomp: { calories: 660, protein: 52, carbs: 68, fats: 19 },
      bulk: { calories: 825, protein: 59, carbs: 96, fats: 24 },
    },
  },
];

export const goals = {
  cut: { label: "Lean cut", note: "A lighter portion, protein stays high." },
  recomp: { label: "Recomp", note: "A balanced plate for steady training." },
  bulk: { label: "High-protein bulk", note: "A bigger portion for bigger days." },
};

export const zones = [
  { area: "Uzanbazar", pin: "781001", window: "8:00–10:00 AM", status: "Active" },
  { area: "Pan Bazar", pin: "781001", window: "8:00–10:00 AM", status: "Active" },
  { area: "Fancy Bazar", pin: "781001", window: "8:00–10:00 AM", status: "Active" },
  { area: "Zoo Road", pin: "781024", window: "11:30 AM–1:30 PM", status: "Active" },
  { area: "GS Road", pin: "781005", window: "11:30 AM–1:30 PM", status: "Active" },
  { area: "Christian Basti", pin: "781005", window: "11:30 AM–1:30 PM", status: "Active" },
  { area: "Six Mile", pin: "781022", window: "11:30 AM–1:30 PM", status: "Active" },
  { area: "Beltola", pin: "781028", window: "12:00–2:00 PM", status: "Active" },
  { area: "Jalukbari", pin: "781014", window: "Confirm your address", status: "Check with us" },
  { area: "RGU corridor", pin: "781013", window: "Confirm your address", status: "Check with us" },
];

export const faqs = [
  {
    question: "What does the 3+1 menu mean?",
    answer:
      "Three reliable, macro-led staples anchor the menu. A fourth, chef-led special rotates through your six delivery days, so the routine stays interesting without making planning complicated.",
  },
  {
    question: "Are the nutrition numbers exact?",
    answer:
      "Numbers shown here are illustrative estimates for sample recipes and portions. Final nutrition will depend on the confirmed recipe and kitchen measurements. We’ll publish verified values before taking live orders.",
  },
  {
    question: "Can I pause or swap a meal?",
    answer:
      "The dashboard preview lets you try pausing a day or swapping a dish. Final cutoff times and account controls will be confirmed when the live subscription service is set up.",
  },
  {
    question: "Can you accommodate allergies?",
    answer:
      "Allergen tags are shown on sample dishes. Please contact us about allergies before ordering; a partner kitchen may handle common allergens, so we can’t promise an allergen-free environment.",
  },
  {
    question: "How do weekly, bi-weekly and monthly plans work?",
    answer:
      "Choose five or six delivery days each week, then select a plan length. The estimator previews an upfront total at a lower sample per-meal rate for longer cycles. Live pricing and payment terms are not yet enabled.",
  },
];

export const planRates = { 1: 279, 2: 259, 4: 239 };
