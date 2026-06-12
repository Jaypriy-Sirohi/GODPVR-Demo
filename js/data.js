/* ============================================================
   GODPVR — Site Data & Settings
   ⚠️ IMPORTANT: Enter your WhatsApp number in CONFIG.whatsapp
   below (with country code, without +). Example: "919876543210"
   ============================================================ */

const CONFIG = {
  brand: "GODPVR",
  tagline: "Nutrition & Wellness Co.",
  company: "ARIHANTA VIYAANA GVRP ENTERPRISES",
  whatsapp: "919999999999", // ⚠️ <-- ENTER YOUR WHATSAPP NUMBER HERE
  email: "info@godpvr.com",
  address: "Meerut, Uttar Pradesh, 250002",
  social: {
    facebook: "https://www.facebook.com/share/1D7JktDmic/",
    instagram: "https://www.instagram.com/godpvr",
    youtube: "https://www.youtube.com/@goddpvr"
  },
  freeShipMin: 999
};

/* Category definitions */
const CATEGORIES = [
  { id: "juices",   name: "Juices",     icon: "🧃", desc: "100% natural premium extract juices" },
  { id: "capsules", name: "Capsules",   icon: "💊", desc: "Science-backed herbal capsules" },
  { id: "wellness", name: "Wellness",   icon: "🌿", desc: "Ayurvedic energy & vitality" },
  { id: "grocery",  name: "Grocery",    icon: "🥜", desc: "Premium dry fruits & more" },
  { id: "food",     name: "Vegan Food", icon: "🥗", desc: "Fresh vegan paneer range" },
  { id: "cloths",   name: "Cloths",     icon: "👕", desc: "Comfort-first apparel" }
];

/* Coming-soon categories (original site: under development) */
const COMING_SOON = [
  { name: "Electronic", icon: "📺" },
  { name: "Jewellery",  icon: "💎" },
  { name: "Mobiles",    icon: "📲" },
  { name: "Home Care",  icon: "🏠" },
  { name: "Personal Care", icon: "🧴" },
  { name: "Baby Care",  icon: "🍼" }
];

/* ============================================================
   PRODUCTS  (price = selling price ₹, mrp = strike price ₹)
   est:true => price was not listed on the original site;
               it is a realistic placeholder — edit it here.
   ============================================================ */
