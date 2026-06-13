export const trustItems = [
  { label: "Veterinary Recommended", icon: "stethoscope" },
  { label: "Premium Ingredients", icon: "leaf" },
  { label: "Made For Dogs & Cats", icon: "paw" },
  { label: "Quality Tested", icon: "shield-check" },
  { label: "Fast Delivery", icon: "truck" },
] as const;

export const products = [
  {
    id: "super-blood",
    name: "Super Blood",
    slug: "super-blood",
    image: "/images/super-blood.webp",
    benefit: "Supports healthy blood levels for dogs & cats",
    category: "Blood Health",
    volume: "250ml",
    description:
      "A supportive remedy enriched with Carica Papaya Extract, Ferric Ammonium Citrate, and fortified vitamins & minerals.",
    highlights: [
      "Supports Healthy Blood Levels",
      "Rich In Iron & Essential Nutrients",
      "Suitable For Dogs & Cats",
      "Veterinary Formulated",
    ],
    accent: "burgundy",
  },
  {
    id: "ictracure-forte",
    name: "Ictracure Forte Syrup",
    slug: "ictracure-forte",
    image: "/images/ictracure-forte.webp",
    benefit: "Liver support & overall wellness",
    category: "Liver Support",
    volume: "150ml",
    description:
      "Advanced liver support syrup with Silybin, S-Adenosyl Methionine, Ursodiol, and L-Carnitine for comprehensive wellness.",
    highlights: [
      "Supports Liver Health & Function",
      "Aids Detoxification & Metabolism",
      "Boosts Immunity & Vitality",
      "Natural & Safe Ingredients",
    ],
    accent: "olive",
  },
  {
    id: "osteotone",
    name: "Osteotone",
    slug: "osteotone",
    image: "/images/osteotone.webp",
    benefit: "Strong bones, teeth & vitality",
    category: "Bone & Joint Health",
    volume: "250ml",
    description:
      "Clear liquid feed supplement of Calcium, Phosphorus, Vitamins & Minerals for growing and aging pets alike.",
    highlights: [
      "Supports Strong Bones & Teeth",
      "Improves Overall Health & Vitality",
      "Aids Calcium & Phosphorus Balance",
      "Essential Minerals For Growth",
    ],
    accent: "brown",
  },
  {
    id: "coat-n-shine",
    name: "Coat N Shine",
    slug: "coat-n-shine",
    image: "/images/coat-n-shine.webp",
    benefit: "Silk, shine & healthy skin",
    category: "Skin & Coat Care",
    volume: "250ml",
    description:
      "Omega 3, 6 & 9 supplement with Salmon Fish Oil, Vitamins & Minerals for radiant coats and healthy skin.",
    highlights: [
      "Strong Hair & Silk Coat",
      "Healthy Skin Support",
      "Better Absorption & Fast Action",
      "Suitable For Dogs & Cats",
    ],
    accent: "gold",
  },
  {
    id: "erikof",
    name: "Erikof",
    slug: "erikof",
    image: "/images/products/erikof.webp",
    benefit: "Herbal respiratory comfort for dogs & cats",
    category: "Respiratory Care",
    volume: "120ml",
    description:
      "A herbal solution made to support pets dealing with cough, cold related discomfort, and everyday respiratory wellness.",
    highlights: [
      "Natural Herbal Formula",
      "Supports Respiratory Health",
      "Safe & Gentle Care",
      "Suitable For Dogs & Cats",
    ],
    accent: "emerald",
  },
  {
    id: "ezylexin-600",
    name: "Ezylexin 600",
    slug: "ezylexin-600",
    image: "/images/products/ezylexin-600.webp",
    benefit: "Cephalexin tablets for veterinary bacterial infections",
    category: "Antibiotic",
    volume: "1x10 Tablets",
    description:
      "Cephalexin Tablets IP 600mg for broad spectrum veterinary antibacterial support as directed by a veterinarian.",
    highlights: [
      "Broad Spectrum Antibiotic",
      "Effective Against Bacterial Infections",
      "Safe & Trusted Veterinary Care",
      "For Dogs & Cats",
    ],
    accent: "teal",
  },
  {
    id: "ezycef-pet",
    name: "Ezycef Pet",
    slug: "ezycef-pet",
    image: "/images/products/ezycef-pet.webp",
    benefit: "Ceftriaxone & Tazobactam injection for veterinary use",
    category: "Injection",
    volume: "562.5mg",
    description:
      "Ceftriaxone and Tazobactam injection for IM/IV veterinary use, formulated for broad spectrum antibacterial support.",
    highlights: [
      "Broad Spectrum Antibiotic",
      "Effective Against Bacterial Infections",
      "For IM/IV Use",
      "Safe & Trusted",
    ],
    accent: "maroon",
  },
  {
    id: "ezydox-100",
    name: "Ezydox-100",
    slug: "ezydox-100",
    image: "/images/products/ezydox-100.webp",
    benefit: "Doxycycline injection for veterinary bacterial infections",
    category: "Injection",
    volume: "100mg",
    description:
      "Doxycycline for Injection USP for IV infusion use in veterinary bacterial infection care as directed by a veterinarian.",
    highlights: [
      "Broad Spectrum Antibiotic",
      "Effective Against Bacterial Infections",
      "For IV Infusion Only",
      "Safe & Trusted Veterinary Care",
    ],
    accent: "blue",
  },
  {
    id: "melosafe",
    name: "Melosafe",
    slug: "melosafe",
    image: "/images/products/melosafe.webp",
    benefit: "Meloxicam oral suspension for pain and inflammation control",
    category: "Pain Relief",
    volume: "30ml",
    description:
      "Meloxicam oral suspension for non-steroidal anti-inflammatory support, helping manage pain, inflammation, and mobility comfort.",
    highlights: [
      "Effective Pain & Inflammation Control",
      "Reduces Inflammation",
      "Improves Mobility",
      "Veterinary Use Only",
    ],
    accent: "purple",
  },
  {
    id: "bellyzyme",
    name: "Bellyzyme Pet",
    slug: "bellyzyme",
    image: "/images/products/bellyzyme.webp",
    benefit: "Digestive stimulant, bowel regulator & appetite booster",
    category: "Digestive Health",
    volume: "60ml",
    description:
      "A digestive support formula with herbs, enzymes, and prebiotics to help reduce bloating, regulate bowels, and support appetite.",
    highlights: [
      "Supports Digestive Health",
      "Reduces Bloating & Gas",
      "Improves Appetite",
      "Promotes Overall Well-being",
    ],
    accent: "emerald",
  },
  {
    id: "hepabin",
    name: "Hepabin Drops",
    slug: "hepabin",
    image: "/images/products/hepabin.webp",
    benefit: "Liver supplement with silymarin, minerals & liver extract",
    category: "Liver Support",
    volume: "60ml",
    description:
      "Liver support drops with silymarin, minerals, and fresh liver extract to support detoxification and overall well-being.",
    highlights: [
      "Supports Liver Function",
      "Detoxifies Liver",
      "With Fresh Liver Extract",
      "Improves Overall Well-being",
    ],
    accent: "orange",
  },
  {
    id: "vitaric-plus-drops",
    name: "Vitaric Plus Drops",
    slug: "vitaric-plus-drops",
    image: "/images/products/vitaric-plus-drops-60ml.webp",
    benefit: "Growth, immunity & overall health support for dogs & cats",
    category: "Nutrition",
    volume: "60ml",
    description:
      "A vitamin, mineral, amino acid, and omega 3, 6, 9 formula designed to support growth, development, immunity, and oral health.",
    highlights: [
      "Supports Growth & Development",
      "Rich In Amino Acids, Vitamins & Minerals",
      "Includes Omega 3, 6, 9",
      "Suitable For Dogs & Cats",
    ],
    accent: "purple",
  },
  {
    id: "vitaric-plus-250",
    name: "Vitaric Plus",
    slug: "vitaric-plus-250",
    image: "/images/products/vitaric-plus-250ml.webp",
    benefit: "Larger pack nutrition support for growth and development",
    category: "Nutrition",
    volume: "250ml",
    description:
      "A 250ml Vitaric Plus pack for ongoing nutritional support with vitamins, minerals, amino acids, and omega 3, 6, 9.",
    highlights: [
      "Supports Growth & Development",
      "Rich In Amino Acids, Vitamins & Minerals",
      "Suitable For Dogs & Cats",
      "Supports Improved Immunity",
    ],
    accent: "purple",
  },
] as const;

