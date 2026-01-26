// src/data/products.js
// Dummy product data based on nav categories and subcategories
const products = [
  // Makeup
  {
    id: "makeup-1",
    title: "Foundation",
    price: 1299,
    img: "/src/assets/cat1.jpg",
    images: ["/src/assets/cat1.jpg", "/src/assets/cat2.jpg"],
    description: "Long-lasting foundation for flawless skin.",
    category: "Makeup",
    subcategory: "Foundation",
    rating: { rate: 4.5, count: 120 }
  },
  {
    id: "makeup-2",
    title: "Lipstick",
    price: 499,
    img: "/src/assets/cat2.jpg",
    images: ["/src/assets/cat2.jpg", "/src/assets/cat3.jpg"],
    description: "Matte lipstick in vibrant shades.",
    category: "Makeup",
    subcategory: "Lipstick",
    rating: { rate: 4.2, count: 85 }
  },
  {
    id: "makeup-3",
    title: "Eyeshadow Palette",
    price: 899,
    img: "/src/assets/cat3.jpg",
    images: ["/src/assets/cat3.jpg", "/src/assets/cat4.jpg"],
    description: "Versatile eyeshadow palette for everyday use.",
    category: "Makeup",
    subcategory: "Eyeshadow Palette",
    rating: { rate: 4.7, count: 200 }
  },

  // Skin
  {
    id: "skin-1",
    title: "Face Wash",
    price: 349,
    img: "/src/assets/cat4.jpg",
    images: ["/src/assets/cat4.jpg", "/src/assets/cat5.png"],
    description: "Gentle face wash for daily cleansing.",
    category: "Skin",
    subcategory: "Face Wash",
    rating: { rate: 4.3, count: 150 }
  },
  {
    id: "skin-2",
    title: "Moisturizer",
    price: 799,
    img: "/src/assets/cat5.png",
    images: ["/src/assets/cat5.png", "/src/assets/cat6.jpg"],
    description: "Hydrating moisturizer for all skin types.",
    category: "Skin",
    subcategory: "Moisturizer",
    rating: { rate: 4.6, count: 180 }
  },
  {
    id: "skin-3",
    title: "Vitamin C Serum",
    price: 1299,
    img: "/src/assets/cat6.jpg",
    images: ["/src/assets/cat6.jpg", "/src/assets/cat7.jpg"],
    description: "Brightening serum with vitamin C.",
    category: "Skin",
    subcategory: "Vitamin C Serum",
    rating: { rate: 4.8, count: 220 }
  },

  // Hair
  {
    id: "hair-1",
    title: "Shampoo",
    price: 299,
    img: "/src/assets/cat7.jpg",
    images: ["/src/assets/cat7.jpg", "/src/assets/cat8.jpg"],
    description: "Nourishing shampoo for healthy hair.",
    category: "Hair",
    subcategory: "Shampoo",
    rating: { rate: 4.4, count: 130 }
  },
  {
    id: "hair-2",
    title: "Hair Oil",
    price: 599,
    img: "/src/assets/cat8.jpg",
    images: ["/src/assets/cat8.jpg", "/src/assets/cat9.jpg"],
    description: "Natural hair oil for shine and strength.",
    category: "Hair",
    subcategory: "Hair Oil",
    rating: { rate: 4.5, count: 95 }
  },
  {
    id: "hair-3",
    title: "Hair Mask",
    price: 699,
    img: "/src/assets/cat9.jpg",
    images: ["/src/assets/cat9.jpg", "/src/assets/cat1.jpg"],
    description: "Deep conditioning hair mask.",
    category: "Hair",
    subcategory: "Hair Mask",
    rating: { rate: 4.7, count: 110 }
  },

  // Appliances
  {
    id: "appliances-1",
    title: "Hair Dryer",
    price: 2499,
    img: "/src/assets/cat1.jpg",
    images: ["/src/assets/cat1.jpg", "/src/assets/cat2.jpg"],
    description: "Professional hair dryer with multiple settings.",
    category: "Appliances",
    subcategory: "Hair Dryer",
    rating: { rate: 4.6, count: 75 }
  },
  {
    id: "appliances-2",
    title: "Straightener",
    price: 1999,
    img: "/src/assets/cat2.jpg",
    images: ["/src/assets/cat2.jpg", "/src/assets/cat3.jpg"],
    description: "Ceramic straightener for smooth hair.",
    category: "Appliances",
    subcategory: "Straightener",
    rating: { rate: 4.3, count: 60 }
  },
  {
    id: "appliances-3",
    title: "Massager",
    price: 1499,
    img: "/src/assets/cat3.jpg",
    images: ["/src/assets/cat3.jpg", "/src/assets/cat4.jpg"],
    description: "Face massager for relaxation.",
    category: "Appliances",
    subcategory: "Face Massager",
    rating: { rate: 4.5, count: 40 }
  },

  // Bath & Body
  {
    id: "bath-1",
    title: "Body Wash",
    price: 399,
    img: "/src/assets/cat4.jpg",
    images: ["/src/assets/cat4.jpg", "/src/assets/cat5.png"],
    description: "Refreshing body wash for daily use.",
    category: "Bath & Body",
    subcategory: "Body Wash",
    rating: { rate: 4.2, count: 90 }
  },
  {
    id: "bath-2",
    title: "Body Lotion",
    price: 499,
    img: "/src/assets/cat5.png",
    images: ["/src/assets/cat5.png", "/src/assets/cat6.jpg"],
    description: "Moisturizing body lotion.",
    category: "Bath & Body",
    subcategory: "Body Lotion",
    rating: { rate: 4.4, count: 120 }
  },
  {
    id: "bath-3",
    title: "Deodorant",
    price: 199,
    img: "/src/assets/cat6.jpg",
    images: ["/src/assets/cat6.jpg", "/src/assets/cat7.jpg"],
    description: "Long-lasting deodorant.",
    category: "Bath & Body",
    subcategory: "Deodorant",
    rating: { rate: 4.1, count: 150 }
  },

  // Natural
  {
    id: "natural-1",
    title: "Aloe Vera Gel",
    price: 299,
    img: "/src/assets/cat7.jpg",
    images: ["/src/assets/cat7.jpg", "/src/assets/cat8.jpg"],
    description: "Pure aloe vera gel for skin care.",
    category: "Natural",
    subcategory: "Aloe Vera",
    rating: { rate: 4.5, count: 80 }
  },
  {
    id: "natural-2",
    title: "Essential Oils",
    price: 599,
    img: "/src/assets/cat8.jpg",
    images: ["/src/assets/cat8.jpg", "/src/assets/cat9.jpg"],
    description: "Lavender essential oil for aromatherapy.",
    category: "Natural",
    subcategory: "Essential Oils",
    rating: { rate: 4.6, count: 65 }
  },
  {
    id: "natural-3",
    title: "Organic Face Wash",
    price: 449,
    img: "/src/assets/cat9.jpg",
    images: ["/src/assets/cat9.jpg", "/src/assets/cat1.jpg"],
    description: "Organic face wash with natural ingredients.",
    category: "Natural",
    subcategory: "Organic Face Wash",
    rating: { rate: 4.7, count: 100 }
  },

  // Mom & Baby
  {
    id: "mom-1",
    title: "Baby Lotion",
    price: 349,
    img: "/src/assets/cat1.jpg",
    images: ["/src/assets/cat1.jpg", "/src/assets/cat2.jpg"],
    description: "Gentle baby lotion for soft skin.",
    category: "Mom & Baby",
    subcategory: "Baby Lotion",
    rating: { rate: 4.8, count: 140 }
  },
  {
    id: "mom-2",
    title: "Diapers",
    price: 799,
    img: "/src/assets/cat2.jpg",
    images: ["/src/assets/cat2.jpg", "/src/assets/cat3.jpg"],
    description: "Soft and absorbent diapers.",
    category: "Mom & Baby",
    subcategory: "Diapers",
    rating: { rate: 4.4, count: 200 }
  },
  {
    id: "mom-3",
    title: "Nursing Bra",
    price: 899,
    img: "/src/assets/cat3.jpg",
    images: ["/src/assets/cat3.jpg", "/src/assets/cat4.jpg"],
    description: "Comfortable nursing bra.",
    category: "Mom & Baby",
    subcategory: "Nursing Bra",
    rating: { rate: 4.5, count: 85 }
  },

  // Health & Wellness
  {
    id: "health-1",
    title: "Vitamin C",
    price: 599,
    img: "/src/assets/cat4.jpg",
    images: ["/src/assets/cat4.jpg", "/src/assets/cat5.png"],
    description: "Vitamin C supplement for immunity.",
    category: "Health & Wellness",
    subcategory: "Vitamin C",
    rating: { rate: 4.6, count: 110 }
  },
  {
    id: "health-2",
    title: "Protein Powder",
    price: 1499,
    img: "/src/assets/cat5.png",
    images: ["/src/assets/cat5.png", "/src/assets/cat6.jpg"],
    description: "Whey protein powder for fitness.",
    category: "Health & Wellness",
    subcategory: "Protein Powder",
    rating: { rate: 4.7, count: 95 }
  },
  {
    id: "health-3",
    title: "Yoga Mat",
    price: 1299,
    img: "/src/assets/cat6.jpg",
    images: ["/src/assets/cat6.jpg", "/src/assets/cat7.jpg"],
    description: "Non-slip yoga mat for workouts.",
    category: "Health & Wellness",
    subcategory: "Yoga Mat",
    rating: { rate: 4.5, count: 70 }
  },

  // Men
  {
    id: "men-1",
    title: "Men's Face Wash",
    price: 299,
    img: "/src/assets/cat7.jpg",
    images: ["/src/assets/cat7.jpg", "/src/assets/cat8.jpg"],
    description: "Men's face wash for daily cleansing.",
    category: "Men",
    subcategory: "Face Wash",
    rating: { rate: 4.3, count: 120 }
  },
  {
    id: "men-2",
    title: "Men's Cologne",
    price: 999,
    img: "/src/assets/cat8.jpg",
    images: ["/src/assets/cat8.jpg", "/src/assets/cat9.jpg"],
    description: "Long-lasting men's cologne.",
    category: "Men",
    subcategory: "Men's Cologne",
    rating: { rate: 4.4, count: 85 }
  },
  {
    id: "men-3",
    title: "Shaving Cream",
    price: 249,
    img: "/src/assets/cat9.jpg",
    images: ["/src/assets/cat9.jpg", "/src/assets/cat1.jpg"],
    description: "Smooth shaving cream.",
    category: "Men",
    subcategory: "Shaving Cream",
    rating: { rate: 4.2, count: 100 }
  },

  // Fragrance
  {
    id: "fragrance-1",
    title: "Women's Perfume",
    price: 1499,
    img: "/src/assets/cat1.jpg",
    images: ["/src/assets/cat1.jpg", "/src/assets/cat2.jpg"],
    description: "Floral women's perfume.",
    category: "Fragrance",
    subcategory: "Women's Perfume",
    rating: { rate: 4.7, count: 150 }
  },
  {
    id: "fragrance-2",
    title: "Body Mist",
    price: 499,
    img: "/src/assets/cat2.jpg",
    images: ["/src/assets/cat2.jpg", "/src/assets/cat3.jpg"],
    description: "Refreshing body mist.",
    category: "Fragrance",
    subcategory: "Body Mists",
    rating: { rate: 4.5, count: 90 }
  },
  {
    id: "fragrance-3",
    title: "Perfume Gift Set",
    price: 2499,
    img: "/src/assets/cat3.jpg",
    images: ["/src/assets/cat3.jpg", "/src/assets/cat4.jpg"],
    description: "Luxury perfume gift set.",
    category: "Fragrance",
    subcategory: "Perfume Gift Set",
    rating: { rate: 4.8, count: 60 }
  },

  // Lingerie & Accessories
  {
    id: "lingerie-1",
    title: "Push-up Bra",
    price: 1299,
    img: "/src/assets/cat4.jpg",
    images: ["/src/assets/cat4.jpg", "/src/assets/cat5.png"],
    description: "Comfortable push-up bra.",
    category: "Lingerie & Accessories",
    subcategory: "Push-up Bra",
    rating: { rate: 4.6, count: 110 }
  },
  {
    id: "lingerie-2",
    title: "Cotton Panties",
    price: 399,
    img: "/src/assets/cat5.png",
    images: ["/src/assets/cat5.png", "/src/assets/cat6.jpg"],
    description: "Soft cotton panties.",
    category: "Lingerie & Accessories",
    subcategory: "Cotton Panties",
    rating: { rate: 4.4, count: 130 }
  },
  {
    id: "lingerie-3",
    title: "Hair Accessories",
    price: 199,
    img: "/src/assets/cat6.jpg",
    images: ["/src/assets/cat6.jpg", "/src/assets/cat7.jpg"],
    description: "Stylish hair clips and bands.",
    category: "Lingerie & Accessories",
    subcategory: "Hair Accessories",
    rating: { rate: 4.3, count: 75 }
  },

  // OFFERS
  {
    id: "offers-1",
    title: "Today's Deal: Face Cream",
    price: 699,
    img: "/src/assets/cat7.jpg",
    images: ["/src/assets/cat7.jpg", "/src/assets/cat8.jpg"],
    description: "Limited time offer on hydrating face cream.",
    category: "OFFERS",
    subcategory: "Today's Deals",
    rating: { rate: 4.5, count: 50 }
  },
  {
    id: "offers-2",
    title: "Flash Sale: Lipstick Set",
    price: 899,
    img: "/src/assets/cat8.jpg",
    images: ["/src/assets/cat8.jpg", "/src/assets/cat9.jpg"],
    description: "Flash sale on lipstick collection.",
    category: "OFFERS",
    subcategory: "Flash Sale",
    rating: { rate: 4.7, count: 40 }
  },
  {
    id: "offers-3",
    title: "Gift Card",
    price: 1000,
    img: "/src/assets/cat9.jpg",
    images: ["/src/assets/cat9.jpg", "/src/assets/cat1.jpg"],
    description: "E-gift card for your loved ones.",
    category: "OFFERS",
    subcategory: "E-Gift Card",
    rating: { rate: 4.9, count: 30 }
  },

  // Additional Makeup products (missing ones)
  {
    id: "makeup-4",
    title: "Loose Powder",
    price: 399,
    img: "/src/assets/cat1.jpg",
    images: ["/src/assets/cat1.jpg", "/src/assets/cat2.jpg"],
    description: "Translucent loose powder for setting makeup.",
    category: "Makeup",
    subcategory: "Loose Powder",
    rating: { rate: 4.2, count: 85 }
  },
  {
    id: "makeup-5",
    title: "Bronzer",
    price: 599,
    img: "/src/assets/cat2.jpg",
    images: ["/src/assets/cat2.jpg", "/src/assets/cat3.jpg"],
    description: "Bronzer for sun-kissed glow.",
    category: "Makeup",
    subcategory: "Bronzer",
    rating: { rate: 4.4, count: 70 }
  },
  {
    id: "makeup-6",
    title: "Setting Powder",
    price: 449,
    img: "/src/assets/cat3.jpg",
    images: ["/src/assets/cat3.jpg", "/src/assets/cat4.jpg"],
    description: "Setting powder for long-lasting makeup.",
    category: "Makeup",
    subcategory: "Setting Powder",
    rating: { rate: 4.3, count: 95 }
  },
  {
    id: "makeup-7",
    title: "Eyeshadow",
    price: 299,
    img: "/src/assets/cat4.jpg",
    images: ["/src/assets/cat4.jpg", "/src/assets/cat5.png"],
    description: "Single eyeshadow in matte finish.",
    category: "Makeup",
    subcategory: "Eyeshadow",
    rating: { rate: 4.1, count: 120 }
  },
  {
    id: "makeup-8",
    title: "Eyebrow Pencil",
    price: 249,
    img: "/src/assets/cat5.png",
    images: ["/src/assets/cat5.png", "/src/assets/cat6.jpg"],
    description: "Eyebrow pencil for defined brows.",
    category: "Makeup",
    subcategory: "Eyebrow",
    rating: { rate: 4.2, count: 110 }
  },
  {
    id: "makeup-9",
    title: "Kajal",
    price: 199,
    img: "/src/assets/cat6.jpg",
    images: ["/src/assets/cat6.jpg", "/src/assets/cat7.jpg"],
    description: "Kajal for intense eye definition.",
    category: "Makeup",
    subcategory: "Kajal",
    rating: { rate: 4.3, count: 150 }
  },
  {
    id: "makeup-10",
    title: "Brow Enhancer",
    price: 349,
    img: "/src/assets/cat7.jpg",
    images: ["/src/assets/cat7.jpg", "/src/assets/cat8.jpg"],
    description: "Brow enhancer for fuller brows.",
    category: "Makeup",
    subcategory: "Brow Enhancer",
    rating: { rate: 4.4, count: 80 }
  },
  {
    id: "makeup-11",
    title: "Lip Balm",
    price: 149,
    img: "/src/assets/cat8.jpg",
    images: ["/src/assets/cat8.jpg", "/src/assets/cat9.jpg"],
    description: "Moisturizing lip balm.",
    category: "Makeup",
    subcategory: "Lip Balm",
    rating: { rate: 4.5, count: 200 }
  },
  {
    id: "makeup-12",
    title: "Lip Liner",
    price: 229,
    img: "/src/assets/cat9.jpg",
    images: ["/src/assets/cat9.jpg", "/src/assets/cat1.jpg"],
    description: "Lip liner for precise lip definition.",
    category: "Makeup",
    subcategory: "Lip Liner",
    rating: { rate: 4.2, count: 90 }
  },
  {
    id: "makeup-13",
    title: "Lip Crayon",
    price: 299,
    img: "/src/assets/cat1.jpg",
    images: ["/src/assets/cat1.jpg", "/src/assets/cat2.jpg"],
    description: "Creamy lip crayon for bold lips.",
    category: "Makeup",
    subcategory: "Lip Crayon",
    rating: { rate: 4.3, count: 75 }
  },
  {
    id: "makeup-14",
    title: "Liquid Lipstick",
    price: 399,
    img: "/src/assets/cat2.jpg",
    images: ["/src/assets/cat2.jpg", "/src/assets/cat3.jpg"],
    description: "Long-lasting liquid lipstick.",
    category: "Makeup",
    subcategory: "Liquid Lipstick",
    rating: { rate: 4.4, count: 110 }
  },
  {
    id: "makeup-15",
    title: "Nail Art Kit",
    price: 499,
    img: "/src/assets/cat3.jpg",
    images: ["/src/assets/cat3.jpg", "/src/assets/cat4.jpg"],
    description: "Nail art kit for creative designs.",
    category: "Makeup",
    subcategory: "Nail Art",
    rating: { rate: 4.5, count: 60 }
  },
  {
    id: "makeup-16",
    title: "Nail Care Oil",
    price: 349,
    img: "/src/assets/cat4.jpg",
    images: ["/src/assets/cat4.jpg", "/src/assets/cat5.png"],
    description: "Nail care oil for healthy nails.",
    category: "Makeup",
    subcategory: "Nail Care",
    rating: { rate: 4.3, count: 85 }
  },
  {
    id: "makeup-17",
    title: "Base Coat",
    price: 199,
    img: "/src/assets/cat5.png",
    images: ["/src/assets/cat5.png", "/src/assets/cat6.jpg"],
    description: "Base coat for nail protection.",
    category: "Makeup",
    subcategory: "Base Coat",
    rating: { rate: 4.2, count: 120 }
  },
  {
    id: "makeup-18",
    title: "Top Coat",
    price: 229,
    img: "/src/assets/cat6.jpg",
    images: ["/src/assets/cat6.jpg", "/src/assets/cat7.jpg"],
    description: "Top coat for shiny finish.",
    category: "Makeup",
    subcategory: "Top Coat",
    rating: { rate: 4.4, count: 140 }
  },
  {
    id: "makeup-19",
    title: "Makeup Brushes Set",
    price: 899,
    img: "/src/assets/cat7.jpg",
    images: ["/src/assets/cat7.jpg", "/src/assets/cat8.jpg"],
    description: "Professional makeup brushes set.",
    category: "Makeup",
    subcategory: "Makeup Brushes",
    rating: { rate: 4.6, count: 95 }
  },
  {
    id: "makeup-20",
    title: "Beauty Sponge",
    price: 299,
    img: "/src/assets/cat8.jpg",
    images: ["/src/assets/cat8.jpg", "/src/assets/cat9.jpg"],
    description: "Blending sponge for foundation.",
    category: "Makeup",
    subcategory: "Sponges",
    rating: { rate: 4.3, count: 110 }
  },
  {
    id: "makeup-21",
    title: "Makeup Applicators",
    price: 149,
    img: "/src/assets/cat9.jpg",
    images: ["/src/assets/cat9.jpg", "/src/assets/cat1.jpg"],
    description: "Disposable makeup applicators.",
    category: "Makeup",
    subcategory: "Applicators",
    rating: { rate: 4.1, count: 80 }
  },
  {
    id: "makeup-22",
    title: "Tweezers",
    price: 199,
    img: "/src/assets/cat1.jpg",
    images: ["/src/assets/cat1.jpg", "/src/assets/cat2.jpg"],
    description: "Precision tweezers for brows.",
    category: "Makeup",
    subcategory: "Tweezers",
    rating: { rate: 4.4, count: 130 }
  },
  {
    id: "makeup-23",
    title: "Eyelash Curler",
    price: 249,
    img: "/src/assets/cat2.jpg",
    images: ["/src/assets/cat2.jpg", "/src/assets/cat3.jpg"],
    description: "Eyelash curler for curled lashes.",
    category: "Makeup",
    subcategory: "Eyelash Curler",
    rating: { rate: 4.2, count: 90 }
  },
  {
    id: "makeup-24",
    title: "Makeup Kit",
    price: 1499,
    img: "/src/assets/cat3.jpg",
    images: ["/src/assets/cat3.jpg", "/src/assets/cat4.jpg"],
    description: "Complete makeup kit for beginners.",
    category: "Makeup",
    subcategory: "Makeup Kits",
    rating: { rate: 4.5, count: 75 }
  },
  {
    id: "makeup-25",
    title: "Makeup Palette",
    price: 799,
    img: "/src/assets/cat4.jpg",
    images: ["/src/assets/cat4.jpg", "/src/assets/cat5.png"],
    description: "Versatile makeup palette.",
    category: "Makeup",
    subcategory: "Palettes",
    rating: { rate: 4.6, count: 85 }
  },
  {
    id: "makeup-26",
    title: "Bridal Makeup Kit",
    price: 2499,
    img: "/src/assets/cat5.png",
    images: ["/src/assets/cat5.png", "/src/assets/cat6.jpg"],
    description: "Complete bridal makeup kit.",
    category: "Makeup",
    subcategory: "Bridal Makeup",
    rating: { rate: 4.8, count: 40 }
  },
  {
    id: "makeup-27",
    title: "Party Makeup Kit",
    price: 1199,
    img: "/src/assets/cat6.jpg",
    images: ["/src/assets/cat6.jpg", "/src/assets/cat7.jpg"],
    description: "Fun party makeup kit.",
    category: "Makeup",
    subcategory: "Party Makeup",
    rating: { rate: 4.4, count: 65 }
  },
  {
    id: "makeup-28",
    title: "Everyday Makeup Set",
    price: 899,
    img: "/src/assets/cat7.jpg",
    images: ["/src/assets/cat7.jpg", "/src/assets/cat8.jpg"],
    description: "Essential everyday makeup set.",
    category: "Makeup",
    subcategory: "Everyday Makeup",
    rating: { rate: 4.3, count: 100 }
  },

  // Missing Skin products
]
export default products;