const PRODUCTS = [
  /* ---------------- JUICES ---------------- */
  {
    id: "mangosteen-juice", cat: "juices", name: "Mangosteen Juice",
    sub: "Premium Extract • 100% Natural",
    price: 1400, mrp: 1998, rating: 4.5, badge: "Bestseller",
    size: "500 ml", shelf: "18 months", stock: true,
    art: { c1: "#7b2d62", c2: "#c2459b", glyph: "🥭", shape: "bottle" },
    desc: "Mangosteen extract juice is renowned for its antioxidant properties and support for overall wellness. Premium quality, 100% natural.",
    howto: "Consume 20–30 ml (1–2 ounces) daily. For optimal results, drink in the morning on an empty stomach or before meals. You can dilute it with water or mix with another juice. Consistency is key — make it part of your daily routine.",
    benefits: [
      "Rich in powerful antioxidants that protect cells from damage",
      "Supports immunity and overall wellness",
      "Best absorbed on an empty stomach in the morning",
      "Pairs well with a balanced diet rich in fruits & whole grains",
      "Supports healthy skin and vitality",
      "High-quality pure extract — no excessive added sugars"
    ]
  },
  {
    id: "multiberry-juice", cat: "juices", name: "Multiberry Juice",
    sub: "Premium 18+ Berry Blend • 100% Natural",
    price: 1400, mrp: 1998, rating: 4.3, badge: "Popular",
    size: "500 ml", shelf: "18 months", stock: true,
    art: { c1: "#4527a0", c2: "#7e57c2", glyph: "🫐", shape: "bottle" },
    desc: "A vibrant blend of 18+ berries — strawberries, blueberries, raspberries, blackberries and more. Rich in antioxidants, delicious and beneficial for health.",
    howto: "30 ml twice a day after meals. Mix with 100 ml water or as you like. Use 6 months continuously for good results.",
    benefits: [
      "Packed with antioxidants from blueberries, raspberries & strawberries",
      "Boosts immune system with natural vitamin C",
      "Supports heart health — flavonoids help blood pressure & cholesterol",
      "Aids digestion and a healthy gut microbiome",
      "Enhances skin health and youthful complexion",
      "Supports cognitive function and memory",
      "Helps regulate blood sugar levels",
      "Promotes weight management — high fibre, low calorie"
    ]
  },
  {
    id: "aloe-vera-juice", cat: "juices", name: "Aloe Vera Juice",
    sub: "Premium Quality • 100% Natural",
    price: 423, mrp: 599, rating: 4.8, badge: "Top Rated",
    size: "500 ml", shelf: "18 months", stock: true,
    art: { c1: "#1b5e20", c2: "#66bb6a", glyph: "🌵", shape: "bottle" },
    desc: "Pure and organic aloe vera juice to aid digestion and boost skin health. Start with a small amount and increase gradually.",
    howto: "Drink 30 ml (1–2 ounces) daily to aid digestion and boost skin health. Ensure the juice is pure and organic. Start with a small amount to check tolerance, then increase as needed.",
    benefits: [
      "Aids digestion and alleviates constipation",
      "Helps maintain hydration and fluid balance",
      "Promotes healthy, glowing skin — may reduce acne",
      "Anti-inflammatory: soothes irritated tissues",
      "Boosts the immune system with antioxidants",
      "Assists natural detoxification",
      "Provides vitamins A, C and E",
      "May help regulate blood sugar and cholesterol"
    ]
  },
  {
    id: "triphala-juice", cat: "juices", name: "Triphala Juice",
    sub: "Classic Ayurvedic Blend • 100% Natural",
    price: 210, mrp: 300, rating: 4.2, badge: "Value Pick",
    size: "500 ml", shelf: "18 months", stock: true,
    art: { c1: "#795548", c2: "#bcaaa4", glyph: "🍂", shape: "bottle" },
    desc: "Derived from the traditional Ayurvedic blend of three fruits — Amalaki, Bibhitaki and Haritaki. A complete daily digestive & detox tonic.",
    howto: "Start with 1–2 tablespoons daily, preferably on an empty stomach. Dilute in a glass of warm water for better absorption. Use regularly for a few weeks for best results.",
    benefits: [
      "Promotes regular bowel movements & digestive health",
      "Supports the body's natural detoxification",
      "Enhances immunity against infections",
      "Antioxidant-rich: fights free radicals",
      "Supports liver function and eye health",
      "Improves mental clarity and energy levels",
      "Promotes clearer skin",
      "Anti-aging through cellular rejuvenation"
    ]
  },
  {
    id: "noni-juice", cat: "juices", name: "Noni Juice",
    sub: "With Ashwagandha Herb • 100% Natural",
    price: 1143, mrp: 1629, rating: 4.5, badge: "Bestseller",
    size: "500 ml", shelf: "18 months", stock: true,
    art: { c1: "#33691e", c2: "#9e9d24", glyph: "🍈", shape: "bottle" },
    desc: "Premium Noni juice enriched with Ashwagandha herb — a powerful combination for immunity, stress relief and energy.",
    howto: "Start with 20–30 ml daily, diluted in a glass of water or juice. Consume on an empty stomach, preferably in the morning. Consistency is crucial for best results.",
    benefits: [
      "Enhanced immunity — helps combat infections",
      "Ashwagandha reduces stress & anxiety",
      "Increases vitality and reduces fatigue",
      "Anti-inflammatory for chronic inflammation",
      "Improves digestion and relieves constipation",
      "Enhances cognitive function and memory",
      "Supports clearer, healthier skin",
      "Promotes better sleep quality",
      "Supports heart health — cholesterol & BP",
      "Anti-aging rejuvenating properties"
    ]
  },

  /* ---------------- CAPSULES ---------------- */
  {
    id: "flaxseed-capsules", cat: "capsules", name: "Flaxseed Capsules",
    sub: "100% Natural • 60 Capsules",
    price: 909, mrp: 1299, rating: 4.5, badge: "Popular",
    size: "60 capsules", shelf: "24 months", stock: true,
    art: { c1: "#8d6e63", c2: "#d7ccc8", glyph: "🌾", shape: "jar" },
    desc: "Flaxseed oil capsules rich in omega-3 fatty acids for heart, skin, hair and joint health.",
    howto: "Take 1–2 capsules daily with a meal to enhance absorption. Consistency is key — make them part of your daily routine.",
    benefits: [
      "Supports heart health — improves cholesterol levels",
      "Promotes skin hydration and elasticity",
      "Aids digestive health and regularity",
      "Reduces inflammation — helpful in arthritis",
      "Supports brain health and mental clarity",
      "Helps manage blood sugar levels",
      "Improves hair strength and shine",
      "Supports hormonal balance and joint health"
    ]
  },
  {
    id: "omega-369-capsules", cat: "capsules", name: "Omega 3-6-9 Capsules",
    sub: "EPA + DHA • Premium Omega Source",
    price: 954, mrp: 1359, rating: 4.5, badge: "Popular",
    size: "60 capsules", shelf: "24 months", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUAxWwFdM0nNVN77nSarL4-NoCbrSYlkLAFv3rwNEs_gzLVWcEIfx_m1KA7Zx7aHH30TeBjlfqsVUyPJI2GJ2ALACYbzZQGt3Es4JTy_PGmfdAlqimUcS1WWVeJIh_PPVkln6pLa3K0POy8Vl-6sFPWCfZRizaMzASw6QhlOzERwmaBJOQx4iy9HcJpmONJuynJLjvK4HX7P8f3p6xIS9h4rM5E1NRkEz2q0t1VtaEU=w1280",
    art: { c1: "#e65100", c2: "#ffb74d", glyph: "🐟", shape: "jar" },
    desc: "Premium Omega 3-6-9 with EPA & DHA — complete essential fatty acid support for heart, brain, joints and skin.",
    howto: "Take 1–2 capsules daily with meals to enhance absorption. Choose a consistent time each day. Pair with a balanced diet and stay hydrated.",
    benefits: [
      "Supports heart health — reduces triglycerides & BP",
      "Anti-inflammatory relief for arthritis",
      "DHA improves brain function & memory",
      "Helps reduce symptoms of low mood & anxiety",
      "Maintains skin hydration & elasticity",
      "Enhances joint flexibility",
      "Supports eye health",
      "Regulates cholesterol — raises HDL, lowers LDL",
      "Nourishes hair follicles & reduces hair loss",
      "Improves calcium absorption for stronger bones"
    ]
  },
  {
    id: "swarn-vedam", cat: "capsules", name: "Swarn Vedam Capsules",
    sub: "Premium Quality • Contains Basam • 100% Natural",
    price: 1400, mrp: 1999, rating: 4.4, badge: "New Launch",
    size: "60 capsules", shelf: "36 months", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUDi-OB4qPe_7DdJKUoIj7p7MfEIM3oYEWcIep9Qsbu-uoYVoe19eqIyiJTYDfz4syOoyVuwmIdppYR3LdW5s4OuiGTPsGvMq0QUj_q2F0Xed9Wzg3RCTAO9ZllfFbZTs5TE0pJK8gpbR-c-LFi7OWIo8I0JFD0dXbHHQSKwqv9VFZC5RXO8ZbYvfmsb9PIfPddY_TrdrLJV83WGhNKCHaDryUzyPJ17g-a8pt7JLjk=w1280",
    art: { c1: "#b8860b", c2: "#ffd700", glyph: "✨", shape: "jar" },
    desc: "GODPVR Swarn Vedam — premium gold-class Ayurvedic capsules containing Basam, crafted for overall strength and vitality.",
    howto: "Take 1–2 capsules twice a day after meals with warm water. For best results, use regularly.",
    benefits: [
      "Premium Ayurvedic formulation with Basam",
      "Supports overall strength and vitality",
      "100% natural ingredients",
      "Long 36-month shelf life",
      "Use regularly for best results"
    ]
  },
  {
    id: "carti-repair", cat: "capsules", name: "Carti-Repair Capsules",
    sub: "Joint & Cartilage Support • New Launch",
    price: 1099, mrp: 1570, rating: 4.3, badge: "New Launch", est: true,
    size: "60 capsules", shelf: "24 months", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUDUyQKGw4ZLDDoy1tSD25Bkp192lQ2lmeg5S2O7ctNB6DXghHWhRP0VKZe8Ei-SkOrxUBeb5Ua8qYH4IDKP7kXEe4a6DT_TPPhWyOv3Bk3IrD3x8ws5WqKjFoigZoGrzL8KXxhnjXcBhMdUnh_C0iIKklCrZn9e8m2WARVcryZZnx-TprJxL4ozw_Dh-5Mh-Rr--VSK2hBAAXNtagBobp4EGfT27wGalimwRHLYFQY=w1280",
    art: { c1: "#01579b", c2: "#4fc3f7", glyph: "🦴", shape: "jar" },
    desc: "New-launch herbal capsules designed to support cartilage repair, joint mobility and bone-joint comfort.",
    howto: "Take 1–2 capsules twice a day after meals with warm water, or as directed by your health consultant.",
    benefits: [
      "Supports cartilage repair and regeneration",
      "Promotes joint mobility and flexibility",
      "Herbal support for knee & joint comfort",
      "Part of the new GODPVR Ayurvedic range"
    ]
  },
  {
    id: "uric-eaze", cat: "capsules", name: "Uric-Eaze Capsules",
    sub: "Uric Acid Balance • New Launch",
    price: 999, mrp: 1427, rating: 4.3, badge: "New Launch", est: true,
    size: "60 capsules", shelf: "24 months", stock: true,
    art: { c1: "#004d40", c2: "#4db6ac", glyph: "🧬", shape: "jar" },
    desc: "New-launch herbal capsules formulated to support healthy uric acid levels and ease related joint discomfort.",
    howto: "Take 1–2 capsules twice a day after meals with warm water, or as directed by your health consultant.",
    benefits: [
      "Supports healthy uric acid balance",
      "Helps ease gout-related joint discomfort",
      "Herbal, natural formulation",
      "Part of the new GODPVR Ayurvedic range"
    ]
  },
  {
    id: "vedna-nashak", cat: "capsules", name: "Vedna-Nashak Capsules",
    sub: "Natural Pain Relief • New Launch",
    price: 1049, mrp: 1499, rating: 4.3, badge: "New Launch", est: true,
    size: "60 capsules", shelf: "24 months", stock: true,
    art: { c1: "#b71c1c", c2: "#ef9a9a", glyph: "🛡️", shape: "jar" },
    desc: "New-launch Ayurvedic pain-relief capsules — 'Vedna Nashak' — crafted to ease body aches and everyday discomfort naturally.",
    howto: "Take 1–2 capsules twice a day after meals with warm water, or as directed by your health consultant.",
    benefits: [
      "Natural relief from body aches & pains",
      "Ayurvedic anti-discomfort formulation",
      "Gentle on the body for daily use",
      "Part of the new GODPVR Ayurvedic range"
    ]
  },

  /* ---------------- WELLNESS ---------------- */
  {
    id: "my-energy-prash", cat: "wellness", name: "My Energy Prash",
    sub: "Ancient Ayurvedic Vitality Formula",
    price: 1400, mrp: 2000, rating: 4.6, badge: "Signature",
    size: "500 g", shelf: "24 months", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUBEnmP6a84dwRVcimzBY4VueIBVcduMUnc8lAambvrMMASDgV0o9qNsq6z43u2Qg3OxfKS4kMTEk5WRJduorxjvHproVNQOMcwfp4iJl2WxxHg1bf2vA2O1IxvHrFipLjcTBiiFczbVjL99qhPr34gSk1NQrtWqBV8E70CzPXxISJO00sbbqPxxQr40sxKQ2x1jL-hlsc4lfHyxwJJezDOb1Eq2DGL5yxhzHdnQ=w1280",
    art: { c1: "#bf360c", c2: "#ffab40", glyph: "⚡", shape: "jar" },
    desc: "An ancient Ayurvedic formulation renowned for immune-boosting properties. A rich blend of herbs and spices providing vital nutrients for well-being, vitality and stamina.",
    howto: "Dosage: 5 gm twice a day after meals — to be chewed (do not swallow whole) with one glass of cool milk or juice. For best results use continuously for 6 months. Contact us before use for personalised guidance.",
    benefits: [
      "Boosts immunity and resilience against infections",
      "Enhances respiratory health",
      "Made from natural herbs",
      "Boosts stamina, energy and vitality",
      "Improves vigor and overall wellness",
      "Supports strength and performance",
      "Safe and effective for regular use",
      "Supports a happy, healthy lifestyle"
    ]
  },

  /* ---------------- GROCERY ---------------- */
  {
    id: "khajur", cat: "grocery", name: "Premium Khajur (Dates)",
    sub: "Energy-Rich Natural Sweetness • 1 kg",
    price: 160, mrp: 180, rating: 4.6, badge: "Daily Essential",
    size: "1 kg", shelf: "12 months", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUC63eSVH2Z1Q9bGZ5bygyMoZ2RKXtocCCxsgCQEYmabyawS-vfkbzS_LJrNo4V05dWDYes8dQI2oawYAEaYqV2DkLUODO8AB2NHOOtgzn0HJwrepPk2n7WllotAcTS1d8o1VYB18I_AWPUAykYcaFxl61-vrkJJstPOcixp7C5PcMmvVy8qzwQdBXcvbkEEZXte27ULj_2O7reDgQMnlSwQv9koO8fxfbfcIvmr=w1280",
    art: { c1: "#5d4037", c2: "#a1887f", glyph: "🌴", shape: "pouch" },
    desc: "GODPVR Khajur — delicious dates packed with vitamins (A, B, K), minerals (potassium, magnesium, iron) and fibre for a natural energy boost.",
    howto: "Enjoy 3–5 dates daily as a snack, with milk, or as a natural sweetener in desserts and smoothies.",
    benefits: [
      "Natural energy boost with essential nutrients",
      "High fibre aids digestion & prevents constipation",
      "Antioxidants protect from oxidative stress",
      "Potassium & magnesium support heart health",
      "Calcium & phosphorus strengthen bones",
      "Supports immunity and brain function",
      "Healthier alternative to processed sweets"
    ]
  },
  {
    id: "mix-dry-fruits", cat: "grocery", name: "Mix Dry Fruits",
    sub: "Almonds, Walnuts, Cashews & More • 1 kg",
    price: 1280, mrp: 1400, rating: 4.7, badge: "Premium",
    size: "1 kg", shelf: "9 months", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUBRDlX1c8cvQZwObBh44FCIVFlk2VIfAJdZvfgKeiVw3lAMOeWY1_eB18l7gsxh0Yl2hVKPi2pIlj7ozjOBsfKho9tajYy3PnvRgm53_kk6pGyOYJANvgygTF7Np3m-t7O0a9iJf3upawt-osxKZ8SQv84p4i9yS37HqAVHW2g-6BEvhd3sOhMgLmuPGQVdFqZO5O1PrgszMcxCAdPHRO76TBncGT2IwpLYLTAmAzY=w1280",
    art: { c1: "#6d4c41", c2: "#ffcc80", glyph: "🥜", shape: "pouch" },
    desc: "A powerhouse mix of almonds, walnuts, cashews, pistachios, raisins, apricots and figs — nutrition-dense, energy-boosting goodness.",
    howto: "A handful (30–40 g) daily as a snack or with breakfast. Ideal for busy lifestyles and athletes needing quick, nutrient-dense energy.",
    benefits: [
      "Healthy fats, proteins, vitamins & minerals",
      "Omega-3 & antioxidants for heart health",
      "High fibre improves digestion & gut health",
      "Calcium, magnesium & phosphorus for bones",
      "Boosts energy for busy lifestyles",
      "Strengthens immunity, slows aging"
    ]
  },

  /* ---------------- VEGAN FOOD (PANEER RANGE) ---------------- */
  {
    id: "almond-paneer", cat: "food", name: "Almond Paneer",
    sub: "Vegan Paneer Range • 500 g",
    price: 449, mrp: 549, rating: 4.4, badge: "Vegan", est: true,
    size: "500 g", shelf: "Fresh — refrigerate", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUD-XvqoO-KeiA55uiQT5WkMohgIR8yCkLu1xZL1BTbXZJrC3BsLrw9l5pHHfEbM38n3_eSiD9LWkLBRd9JFz5SoYLbS1CAdg_N8XUUA9A2p9kFSMhUiSfeTyg5tbwu9sdbszviFk9XjdyQU4vCxCHlhURRxY3jiORhnWf3YzMPy41cxqhbaowwcWqZ-DC_yNaL6X7yGHVQ2L5ISNvPIiIBtTEn09o5eocwGUBvf_r4=w1280",
    art: { c1: "#8d6e63", c2: "#efebe9", glyph: "🧀", shape: "box" },
    desc: "Rich, protein-packed vegan paneer crafted from almonds — a premium dairy-free alternative.",
    howto: "Use like regular paneer — grill, curry, or sauté. Keep refrigerated and consume fresh.",
    benefits: ["100% plant-based & dairy-free", "Rich in protein & healthy fats", "Premium almond goodness", "Great for vegan curries & grills"]
  },
  {
    id: "palak-paneer", cat: "food", name: "Palak Paneer (Vegan)",
    sub: "Vegan Paneer Range • 500 g",
    price: 349, mrp: 429, rating: 4.3, badge: "Vegan", est: true,
    size: "500 g", shelf: "Fresh — refrigerate", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUDuMNUpp1qaqJNMFs6DhHHCCxHfVoopQZIA_dxWLNI41zMSHpdklhFAyO--56Xxft1NJ1FqvyHi-vukE-nEy1ns4t-h4DkfybgsNNVyBGMclIeliA1szgjLAeUDhP0ry49QPFoGczJD97i80ipq-YFKMnfzkpuzOc-U_UcSbdMsJ-7KQqNLUUGikdKyQxA4Yx3PnzQ2x2bRic3HFEh_kjPvupV9YtuscfSQELQP=w1280",
    art: { c1: "#2e7d32", c2: "#a5d6a7", glyph: "🥬", shape: "box" },
    desc: "Spinach-infused vegan paneer — iron-rich greens meet creamy plant-based texture.",
    howto: "Use like regular paneer — perfect for palak gravies. Keep refrigerated and consume fresh.",
    benefits: ["Iron-rich spinach blend", "100% plant-based", "Creamy texture for gravies", "Fresh & wholesome"]
  },
  {
    id: "mutter-paneer", cat: "food", name: "Mutter Paneer (Vegan)",
    sub: "Vegan Paneer Range • 500 g",
    price: 329, mrp: 399, rating: 4.2, badge: "Vegan", est: true,
    size: "500 g", shelf: "Fresh — refrigerate", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUBmGK87wlGyPWXRUyYRLZ-F4_lO_TY0EPA8uqEmICMAT3Ec826OM__GgGTo_E0_ITGKbvzRo8Pu8OwGRP8mb-zI5nodXPGwNqeMsrkieTmNnpgG4N_9AtNxksrBzq37EPeysUZhusYZpU5fpLvBqYCgFlfYGj4QYIS3SJhPfN4nd0ARoz79fs8uY38tgGnDGrStA_h07zEKHRTqvacBMjJPLdqog0J0odd_1NDSo3M=w1280",
    art: { c1: "#558b2f", c2: "#c5e1a5", glyph: "🫛", shape: "box" },
    desc: "Green pea vegan paneer — classic mutter-paneer flavour in a plant-based avatar.",
    howto: "Use like regular paneer in curries. Keep refrigerated and consume fresh.",
    benefits: ["Classic mutter flavour", "100% plant-based", "Protein + fibre combo", "Ready for your favourite curry"]
  },
  {
    id: "carrot-paneer", cat: "food", name: "Carrot Paneer (Vegan)",
    sub: "Vegan Paneer Range • 500 g",
    price: 329, mrp: 399, rating: 4.2, badge: "Vegan", est: true,
    size: "500 g", shelf: "Fresh — refrigerate", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUD1JjIurKEHwbKpa5wIvVhgoDuwEYvzClXWb7GpfUn__Izum3nXvClzQnxJz2c0vQOBGtGAonaHQ81uCjtVz8oSk-_mhuLPbfQVWx_khJZDvxOhJDKOa3-iZkiPX_hJbiErNFeP1zg12c2fYoNJClWUmmW-HvIwiN34l0sPVecBoan0wuLm6d_peSlvSdZKxL39X8bzocxpw-VSL0BrzSsPEEV-KdeK1yDroanuVzM=w1280",
    art: { c1: "#e65100", c2: "#ffcc80", glyph: "🥕", shape: "box" },
    desc: "Carrot-enriched vegan paneer — a hint of natural sweetness with beta-carotene goodness.",
    howto: "Use like regular paneer — grill or curry. Keep refrigerated and consume fresh.",
    benefits: ["Beta-carotene enriched", "Subtle natural sweetness", "100% plant-based", "Versatile for snacks & meals"]
  },
  {
    id: "cashew-paneer", cat: "food", name: "Cashew Paneer (Vegan)",
    sub: "Vegan Paneer Range • 500 g",
    price: 449, mrp: 549, rating: 4.5, badge: "Vegan", est: true,
    size: "500 g", shelf: "Fresh — refrigerate", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUBAefrodqRJnn5kyVf3TPtCnLXpewQ8S_P02Iu-m5eXX0MQknbEZ8CnPibP3VMuiDrNA7yf7jZsK43gWmUZ61UNinXXhbE57a2Bs-FCRyIEVF2lM36U63xFw3N28h4wb98DSV2W8lFaSfcSw-SYlI4t_UUQJj-mt_hrBO4taJDY11Ck8MhduVNJyi4bcE-obJxduHQ4T1HWKJMl4RMZIGxFzqo7D4DJKq9Ffyhs46I=w1280",
    art: { c1: "#827717", c2: "#e6ee9c", glyph: "🌰", shape: "box" },
    desc: "Ultra-creamy vegan paneer made from cashews — restaurant-style richness, fully plant-based.",
    howto: "Use like regular paneer — ideal for rich gravies. Keep refrigerated and consume fresh.",
    benefits: ["Ultra-creamy cashew texture", "Restaurant-style richness", "100% plant-based", "Melts beautifully in gravies"]
  },
  {
    id: "loki-paneer", cat: "food", name: "Loki Paneer (Vegan)",
    sub: "Vegan Paneer Range • 500 g",
    price: 299, mrp: 369, rating: 4.1, badge: "Vegan", est: true,
    size: "500 g", shelf: "Fresh — refrigerate", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUBtmAjyQGxMcEpH6XAVdqNMluTQKD3sAmMXFbMlFPlXOtSfxOCq_IFHK2pBFc8jSd-6bCAYM8am6Z71blxFqriW6eX2HE1OYZ_fvcpM8Zja-bhUvR9R6ohw0tuMFVGuyqZ_PPL9XBpaJD2cJ6WI_8mykOD7wth4YXrz4v9K_w5fJUuV0qT85VUd7Xwtc0y4oBdLv8dDBG9downHiH2Xy9xVVQcksm6wR1Wm-Go6BDc=w1280",
    art: { c1: "#33691e", c2: "#dcedc8", glyph: "🥒", shape: "box" },
    desc: "Light and healthy bottle-gourd vegan paneer — easy to digest, low in calories.",
    howto: "Use like regular paneer. Keep refrigerated and consume fresh.",
    benefits: ["Light & easy to digest", "Low calorie option", "100% plant-based", "Great for health-conscious meals"]
  },
  {
    id: "classic-paneer", cat: "food", name: "Classic Paneer (Vegan)",
    sub: "Vegan Paneer Range • 500 g",
    price: 299, mrp: 369, rating: 4.3, badge: "Vegan", est: true,
    size: "500 g", shelf: "Fresh — refrigerate", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUCZbvklUSbh_DktsWPmwjac-o6T5aYh0lRYEMCGrXgm38EMBjxxrpB3wWe-gyNwuFrGhendHtTuv_ENFe6M0dfyNbnxSIjCgZ5JSU4AKZriqgl28lxvl-CQ5e4c7dTukkJ4TUZRqag6vHL7vc3h5LWE1qcMvMdpMJjN6TXaNwuDjOxR8jdNFF2gn-DAMQ0nvKuhIncNjRbVyBjoK5JGYvaDaY4K51tg20UlOUceSrM=w1280",
    art: { c1: "#616161", c2: "#f5f5f5", glyph: "🧀", shape: "box" },
    desc: "The all-rounder — classic vegan paneer for every recipe, from bhurji to tikka.",
    howto: "Use like regular paneer — grill, curry or sauté. Keep refrigerated and consume fresh.",
    benefits: ["All-purpose classic", "100% plant-based", "Firm, sliceable texture", "Perfect for tikka & bhurji"]
  },
  {
    id: "masala-paneer", cat: "food", name: "Masala Paneer (Vegan)",
    sub: "Vegan Paneer Range • 500 g",
    price: 349, mrp: 429, rating: 4.4, badge: "Vegan", est: true,
    size: "500 g", shelf: "Fresh — refrigerate", stock: true,
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUD7jNCYnbyqs5UNXrNu4bK4hBe0ZBy2xSU--3qp2Cylq9Jy3Uhy270A_U7MNt8wt8H8N84hEdVkRroPQt8RVPHVk8q7FPU55tImX9F9MA9-x_6cuFiq7XtIfgfHN2_0UGx-RBp-sIYt7OUWSeZ917Nmvz8YhwYuN0pvVRRGzqStiJ5Bamx_tyJeRUcEbQ0s1FK0UXhEgF95HZW7jmQUxhaJ4aicqLEYuYcluxqp=w1280",
    art: { c1: "#bf360c", c2: "#ffab91", glyph: "🌶️", shape: "box" },
    desc: "Spiced-up vegan paneer with aromatic Indian masalas — flavour built right in.",
    howto: "Slice and shallow-fry or add directly to dishes. Keep refrigerated and consume fresh.",
    benefits: ["Masala flavour built-in", "100% plant-based", "Ready-to-cook convenience", "Aromatic Indian spices"]
  },

  /* ---------------- CLOTHS ---------------- */
  {
    id: "cloth-light-purple", cat: "cloths", name: "Light Purple",
    sub: "GODPVR Comfort Apparel",
    price: 899, mrp: 1299, rating: 4.2, badge: "Apparel", est: true,
    size: "Free size", shelf: null, stock: true,
    art: { c1: "#6a1b9a", c2: "#ce93d8", glyph: "👕", shape: "cloth" },
    desc: "Soft, breathable comfort wear in a soothing light purple shade.",
    howto: "Machine wash cold, gentle cycle. Do not bleach.",
    benefits: ["Soft breathable fabric", "Soothing pastel shade", "Everyday comfort fit", "Easy care"]
  },
  {
    id: "cloth-light-pink", cat: "cloths", name: "Light Pink",
    sub: "GODPVR Comfort Apparel",
    price: 899, mrp: 1299, rating: 4.2, badge: "Apparel", est: true,
    size: "Free size", shelf: null, stock: true,
    art: { c1: "#ad1457", c2: "#f8bbd0", glyph: "👕", shape: "cloth" },
    desc: "Soft, breathable comfort wear in a gentle light pink shade.",
    howto: "Machine wash cold, gentle cycle. Do not bleach.",
    benefits: ["Soft breathable fabric", "Gentle pastel shade", "Everyday comfort fit", "Easy care"]
  },
  {
    id: "cloth-parrot-green", cat: "cloths", name: "Light Parrot Green",
    sub: "GODPVR Comfort Apparel",
    price: 899, mrp: 1299, rating: 4.1, badge: "Apparel", est: true,
    size: "Free size", shelf: null, stock: true,
    art: { c1: "#33691e", c2: "#aed581", glyph: "👕", shape: "cloth" },
    desc: "Fresh parrot-green comfort wear that stands out softly.",
    howto: "Machine wash cold, gentle cycle. Do not bleach.",
    benefits: ["Fresh vibrant shade", "Soft breathable fabric", "Everyday comfort fit", "Easy care"]
  },
  {
    id: "cloth-navy-blue", cat: "cloths", name: "Navy Blue",
    sub: "GODPVR Comfort Apparel",
    price: 949, mrp: 1349, rating: 4.3, badge: "Apparel", est: true,
    size: "Free size", shelf: null, stock: true,
    art: { c1: "#0d47a1", c2: "#90caf9", glyph: "👕", shape: "cloth" },
    desc: "Timeless navy blue comfort wear — classic, versatile, dependable.",
    howto: "Machine wash cold, gentle cycle. Do not bleach.",
    benefits: ["Classic navy shade", "Soft breathable fabric", "Everyday comfort fit", "Easy care"]
  }
];