export type Product = (typeof products)[number];

export function getWhatsAppProductUrl(product: Product) {
  const message = [
    "Hello Dr. Amit,",
    `I want to buy ${product.name}.`,
    `Product: ${product.name}`,
    `Category: ${product.category}`,
    `Pack size: ${product.volume}`,
    `Details: ${product.benefit}`,
  ].join("\n");

  return `https://wa.me/916399555541?text=${encodeURIComponent(message)}`;
}

export const whyChooseUs = [
  {
    title: "Scientifically Formulated",
    description:
      "Every formula is developed with veterinary science and nutritional research at its core.",
    icon: "flask",
  },
  {
    title: "Premium Ingredients",
    description:
      "We source only high-quality, natural ingredients — no fillers, no compromises.",
    icon: "gem",
  },
  {
    title: "Vet Focused",
    description:
      "Trusted and recommended by veterinary professionals across India.",
    icon: "stethoscope",
  },
  {
    title: "Safe For Daily Use",
    description:
      "Gentle, effective formulations designed for long-term daily wellness routines.",
    icon: "heart-pulse",
  },
  {
    title: "Made For Dogs & Cats",
    description:
      "Purpose-built supplements that address the unique needs of both species.",
    icon: "paw",
  },
  {
    title: "Quality Assurance",
    description:
      "Rigorous quality testing ensures every batch meets our premium standards.",
    icon: "badge-check",
  },
] as const;

