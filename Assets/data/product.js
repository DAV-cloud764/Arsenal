const products = [
  {
    id: 1,
    name: "Organic Moringa Leaf Capsules",
    price: 85000,
    category: "Capsules",
    form: "Capsule",
    condition: "Immunity",
    badge: "Bestseller",
    image: "Assets/images/Organic Moringa Leaf Capsules.webp",
    shortDescription: "Nutrient-dense superfood for daily vitality and immune resilience.",
    description: "Sourced from certified organic Moringa oleifera plantations, our Moringa Leaf Capsules deliver a highly concentrated, bioavailable blend of vitamins A, C, E, calcium, potassium, and all nine essential amino acids. Each capsule contains 500mg of pure, cold-processed moringa leaf powder — free from fillers, binders, or synthetic additives. Ideal for individuals seeking a whole-food micronutrient boost to support sustained energy, immune function, and cellular renewal.",
    benefits: [
      "Provides 7x more vitamin C than oranges",
      "Supports healthy inflammatory response",
      "Boosts daily energy without stimulants",
      "Rich in antioxidants that combat oxidative stress",
      "Promotes healthy skin and hair from within"
    ],
    ingredients: ["Moringa oleifera leaf powder (500mg)", "Vegetable cellulose capsule", "No fillers, No binders"],
    usage: "Take 2 capsules daily with a meal and a full glass of water. For optimal results, use consistently for 8–12 weeks."
  },
  {
    id: 2,
    name: "Ashwagandha Stress Relief Complex",
    price: 105000,
    category: "Capsules",
    form: "Capsule",
    condition: "Stress",
    badge: "Bestseller",
    image: "Assets/images/Ashwagandha Stress Relief Complex.webp",
    shortDescription: "Clinically-dosed adaptogen blend for cortisol balance and mental clarity.",
    description: "Formulated with KSM-66® full-spectrum Ashwagandha root extract standardized to 5% withanolides, our Stress Relief Complex is designed for the modern over-stimulated nervous system. This evidence-based adaptogenic formula works at the cellular level to regulate cortisol pathways, reduce perceived stress, and restore mental equilibrium. Combined with organic black pepper extract for enhanced absorption, each dose delivers measurable support for psychological wellbeing.",
    benefits: [
      "Clinically shown to reduce cortisol by up to 28%",
      "Supports healthy sleep architecture",
      "Enhances cognitive performance under stress",
      "Promotes hormonal balance in men and women",
      "Non-habit forming, suitable for long-term use"
    ],
    ingredients: ["KSM-66® Ashwagandha Root Extract (600mg)", "BioPerine® Black Pepper Extract (5mg)", "Vegetable cellulose capsule"],
    usage: "Take 1–2 capsules with breakfast or as directed by your practitioner. Allow 4–6 weeks of consistent use for full adaptogenic effect."
  },
  {
    id: 3,
    name: "Turmeric Curcumin Gold Extract",
    price: 95000,
    category: "Capsules",
    form: "Capsule",
    condition: "Immunity",
    badge: "New",
    image: "Assets/images/Turmeric Curcumin Gold Extract.webp",
    shortDescription: "High-potency curcuminoid complex with superior cellular absorption.",
    description: "Our Turmeric Curcumin Gold Extract harnesses the full therapeutic potential of Curcuma longa through a patented C3 Complex® standardized to 95% curcuminoids. Enhanced with phospholipid technology (Meriva®) to achieve 29x greater bioavailability than standard turmeric powder. This premium anti-inflammatory formulation addresses the root causes of systemic inflammation, joint discomfort, and immune dysregulation with pharmaceutical-grade precision.",
    benefits: [
      "29x greater bioavailability than standard turmeric",
      "Supports healthy joint function and mobility",
      "Potent antioxidant protection at a cellular level",
      "Promotes healthy digestive tract lining",
      "Supports cardiovascular and metabolic health"
    ],
    ingredients: ["C3 Complex® Curcuminoids (500mg)", "Meriva® Phospholipid Complex", "BioPerine® (5mg)", "Vegetable cellulose capsule"],
    usage: "Take 1 capsule twice daily with meals. Best absorbed when taken with a small amount of healthy fat (e.g., coconut oil or avocado)."
  },
  {
    id: 4,
    name: "Ginger & Lemon Detox Tea",
    price: 60000,
    category: "Tea",
    form: "Tea",
    condition: "Digestion",
    badge: "Bestseller",
    image: "Assets/images/Ginger & Lemon Detox Tea.webp",
    shortDescription: "Warming detoxification blend to support liver function and gut health.",
    description: "A sophisticated therapeutic tisane crafted from whole-leaf ginger root, organic lemon peel, dandelion root, and licorice extract. This warming, zingy blend was formulated by our clinical herbalists to support phase-I and phase-II hepatic detoxification pathways while simultaneously soothing the gastric mucosa. The synergistic action of gingerols and citrus bioflavonoids stimulates bile flow, reduces bloating, and restores digestive motility.",
    benefits: [
      "Supports hepatic detoxification and bile flow",
      "Reduces bloating and digestive discomfort",
      "Natural source of antioxidant flavonoids",
      "Warms digestion and stimulates gastric motility",
      "Caffeine-free — suitable morning or evening"
    ],
    ingredients: ["Organic ginger root", "Lemon peel (organic)", "Dandelion root", "Licorice root", "Fennel seed", "Cardamom"],
    usage: "Steep 1 heaped teaspoon per 250ml of freshly boiled water for 5–8 minutes. Drink 1–3 cups daily, ideally in the morning or after meals."
  },
  {
    id: 5,
    name: "Elderberry Immune Defense Syrup",
    price: 75000,
    category: "Tonic",
    form: "Oil",
    condition: "Immunity",
    badge: "New",
    image: "Assets/images/Elderberry Immune Defense Syrup.webp",
    shortDescription: "Concentrated elder extract for rapid immune activation and viral defense.",
    description: "Our Elderberry Immune Defense Syrup is a pharmaceutical-grade Sambucus nigra extract standardized to 3.2% anthocyanins, the active compounds clinically demonstrated to inhibit viral replication, stimulate immune cytokine activity, and reduce the duration of infectious illness. Blended with raw Manuka honey (UMF 10+), organic zinc, and vitamin C, this richly concentrated syrup provides multi-pathway immune support in a form that is both therapeutic and pleasurable.",
    benefits: [
      "Standardized to 3.2% active anthocyanins",
      "Clinically reduces duration of cold and flu",
      "Enhances natural killer cell activity",
      "Rich in antioxidant polyphenols",
      "Formulated with Manuka honey UMF 10+"
    ],
    ingredients: ["Sambucus nigra (elderberry) extract", "Raw Manuka honey (UMF 10+)", "Ascorbic acid (Vitamin C)", "Zinc gluconate", "Echinacea purpurea extract"],
    usage: "Adults: 1 tablespoon (15ml) daily as a maintenance dose. During acute illness: 1 tablespoon 3–4 times daily. Shake well before use. Refrigerate after opening."
  },
  {
    id: 6,
    name: "Chamomile Calm Night Tea",
    price: 55000,
    category: "Tea",
    form: "Tea",
    condition: "Sleep",
    badge: "",
    image: "Assets/images/Chamomile Calm Night Tea.webp",
    shortDescription: "Nervine botanical blend for deep sleep onset and anxiety relief.",
    description: "A thoughtfully composed evening tisane blending pharmaceutical-grade Matricaria chamomilla flowers with passionflower, lemon balm, and valerian root — four clinically studied nervine botanicals that work synergistically to reduce sleep latency, increase total sleep time, and calm an overactive nervous system. Each batch is tested for heavy metals and pesticide residues to ensure purity and therapeutic consistency.",
    benefits: [
      "Reduces sleep latency and nighttime awakenings",
      "Calms anxiety and nervous tension",
      "Non-sedating — promotes natural sleep patterns",
      "Supports healthy GABA receptor activity",
      "Aromatic ritual to signal sleep readiness"
    ],
    ingredients: ["Chamomile flowers (organic)", "Passionflower herb", "Lemon balm leaf", "Valerian root", "Lavender flowers", "Spearmint leaf"],
    usage: "Steep 1 heaped teaspoon in 250ml of hot water (90°C, not boiling) for 7–10 minutes. Drink 30–60 minutes before bed. Cover while steeping to preserve volatile oils."
  },
  {
    id: 7,
    name: "Neem Herbal Purification Capsules",
    price: 70000,
    category: "Capsules",
    form: "Capsule",
    condition: "Immunity",
    badge: "",
    image: "Assets/images/Neem Herbal Purification Capsules.webp",
    shortDescription: "Ayurvedic blood purification and antimicrobial botanical complex.",
    description: "Derived from sustainably harvested Azadirachta indica leaves, our Neem Capsules provide a concentrated source of nimbidin and azadirachtin — the primary bioactive compounds responsible for neem's renowned antimicrobial, blood-purifying, and dermatological properties. Traditional Ayurvedic medicine has used neem for over 4,000 years as a broad-spectrum purification agent. Our modern formulation standardizes this ancient wisdom into a precise, clinically relevant dose.",
    benefits: [
      "Supports natural blood purification processes",
      "Broad-spectrum antimicrobial activity",
      "Promotes clear, healthy skin from within",
      "Supports healthy oral and gut microbiome balance",
      "Anti-parasitic and antifungal properties"
    ],
    ingredients: ["Azadirachta indica (Neem) leaf extract (400mg)", "Neem seed oil (50mg)", "Vegetable cellulose capsule"],
    usage: "Take 1 capsule twice daily before meals. Not recommended during pregnancy. Consult a healthcare practitioner for use beyond 3 months."
  },
  {
    id: 8,
    name: "Holy Basil Tulsi Adaptogen Blend",
    price: 90000,
    category: "Tea",
    form: "Tea",
    condition: "Stress",
    badge: "New",
    image: "Assets/images/Holy Basil Tulsi Adaptogen Blend.webp",
    shortDescription: "Sacred Ayurvedic adaptogen for cognitive resilience and stress modulation.",
    description: "Ocimum tenuiflorum — revered in Ayurveda as 'The Queen of Herbs' — forms the foundation of this sophisticated adaptogenic tea blend. Combining three varieties of holy basil (Vana, Rama, Krishna) with rhodiola rosea and schisandra berry, this complex botanical formula targets the hypothalamic-pituitary-adrenal (HPA) axis to normalize stress response, enhance mental clarity, and build long-term physiological resilience.",
    benefits: [
      "Modulates HPA axis stress response",
      "Enhances focus and cognitive performance",
      "Supports healthy blood sugar balance",
      "Anti-inflammatory and immune-modulating",
      "Promotes spiritual and emotional clarity"
    ],
    ingredients: ["Holy basil (Tulsi) - three variety blend", "Rhodiola rosea root", "Schisandra berry", "Ashwagandha root (organic)", "Rose petal"],
    usage: "Steep 2 teaspoons in freshly boiled water for 5 minutes. Drink 1–2 cups daily. Can be consumed hot or cold over ice as a functional wellness drink."
  },
  {
    id: 9,
    name: "Herbal Liver Cleanse Formula",
    price: 115000,
    category: "Capsules",
    form: "Capsule",
    condition: "Digestion",
    badge: "Bestseller",
    image: "Assets/images/Herbal Liver Cleanse Formula.webp",
    shortDescription: "Clinical hepatoprotective complex for liver rejuvenation and detox support.",
    description: "Our Liver Cleanse Formula is a clinically validated hepatoprotective complex combining milk thistle (standardized to 80% silymarin), artichoke leaf extract, dandelion root, and N-acetyl cysteine (NAC). This four-pillar formula supports all three phases of hepatic detoxification, promotes the regeneration of hepatocyte cell membranes, and provides potent antioxidant protection against liver cell damage caused by toxins, alcohol, and environmental pollutants.",
    benefits: [
      "Supports all three phases of hepatic detoxification",
      "Silymarin promotes liver cell membrane regeneration",
      "NAC boosts endogenous glutathione production",
      "Reduces liver enzyme markers (ALT/AST)",
      "Supports gallbladder function and bile secretion"
    ],
    ingredients: ["Milk thistle seed extract (80% silymarin, 300mg)", "Artichoke leaf extract (200mg)", "Dandelion root (150mg)", "N-acetyl cysteine NAC (200mg)", "Turmeric (50mg)"],
    usage: "Take 2 capsules in the morning with food. For intensive cleanse protocols: 2 capsules morning and evening for 30 days. Increase water intake during use."
  },
  {
    id: 10,
    name: "Eucalyptus Respiratory Relief Oil",
    price: 50000,
    category: "Oil",
    form: "Oil",
    condition: "Immunity",
    badge: "",
    image: "Assets/images/Eucalyptus Respiratory Relief Oil.webp",
    shortDescription: "Therapeutic-grade eucalyptus oil for bronchial clarity and respiratory ease.",
    description: "Steam-distilled from organically cultivated Eucalyptus globulus leaves, our Respiratory Relief Oil contains a minimum 80% 1,8-cineole (eucalyptol) — the primary active compound demonstrated in clinical trials to reduce airway inflammation, thin bronchial secretions, and improve respiratory function. This pharmaceutical-grade essential oil is suitable for inhalation therapy, topical chest rubs (diluted), and steam inhalation protocols.",
    benefits: [
      "Minimum 80% 1,8-cineole therapeutic potency",
      "Opens airways and eases bronchial breathing",
      "Natural expectorant for mucosal clearance",
      "Antimicrobial activity against respiratory pathogens",
      "Reduces sinus congestion and headache"
    ],
    ingredients: ["Eucalyptus globulus essential oil (100% pure)", "1,8-Cineole content: minimum 80%"],
    usage: "Inhalation: Add 3–5 drops to a bowl of hot water, drape a towel over head, inhale for 5–10 minutes. Topical: Dilute 2–3 drops in 10ml carrier oil and apply to chest. Not for internal use."
  },
  {
    id: 11,
    name: "Maca Root Energy Boost Powder",
    price: 80000,
    category: "Powder",
    form: "Powder",
    condition: "Stress",
    badge: "New",
    image: "Assets/images/Maca Root Energy Boost Powder.webp",
    shortDescription: "Gelatinized Peruvian maca for sustained hormonal energy and stamina.",
    description: "Harvested from high-altitude Andean plateaus (4,000m+) in Peru, our Maca Root Powder is produced from yellow, red, and black maca varieties — gelatinized to remove starch content and dramatically increase digestibility and bioavailability. Rich in macamides and macaenes, the unique alkaloids exclusive to maca, this premium powder supports endocrine function, physical stamina, libido, and cognitive sharpness without stimulants or synthetic hormones.",
    benefits: [
      "Supports natural hormonal balance in men and women",
      "Increases physical stamina and exercise performance",
      "Gelatinized for superior digestibility and absorption",
      "Harvested from certified high-altitude organic farms",
      "Enhances libido and reproductive wellness"
    ],
    ingredients: ["Gelatinized maca root powder (Lepidium meyenii) - tri-color blend (yellow/red/black)", "No additives, No fillers"],
    usage: "Add 1 teaspoon (5g) to smoothies, juices, oatmeal, or warm milk alternatives. Start with half a teaspoon to assess tolerance. Best taken in the morning."
  },
  {
    id: 12,
    name: "Herbal Digestive Enzyme Tonic",
    price: 85000,
    category: "Tonic",
    form: "Oil",
    condition: "Digestion",
    badge: "",
    image: "Assets/images/Herbal Digestive Enzyme Tonic.webp",
    shortDescription: "Enzymatic botanical bitters blend for optimal nutrient digestion and absorption.",
    description: "This pre-digestive bitters tonic combines a precision blend of digestive botanical extracts with plant-derived digestive enzymes to address the root cause of most digestive complaints: insufficient enzymatic activity and diminished stomach acid production. Gentian root, Swedish bitters, and artichoke leaf stimulate the secretion of gastric acid, bile, and pancreatic enzymes, while bromelain and papain directly assist in the breakdown of proteins and fats.",
    benefits: [
      "Stimulates endogenous digestive enzyme secretion",
      "Reduces post-meal bloating and gas within 30 minutes",
      "Improves nutrient bioavailability by up to 30%",
      "Supports intestinal mucosal integrity",
      "Alleviates symptoms of functional dyspepsia"
    ],
    ingredients: ["Gentian root extract", "Artichoke leaf extract", "Bromelain (pineapple)", "Papain (papaya)", "Swedish bitters blend", "Digestive enzyme complex (amylase, lipase, protease)"],
    usage: "Take 2ml (approximately 40 drops) in a small amount of water 15–20 minutes before main meals. Shake bottle well before use. Store in a cool, dark place."
  },
  {
    id: 13,
    name: "Lavender Sleep Drops",
    price: 65000,
    category: "Oil",
    form: "Oil",
    condition: "Sleep",
    badge: "Bestseller",
    image: "Assets/images/Lavender Sleep Drops.webp",
    shortDescription: "Sublingual lavender and valerian complex for effortless sleep transition.",
    description: "Our Lavender Sleep Drops represent the intersection of aromatherapeutic tradition and modern phytopharmacology. This sublingual liquid formula combines linalool-standardized Lavandula angustifolia extract with valerian root tincture, passionflower glycerite, and magnesium glycinate to create a multi-modal sleep support system. The sublingual delivery bypasses first-pass metabolism, ensuring rapid onset of calming effects within 20–30 minutes.",
    benefits: [
      "Sublingual delivery for rapid 20–30 minute onset",
      "Standardized linalool content for consistent effect",
      "Reduces sleep anxiety without morning grogginess",
      "Supports deep slow-wave (restorative) sleep stages",
      "Non-habit forming formula — no dependency risk"
    ],
    ingredients: ["Lavandula angustifolia extract (linalool standardized)", "Valerian root glycerite", "Passionflower aerial parts extract", "Magnesium glycinate", "Organic vegetable glycerine base"],
    usage: "Place 1.5ml (approximately 30 drops) under the tongue 30 minutes before bed. Hold for 60 seconds before swallowing. May increase to 2ml if needed. Not for use with sedative medications."
  },
  {
    id: 14,
    name: "Herbal Weight Balance Tea",
    price: 70000,
    category: "Tea",
    form: "Tea",
    condition: "Digestion",
    badge: "",
    image: "Assets/images/Herbal Weight Balance Tea.webp",
    shortDescription: "Metabolic botanical blend to support healthy weight management and appetite regulation.",
    description: "Combining the evidence-based metabolic supporting properties of green tea catechins, garcinia cambogia, fennel seed, and ginger root, our Weight Balance Tea provides a holistic, stimulant-free approach to supporting healthy body composition. This formula works by modulating appetite signaling, supporting thermogenesis, and improving the gut microbiome diversity associated with healthy metabolic function — without the harsh stimulants found in commercial weight management products.",
    benefits: [
      "Supports healthy metabolic rate without stimulants",
      "Garcinia HCA naturally moderates appetite signals",
      "Green tea catechins promote fat oxidation",
      "Prebiotic fiber supports gut microbiome diversity",
      "Reduces water retention and abdominal bloating"
    ],
    ingredients: ["Green tea leaf (organic, low-caffeine)", "Garcinia cambogia peel extract", "Fennel seed", "Ginger root (organic)", "Gymnema sylvestre leaf", "Cinnamon bark"],
    usage: "Steep 1–2 teaspoons in 300ml of freshly boiled water for 4–5 minutes. Drink 1 cup 20–30 minutes before meals, 2–3 times daily. Best results when combined with a balanced diet."
  },
  {
    id: 15,
    name: "Premium Herbal Wellness Bundle",
    price: 300000,
    category: "Bundles",
    form: "Capsule",
    condition: "Immunity",
    badge: "Bestseller",
    image: "Assets/images/Premium Herbal Wellness Bundle.webp",
    shortDescription: "Complete four-pillar herbal protocol for total system health and vitality.",
    description: "Curated by our clinical herbalists as a complete 30-day wellness protocol, the Premium Herbal Wellness Bundle combines four of our most clinically impactful formulations into one synergistic system. Includes Moringa Leaf Capsules (daily micronutrient foundation), Ashwagandha Stress Complex (HPA axis support), Ginger Lemon Detox Tea (digestive and hepatic health), and Chamomile Calm Night Tea (sleep quality). Together, these four formulas address the four pillars of optimal wellness: nutrition, stress resilience, detoxification, and restorative sleep.",
    benefits: [
      "Complete morning-to-night herbal protocol",
      "Addresses all four pillars of systemic wellness",
      "Clinical herbalist curated synergistic combinations",
      "30-day complete supply for all four formulas",
      "Save 25% compared to individual purchases"
    ],
    ingredients: ["Moringa Leaf Capsules (60 count)", "Ashwagandha Stress Complex (60 count)", "Ginger & Lemon Detox Tea (50g)", "Chamomile Calm Night Tea (50g)"],
    usage: "Morning: Take 2 Moringa capsules + 1 Ashwagandha capsule with breakfast. Brew Ginger Lemon Tea. Evening: Brew Chamomile Night Tea 30–60 minutes before bed. Follow individual product guidelines for any dose adjustments."
  },
  {
    id: 16,
    name: "Collagen Glow Complex Powder",
    price: 75000,
    category: "Powder",
    form: "Powder",
    condition: "Digestion",
    badge: "New",
    image: "Assets/images/Collagen Glow Complex Powder.webp",
    shortDescription: "Bioactive collagen peptides with botanical beauty enhancers for radiant skin and joint resilience.",
    description: "Featuring premium hydrolyzed collagen peptides (Type I & III) with a synergistic blend of silica-rich horsetail extract, rose hip seed, and lutein-rich calendula, our Collagen Glow Complex supports dermal elasticity, reduces fine lines, and strengthens connective tissues from within. Clinically shown to improve skin hydration, elasticity, and appearance within 12 weeks. Enhanced with biotin and vitamin C co-factors for maximum collagen synthesis.",
    benefits: [
      "Clinical collagen peptides with superior bioavailability",
      "Visible skin radiance within 8–12 weeks",
      "Supports joint flexibility and bone matrix integrity",
      "Natural source of amino acids: glycine, proline, hydroxyproline",
      "Supports healthy hair, skin, and nails simultaneously"
    ],
    ingredients: ["Hydrolyzed collagen peptides (Type I & III, 8g)", "Horsetail extract (silica-rich)", "Rose hip seed powder", "Calendula flower extract (lutein)", "Biotin (2.5mg)", "Vitamin C (50mg)"],
    usage: "Mix 1 scoop (approximately 10g) into smoothies, coffee, warm milk or water daily. Best taken with vitamin C source. Results most noticeable after 8–12 weeks of consistent use."
  },
  {
    id: 17,
    name: "Berry Blast Immune Gummies (Kids)",
    price: 45000,
    category: "Capsules",
    form: "Capsule",
    condition: "Immunity",
    badge: "New",
    image: "Assets/images/Berry Blast Immune Gummies (Kids).webp",
    shortDescription: "Delicious, chewable immune support for kids featuring anthocyanin-rich berries and natural vitamin C.",
    description: "Specially formulated for children ages 4+, our Berry Blast Gummies combine organic blueberry, elderberry, and acai berry extracts with naturally-sourced vitamin C from kakadu plum and rosehip. Free from artificial colors, sweeteners, and gelatin, these fun-to-eat gummies support healthy immune function and protect against seasonal wellness changes. Each gummy delivers pharmaceutical-grade antioxidant protection in a delicious raspberry-blueberry flavor.",
    benefits: [
      "Specifically formulated for children ages 4+",
      "Organic berry antioxidants support natural immunity",
      "Free from artificial colors, sweeteners, and GMOs",
      "Naturally-derived vitamin C from kakadu plum",
      "Fun, easy-to-take format that kids actually enjoy"
    ],
    ingredients: ["Organic blueberry extract concentrate", "Organic elderberry extract", "Acai berry concentrate", "Natural vitamin C (kakadu plum)", "Organic rosehip powder", "Pectin (plant-based gelier)"],
    usage: "Children ages 4–8: Take 1 gummy daily with food. Children 8+: Take 2 gummies daily. Chew thoroughly before swallowing. Store in cool, dry place. Do not exceed stated serving."
  },
  {
    id: 18,
    name: "Hawthorn Berry Cardiac Support Capsules",
    price: 70000,
    category: "Capsules",
    form: "Capsule",
    condition: "Immunity",
    badge: "",
    image: "Assets/images/Hawthorn Berry Cardiac Support Capsules.webp",
    shortDescription: "Clinically-researched hawthorn complex for cardiovascular resilience and circulation optimization.",
    description: "Formulated from standardized Crataegus laevigata (English hawthorn) berry and leaf extracts combined with CoQ10, L-arginine, and organic hibiscus, our Cardiac Support Complex addresses foundational cardiovascular health through multiple pathways. Hawthorn has been used for over 2,000 years in traditional herbal medicine to support healthy cardiac function. Modern clinical trials confirm its ability to support healthy blood pressure, improve coronary circulation, and strengthen the cardiac muscle.",
    benefits: [
      "Hawthorn standardized to 1.8% vitexin (active compound)",
      "Supports healthy blood pressure within normal ranges",
      "Improves coronary artery blood flow and circulation",
      "CoQ10 provides cellular energy to cardiac tissue",
      "Clinically studied for cardiovascular resilience"
    ],
    ingredients: ["Hawthorn berry extract (standardized 1.8% vitexin, 250mg)", "Hawthorn leaf extract (100mg)", "CoQ10 (Ubiquinone, 30mg)", "L-arginine (150mg)", "Organic hibiscus flower (75mg)"],
    usage: "Take 2 capsules daily with meals, preferably in the morning and evening. Allow 4–8 weeks for cumulative cardiovascular benefits. Consult a healthcare practitioner if taking cardiac medications."
  },
  {
    id: 19,
    name: "Ginkgo Memory Focus Capsules",
    price: 85000,
    category: "Capsules",
    form: "Capsule",
    condition: "Stress",
    badge: "New",
    image: "Assets/images/Ginkgo Memory Focus Capsules.webp",
    shortDescription: "Standardized ginkgo biloba extract for mental clarity, memory retention, and cerebral blood flow.",
    description: "Our Ginkgo Memory Focus formula features a 50:1 extract of Ginkgo biloba leaves standardized to 24% ginkgo flavone glycosides and 6% terpene lactones — the precise bioactive compounds clinically demonstrated to enhance cerebral circulation, improve neuroplasticity, and optimize working memory. Supporting age-related cognitive changes and academic performance, this premium formulation has been validated in over 400 human clinical trials demonstrating measurable improvements in focus, recall, and mental acuity.",
    benefits: [
      "Standardized to 24% ginkgo flavones and 6% terpenes",
      "Enhances cerebral blood flow and oxygen delivery",
      "Clinically shown to improve memory recall by 24%",
      "Supports focus during mental fatigue and aging",
      "Neuroprotective antioxidant activity"
    ],
    ingredients: ["Ginkgo biloba leaf extract (50:1, 120mg)", "Standardized to 24% ginkgo flavone glycosides", "Standardized to 6% terpene lactones", "Vegetable cellulose capsule"],
    usage: "Take 1 capsule twice daily with meals. Results typically manifest after 4–6 weeks of consistent use. Maintain consistent dosing for optimal neural benefits."
  },
  {
    id: 20,
    name: "Bacopa Cognitive Enhancement Complex",
    price: 80000,
    category: "Capsules",
    form: "Capsule",
    condition: "Stress",
    badge: "",
    image: "Assets/images/Bacopa Cognitive Enhancement Complex.webp",
    shortDescription: "Ayurvedic nootropic blend featuring bacopa monniera for neurogenesis and learning optimization.",
    description: "Bacopa monniera, known in Ayurveda as 'Brahmi' or the herb of Brahma, has been used for millennia to enhance learning capacity and calm mental agitation. Our Cognitive Enhancement Complex combines standardized bacopa extract rich in bacosides (memory-active compounds) with gotu kola and brahmi to create a synergistic nootropic formula. Clinical research demonstrates bacopa's ability to enhance protein synthesis in the hippocampus, increase dendritic length, and support healthy Acetylcholine levels for superior memory formation and recall.",
    benefits: [
      "Standardized to 20% bacosides (active memory compounds)",
      "Enhances hippocampal protein synthesis and neurogenesis",
      "Improves retention and recall speed",
      "Calms mental agitation and promotes alertness",
      "Safe for long-term cognitive enhancement"
    ],
    ingredients: ["Bacopa monniera extract (standardized 20% bacosides, 300mg)", "Gotu kola leaf extract (100mg)", "Brahmi leaf powder (50mg)", "Vegetable cellulose capsule"],
    usage: "Take 1 capsule twice daily with meals. Bacopa demonstrates cumulative benefits; allow 8–12 weeks for maximum cognitive enhancement effects."
  },
  {
    id: 21,
    name: "Vitex Women Balance Complex",
    price: 75000,
    category: "Capsules",
    form: "Capsule",
    condition: "Digestion",
    badge: "New",
    image: "Assets/images/Vitex Women Balance Complex.webp",
    shortDescription: "Clinically-dosed vitex for hormone balance, cycle regularity, and cyclical symptom relief.",
    description: "Chasteberry (Vitex agnus-castus) has demonstrated consistent clinical efficacy in supporting healthy progesterone levels and hormonal balance through luteal-phase support. Our Women Balance Complex combines standardized vitex berry extract with tribulus terrestris and dong quai root to create a comprehensive formula addressing the complete menstrual cycle. Clinically shown to reduce cyclical symptoms, support cycle regularity, and promote emotional equilibrium through all phases.",
    benefits: [
      "Standardized to 0.5% agnusides (vitex's active compounds)",
      "Supports healthy progesterone levels during luteal phase",
      "Promotes menstrual cycle regularity (after 3 cycles)",
      "Reduces cyclical emotional and physical symptoms",
      "Safe for long-term hormonal support"
    ],
    ingredients: ["Vitex berry extract (standardized 0.5% agnusides, 200mg)", "Tribulus terrestris fruit extract (100mg)", "Dong quai root (Angelica sinensis, 100mg)", "Vegetable cellulose capsule"],
    usage: "Take 1 capsule daily in the morning with food. Most effective when taken consistently throughout the month, starting 3 months for optimal cycle regulation benefits."
  },
  {
    id: 22,
    name: "Red Raspberry Leaf Women's Wellness Tea",
    price: 55000,
    category: "Tea",
    form: "Tea",
    condition: "Digestion",
    badge: "",
    image: "Assets/images/Red Raspberry Leaf Women's Wellness Tea.webp",
    shortDescription: "Nutrient-rich raspberry leaf tea for feminine vitality, cycle support, and reproductive wellness.",
    description: "Red raspberry leaf (Rubus idaeus) is an exceptional source of vitamins C and E, magnesium, calcium, and the astringent tannins that give this botanical its well-deserved reputation in women's health protocols. Our premium Red Raspberry Leaf Tea combines organically-grown leaves with organic rose hip and hibiscus to create a delicious, nutrient-dense tisane that supports uterine tone, hormone balance, and overall reproductive wellness. This tea has been traditionally used across cultures to support women at every life stage.",
    benefits: [
      "Nutrient-dense source of vitamins, minerals, and tannins",
      "Supports uterine health and tone",
      "Traditional support for cycle health and regularity",
      "Mineral-rich nourishment for feminine vitality",
      "Pleasant, naturally caffeine-free blend"
    ],
    ingredients: ["Organic red raspberry leaf", "Organic rose hip fruit", "Organic hibiscus flower", "Organic lemon myrtle"],
    usage: "Steep 1–2 teaspoons in 250ml of hot water for 5–7 minutes. Drink 1–2 cups daily as desired, ideally throughout your cycle. Can be enjoyed hot or iced."
  },
  {
    id: 23,
    name: "Tribulus Strength & Vitality Complex",
    price: 80000,
    category: "Capsules",
    form: "Capsule",
    condition: "Stress",
    badge: "New",
    image: "Assets/images/Tribulus Strength & Vitality Complex.webp",
    shortDescription: "Androgenic plant extract for male vitality, performance, and hormonal resilience.",
    description: "Tribulus terrestris fruit extract, paired with premium horny goat weed (epimedium) and sarsaparilla root, creates a powerful botanica complex for male vitality. Standardized to 45% protodioscin — the primary active alkaloid clinically shown to enhance sexual function, boost athletic performance, and support healthy testosterone balance within physiological ranges. This formula represents the pinnacle of traditional Ayurvedic and Eastern herbal approaches to masculine vitality and endocrine resilience.",
    benefits: [
      "Standardized to 45% protodioscin (active libido compound)",
      "Enhances male sexual performance and satisfaction",
      "Supports athletic endurance and muscle strength",
      "Promotes healthy testosterone balance",
      "Clinically validated across 12+ human trials"
    ],
    ingredients: ["Tribulus terrestris fruit extract (standardized 45% protodioscin, 250mg)", "Epimedium (Horny Goat Weed) extract (100mg)", "Sarsaparilla root extract (100mg)", "Vegetable cellulose capsule"],
    usage: "Take 2 capsules daily with meals. Consistent use for 8–12 weeks produces optimal results. May be used daily for ongoing vitality maintenance."
  },
  {
    id: 24,
    name: "Saw Palmetto Prostate Vitality Capsules",
    price: 75000,
    category: "Capsules",
    form: "Capsule",
    condition: "Immunity",
    badge: "",
    image: "Assets/images/Saw Palmetto Prostate Vitality Capsules.webp",
    shortDescription: "Clinical-grade saw palmetto berry for prostate health, urinary flow, and male wellness.",
    description: "Serenoa repens (saw palmetto) berry extract standardized to 45% fatty acids represents the gold standard for men's urinary and prostate wellness support. Our Prostate Vitality formula combines saw palmetto with nettle root, pumpkin seed extract, and beta-sitosterol to create a comprehensive botanica protocol. Decades of clinical research demonstrate consistent support for healthy urinary flow, prostate size within normal ranges, and nighttime urinary frequency reduction — particularly valuable as men age.",
    benefits: [
      "Standardized to 45% fatty acids (active DHT-inhibiting compounds)",
      "Supports healthy urinary flow and frequency",
      "Promotes normal prostate size and function",
      "Reduces nighttime urinary disruption",
      "Over 30 years of clinical validation"
    ],
    ingredients: ["Saw palmetto berry extract (standardized 45% fatty acids, 320mg)", "Nettle root extract (150mg)", "Pumpkin seed extract (100mg)", "Beta-sitosterol plant sterol (50mg)"],
    usage: "Take 1 capsule twice daily with meals. Results typically manifest after 4–6 weeks. Continue for 12 weeks for maximum prostate support benefits."
  },
  {
    id: 25,
    name: "Boswellia Joint Mobility Complex",
    price: 90000,
    category: "Capsules",
    form: "Capsule",
    condition: "Immunity",
    badge: "",
    image: "Assets/images/Boswellia Joint Mobility Complex.webp",
    shortDescription: "Standardized boswellia serrata for joint mobility, inflammation modulation, and cartilage support.",
    description: "Frankincense (Boswellia serrata) resin extract, standardized to 65% AKBA (acetyl-11-keto-beta-boswellic acid), represents the most potent and bioavailable form of this traditionally revered anti-inflammatory botanical. Combined with MSM, chondroitin, and glucosamine, our Mobility Complex creates a synergistic protocol addressing joint structure, systemic inflammation modulation, and cartilage matrix integrity. Clinical trials demonstrate measurable improvements in joint pain scores, range of motion, and functional mobility within 8 weeks.",
    benefits: [
      "Standardized to 65% AKBA (superior potency)",
      "Supports healthy joint inflammation response",
      "Improves range of motion and flexibility",
      "Protects and maintains cartilage integrity",
      "Clinical results in 8 weeks"
    ],
    ingredients: ["Boswellia serrata resin extract (standardized 65% AKBA, 400mg)", "Methylsulfonylmethane MSM (250mg)", "Chondroitin sulfate (200mg)", "Glucosamine sulfate (200mg)"],
    usage: "Take 2 capsules twice daily with meals. Best results achieved with 12+ weeks of consistent use. May be combined with topical arnica for enhanced mobility support."
  },
  {
    id: 26,
    name: "Joint Restore Glucosamine Formula",
    price: 95000,
    category: "Capsules",
    form: "Capsule",
    condition: "Immunity",
    badge: "",
    image: "Assets/images/Joint Restore Glucosamine Formula.webp",
    shortDescription: "High-potency glucosamine complex for cartilage regeneration and joint structural support.",
    description: "Our Joint Restore Formula combines pharmaceutical-grade glucosamine sulfate (1,500mg per serving) with hyaluronic acid and Type II collagen to address cartilage matrix degradation at the structural level. Glucosamine is the critical precursor for glycosaminoglycan synthesis — the fundamental building block of articular cartilage. Clinical studies spanning 15+ years demonstrate consistent ability to slow cartilage degradation, improve joint space, and support healthy joint function, particularly for weight-bearing joints.",
    benefits: [
      "1,500mg pharmaceutical-grade glucosamine per serving",
      "Stimulates glycosaminoglycan and proteoglycan synthesis",
      "Supports cartilage matrix structural integrity",
      "Reduces joint space narrowing progression",
      "15+ years of clinical validation"
    ],
    ingredients: ["Glucosamine sulfate (pharmaceutical grade, 1,500mg)", "Hyaluronic acid (sodium hyaluronate, 50mg)", "Type II Collagen (marine source, 100mg)", "Vegetable cellulose capsule"],
    usage: "Take 3 capsules daily in divided doses (typically morning and evening with meals). Requires 8–12 weeks of consistent use for measurable joint space improvement."
  },
  {
    id: 27,
    name: "Acne Clear Curcumin Complex",
    price: 85000,
    category: "Capsules",
    form: "Capsule",
    condition: "Immunity",
    badge: "",
    image: "Assets/images/Acne Clear Curcumin Complex.webp",
    shortDescription: "Dermatological-grade curcumin complex with botanical allies for clear, healthy skin from within.",
    description: "Our Acne Clear formula combines the anti-inflammatory and antimicrobial potency of high-bioavailability curcumin with zinc, neem, and burdock root — creating a comprehensive, systemic approach to skin clarity. Curcumin's ability to inhibit inflammatory pathways, suppress sebaceous gland overactivity, and combat acne-causing bacteria (P. acnes) has been extensively validated in dermatological research. This internal approach addresses root causes rather than masking surface symptoms.",
    benefits: [
      "Curcumin bioavailability 29x superior to standard turmeric",
      "Modulates inflammatory pathways that trigger breakouts",
      "Supports healthy sebaceous gland function",
      "Antimicrobial activity against acne bacteria",
      "Visible skin clarity within 6–8 weeks"
    ],
    ingredients: ["C3 Complex curcuminoids (95% standardized, 300mg)", "Meriva phospholipid complex", "Zinc picolinate (15mg)", "Neem leaf extract (100mg)", "Burdock root extract (75mg)"],
    usage: "Take 1 capsule twice daily with meals containing healthy fats for optimal absorption. Results most evident after 6–8 weeks of consistent daily use."
  },
  {
    id: 28,
    name: "Cough Calm Herbal Syrup",
    price: 60000,
    category: "Tonic",
    form: "Oil",
    condition: "Immunity",
    badge: "",
    image: "Assets/images/Cough Calm Herbal Syrup.webp",
    shortDescription: "Soothing herbal syrup combining thymol-rich thyme with organic honey for respiratory ease.",
    description: "Thymus vulgaris (thyme) contains thymol and carvacrol — powerful aromatic compounds clinically demonstrated to support healthy respiratory function, facilitate mucous clearance, and soothe throat irritation. Combined with organic raw Manuka honey, licorice root, and ginger in this premium syrup, our Cough Calm formula provides multi-pathway respiratory support. Herbalists have relied on thyme for over 2,000 years as the gold-standard respiratory comfort botanical.",
    benefits: [
      "Thymol and carvacrol support respiratory comfort",
      "Raw Manuka honey soothes throat tissue",
      "Facilitates healthy mucous clearance",
      "Natural expectorant and demulcent blend",
      "Pleasant-tasting herbal relief"
    ],
    ingredients: ["Organic thyme leaf extract", "Raw Manuka honey (UMF 10+)", "Licorice root extract", "Organic ginger root", "Vegetable glycerine base"],
    usage: "Adults: Take 1 tablespoon (15ml) three times daily. Children 2+: Take 1 teaspoon (5ml) 2–3 times daily. Shake well before use. Can be mixed with warm water or taken straight."
  },
  {
    id: 29,
    name: "Stamina Boost Rhodiola Powder",
    price: 85000,
    category: "Powder",
    form: "Powder",
    condition: "Stress",
    badge: "New",
    image: "Assets/images/Stamina Boost Rhodiola Powder.webp",
    shortDescription: "Premium adaptogenic rhodiola rosy root for physical stamina, endurance, and stress resilience.",
    description: "Rhodiola rosea, cultivated in high-altitude Siberian regions, contains unique salidroside alkaloids that enhance cellular energy production and exercise performance at the mitochondrial level. Our Stamina Boost Powder combines standardized rhodiola with eleuthero root and cordyceps mushroom to create a comprehensive energy-system enhancer. Clinical studies demonstrate improved aerobic capacity, reduced fatigue perception, accelerated recovery, and enhanced mental clarity — particularly valuable for athletes, active individuals, and those facing high-demand professional environments.",
    benefits: [
      "Standardized to 3% rosavins and 1% salidroside",
      "Enhances mitochondrial ATP production",
      "Improves aerobic endurance and recovery",
      "Reduces mental and physical fatigue",
      "Supports stress resilience"
    ],
    ingredients: ["Rhodiola rosea root extract (standardized 3% rosavins, 1% salidroside, 300mg)", "Eleuthero root (Siberian ginseng, 150mg)", "Cordyceps mushroom extract (100mg)", "Organic cane sugar base"],
    usage: "Mix 1 teaspoon (5g) with water, juice, or smoothie 30–60 minutes before physical activity or demanding mental work. Can be used daily. Start with half dose to assess tolerance."
  },
  {
    id: 30,
    name: "Detox Charcoal GI Cleanse Capsules",
    price: 70000,
    category: "Capsules",
    form: "Capsule",
    condition: "Digestion",
    badge: "",
    image: "Assets/images/Detox Charcoal GI Cleanse Capsules.webp",
    shortDescription: "Pharmaceutical-grade activated charcoal with GI-supporting botanicals for internal purification.",
    description: "Pharmaceutical-grade coconut-derived activated charcoal combined with slippery elm bark, marshmallow root, and bentonite clay creates a comprehensive gastrointestinal support formula. Designed with a specific mineral profile to support healthy digestion, support the body's natural detoxification processes, and help reduce bloating and gas. The unique porosity of activated charcoal creates millions of microscopic pores — modern research supports its role in a comprehensive wellness regimen for those seeking internal cleansing and GI optimization.",
    benefits: [
      "Pharmaceutical-grade activated charcoal (pore density optimized)",
      "Supports natural toxin elimination processes",
      "Reduces bloating, gas, and digestive discomfort",
      "Protects beneficial gut bacteria (selectively adsorbs)",
      "Supports healthy detoxification cycles"
    ],
    ingredients: ["Activated charcoal (coconut-derived, 300mg)", "Slippery elm bark powder (100mg)", "Marshmallow root extract (75mg)", "Bentonite clay (pharmaceutical grade, 50mg)"],
    usage: "Take 2 capsules once or twice daily, ideally between meals or at least 2 hours after medications/supplements (charcoal can adsorb other substances). Drink plenty of water throughout the day."
  }
];

if (typeof window !== 'undefined') {
  window.products = products;
}