/* ---------------- SERVICES ---------------- */
const SERVICES = [
  {
    id: "delivery", icon: "🚚", name: "Free Home Delivery",
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUB27WXepmvkU4DdN07ZNNzYEp7nDbYSg3fXX7ifH0GKjwUVuQkAjEBzIeImy1183WdEuhMTIIlU5tNxx-Ob5QEBFgiR2IBAoXPCVqlEQdOIHpwafSK8MoTywtwUW5pcrdYjCpfPuzhIMYLVYPBwVrsF3GcI0kC2NQlLSTEqbWr8Z3g3JUUAswmgw1b5W1cxFnB7z4ACAe6KA7UxzZcGnh3uNPnozIFiQ10tir1f_kc=w1280",
    desc: "Doorstep delivery on your orders — fast, careful and free above ₹999. We aim to deliver within the specified time frame, every time."
  },
  {
    id: "membership", icon: "⭐", name: "Membership",
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUC1co95EgRn80vzXM9wr-Ut6eFDwQBrCkUBIl-NjcVVLcKZn55xZiy5Zxl9Cty4YZLM2U3VP0axio6Hvu0vzCJzrjI3p1wmRNZQZNRxESf9_ljcqMlQwDD9yeDZdeY5h6UoIW_HROl9_2SdOHW0rrBTVttOg3bUI3x8ZtJvO9UVRaXYKfwHPGJH5t_8TruvO9RP_RjT9rMxrE0S6ZIZqMfqY8OrZTD-qZgb9Nf9=w1280",
    desc: "Unlock exclusive benefits and rewards — special discounts, early access to sales, premium perks and top-tier service designed to make every purchase more rewarding."
  },
  {
    id: "distributorship", icon: "🤝", name: "Distributorship",
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUCdTx6F2KThsx8_5px8aJVjKa5qBa7Lfd2NJRn1y75oNZvk3vheaQCS4hBqgrjy2z9ksZM20pMEqhBkiYoIWaHna4emUjzXJii6Mv8074yFN9iFKzUGzbEOjiSVWKr-7q_9Z_VlIejm23x2CGhLap_n1TVxHuV9tv9g87c88HPo5VDauXsDH2tKxfCXy9kWC9zeB-4Nf77jhRwIwmhY5JXB1scPERSyxLWPgYdqBWU=w1280",
    desc: "Become a GODPVR business partner. Choose from 4 distributorship plans with product value, reward points, promotion material and quarterly bonuses."
  },
  {
    id: "smartshop", icon: "🏪", name: "GODPVR Smart Shop",
    img: "https://lh3.googleusercontent.com/sitesv/AA5AbUBWrlPLLdsYeMrPAAKPWNj4iQvQ_ci5LA0qTsYswlrH31LpY_H0gK6ioCkrTTysKpRUffTAVR1pUolNLVj1lglmpU_PUrJ2bBXDn1K37INWmRApJIyny70TdzGMP9IyR7QuROkswqq4GqKgWh36QMBsyHivKXuhgjmDLNvPAsrOIEuNP90U5GWqyV1Uy9zcZX5zBTCPBBvMVJ9NBKhbDayUgQ4RGXInoAKk5kVTP34=w1280",
    desc: "Our physical smart-store experience — touch, try and take home premium GODPVR products. Registration open for smart shop partners."
  },
  {
    id: "sale", icon: "🏷️", name: "Sale on GODPVR",
    img: null,
    desc: "Seasonal sales and heavy discounts across the catalogue. Annual-payment plans get extra savings — check the Offers page for live deals."
  }
];