export const healthSolutions = [
  {
    id: "blood-health",
    title: "Blood Health",
    description: "Iron-rich support for vitality and healthy blood levels",
    icon: "droplets",
    color: "from-[#5c2a2a] to-[#8b4545]",
    product: "Super Blood",
  },
  {
    id: "liver-support",
    title: "Liver Support",
    description: "Detoxification and metabolic wellness for active pets",
    icon: "shield",
    color: "from-[#4a5530] to-[#7B8B45]",
    product: "Ictracure Forte",
  },
  {
    id: "bone-joint",
    title: "Bone & Joint Health",
    description: "Calcium and mineral balance for strength at every age",
    icon: "bone",
    color: "from-[#3B2416] to-[#5c3d2a]",
    product: "Osteotone",
  },
  {
    id: "skin-coat",
    title: "Skin & Coat Care",
    description: "Omega-rich nourishment for radiant, healthy coats",
    icon: "sparkles",
    color: "from-[#8b6914] to-[#D59A2A]",
    product: "Coat N Shine",
  },
  {
    id: "immunity",
    title: "Immunity Support",
    description: "Fortified vitamins and minerals for resilient wellness",
    icon: "zap",
    color: "from-[#3d4a28] to-[#6b7c3a]",
    product: "All Products",
  },
] as const;

export const testimonials = [
  {
    id: 1,
    quote:
      "After using Osteotone for three months, our senior Labrador's mobility has noticeably improved. The quality speaks for itself.",
    author: "Priya Sharma",
    role: "Pet Parent · Golden Retriever",
    type: "owner" as const,
  },
  {
    id: 2,
    quote:
      "I recommend Meow & Chow supplements to my clients regularly. The formulations are scientifically sound and consistently effective.",
    author: "Dr. Amit",
    role: "Veterinary Consultant",
    type: "doctor" as const,
  },
  {
    id: 3,
    quote:
      "Coat N Shine transformed our cat's dull fur into a silky, healthy coat. We've tried many brands — this is genuinely premium.",
    author: "Rahul Mehta",
    role: "Pet Parent · Persian Cat",
    type: "owner" as const,
  },
  {
    id: 4,
    quote:
      "Super Blood has been invaluable for pets recovering from anemia. Fast absorption and visible results within weeks.",
    author: "Dr. Kavita Rao",
    role: "Veterinary Physician",
    type: "doctor" as const,
  },
] as const;

export const faqs = [
  {
    question: "Are Meow & Chow products safe for both dogs and cats?",
    answer:
      "Yes. Every product in our range is specifically formulated and tested for both dogs and cats. Always follow the recommended dosage on the packaging or as advised by your veterinarian.",
  },
  {
    question: "How long before I see results?",
    answer:
      "Most pet parents notice improvements within 2–4 weeks of consistent daily use. Results vary depending on your pet's condition, age, and overall health. For chronic conditions, we recommend a minimum 6–8 week course.",
  },
  {
    question: "Are these products veterinary approved?",
    answer:
      "Our supplements are manufactured by Eric Life Sciences under strict quality standards and are widely recommended by veterinary professionals across India, including Dr. Amit and other practicing veterinarians.",
  },
  {
    question: "Can I use multiple supplements together?",
    answer:
      "In most cases, yes — our products are designed to complement each other. However, we always recommend consulting your veterinarian before combining supplements, especially if your pet is on medication.",
  },
  {
    question: "What makes Meow & Chow different from regular pet supplements?",
    answer:
      "We focus exclusively on premium, scientifically formulated wellness solutions — not generic pet store products. Every formula uses high-quality ingredients, undergoes rigorous quality testing, and is developed with veterinary expertise.",
  },
  {
    question: "How should I store the supplements?",
    answer:
      "Store in a cool, dry place away from direct sunlight. Refrigeration is not required unless specified on the label. Always keep the cap tightly closed and out of reach of children and pets.",
  },
] as const;

export const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Solutions", href: "#solutions" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
] as const;