/* ---------------- DISTRIBUTORSHIP PLANS ---------------- */
const PLANS = [
  {
    name: "Mini Micro BB", price: 6000, bv: 60000,
    perks: ["Product value of ₹8,570 approx", "3,000 reward points", "Business promotion product value ₹1,000 approx", "Quarterly bonus 2%"]
  },
  {
    name: "Micro BB", price: 12000, bv: 120000,
    perks: ["Product value of ₹18,460 approx", "6,000 reward points", "Business promotion product value ₹2,000 approx", "Quarterly bonus 2%"]
  },
  {
    name: "Medium BB", price: 30000, bv: 300000, hot: true,
    perks: ["Product value of ₹50,000 approx", "12,000 reward points", "Business promotion product value ₹3,000 approx", "Quarterly bonus 2%", "Annual bonus 1%"]
  },
  {
    name: "Small BB", price: 60000, bv: 600000,
    perks: ["Product value of ₹1,20,000 approx", "24,000 reward points", "Business promotion product value ₹5,000 approx", "Quarterly bonus 2%", "Annual bonus 1%"]
  }
];

/* ---------------- TESTIMONIALS ---------------- */
const TESTIMONIALS = [
  {
    name: "Babloo Singh", emoji: "😀",
    text: "I just wanted to share how impressed I am with your products! The quality is exceptional, and they exceeded my expectations. They arrived promptly and the packaging was top-notch. I've been using them for a while now, and I can't get enough of them."
  },
  {
    name: "Geeta Sharma", emoji: "❤️",
    text: "Thank you Godpvr Nutrition & Wellness Co and the great team for delivering exceptional products and services. Your dedication to quality has exceeded our expectations. We're truly grateful! I recommend your products & services to others."
  },
  {
    name: "Shakshi & Family", emoji: "👍",
    text: "We're immensely grateful for the outstanding products and services your company provides. Your commitment to excellence consistently exceeds our expectations and enriches our experience. Thank you!"
  }
];

/* ---------------- FAQs ---------------- */
const FAQS = [
  { q: "Can I cancel my subscription at any time?", a: "Sure. Your paid subscription can be cancelled anytime by shifting to the Lite plan." },
  { q: "Can I change my plan later on?", a: "Absolutely! You can upgrade or downgrade your plan anytime. The money paid for the previous subscription will be recalculated to the new plan." },
  { q: "Will you renew my subscription automatically?", a: "Yes, your subscription will be automatically renewed according to your pay period." },
  { q: "Do you offer any discounts?", a: "Yes! We offer heavy discounts for payment per year. There may be other temporary discounts — check the Offers page." },
  { q: "Can I request a refund?", a: "Sure, you are welcome to request your refund within 72 hours of subscribing to any paid plan." }
];

/* ---------------- WHY WORK WITH US ---------------- */
const WHY_US = [
  { t: "Expertise", d: "A team of skilled professionals, knowledgeable in their respective fields." },
  { t: "Quality", d: "Excellence and attention to detail in every product, service and solution." },
  { t: "Innovation", d: "Cutting-edge technologies and creative solutions, always ahead of the curve." },
  { t: "Reliability", d: "We deliver on our promises — deadlines and commitments, every time." },
  { t: "Customer Satisfaction", d: "We listen, communicate and tailor solutions to your specific needs." },
  { t: "Cost-Effectiveness", d: "Competitive pricing without compromising on quality." }
];

/* helpers */
const fmt = n => "₹" + Number(n).toLocaleString("en-IN");
const getProduct = id => PRODUCTS.find(p => p.id === id);
const discount = p => Math.round((1 - p.price / p.mrp) * 100);
