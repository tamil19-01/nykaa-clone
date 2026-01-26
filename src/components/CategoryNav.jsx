import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./css/CategoryNav.css";

export default function CategoryNav() {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const categories = [
    {
      name: "Makeup",
      subcategories: [
        "Foundation",
        "Concealer",
        "Compact",
        "Loose Powder",
        "Blush",
        "Bronzer",
        "Highlighter",
        "Setting Powder",
        "Eyeshadow",
        "Eyeliner",
        "Mascara",
        "Eyebrow",
        "Kajal",
        "Eyeshadow Palette",
        "Brow Enhancer",
        "Lipstick",
        "Lip Gloss",
        "Lip Balm",
        "Lip Liner",
        "Lip Crayon",
        "Liquid Lipstick",
        "Nail Polish",
        "Nail Art",
        "Nail Care",
        "Base Coat",
        "Top Coat",
        "Makeup Brushes",
        "Sponges",
        "Applicators",
        "Tweezers",
        "Eyelash Curler",
        "Makeup Kits",
        "Palettes",
        "Bridal Makeup",
        "Party Makeup",
        "Everyday Makeup",
      ],
    },
    {
      name: "Skin",
      subcategories: [
        "Face Wash",
        "Cleansing Gel",
        "Micellar Water",
        "Cleansing Oil",
        "Makeup Remover",
        "Moisturizer",
        "Night Cream",
        "Day Cream",
        "Hydrating Gel",
        "Face Oil",
        "Serum",
        "Face Serum",
        "Vitamin C Serum",
        "Hyaluronic Acid",
        "Retinol Serum",
        "Niacinamide",
        "Face Mask",
        "Sheet Mask",
        "Clay Mask",
        "Sleeping Mask",
        "Peel Off Mask",
        "Sunscreen",
        "SPF 30",
        "SPF 50",
        "Face Sunscreen",
        "Body Sunscreen",
        "Face Oil",
        "Jojoba Oil",
        "Argan Oil",
        "Rosehip Oil",
        "Vitamin E Oil",
        "Toner",
        "Astringent",
        "Hydrating Toner",
        "Pore Minimizer",
        "Eye Cream",
        "Under Eye Cream",
        "Dark Circle Treatment",
        "Puffiness Reducer",
      ],
    },
    {
      name: "Hair",
      subcategories: [
        "Shampoo",
        "Anti-Dandruff",
        "Color Protection",
        "Damage Repair",
        "Volume",
        "Smoothing",
        "Conditioner",
        "Deep Conditioner",
        "Leave-in Conditioner",
        "Hair Mask",
        "Hair Oil",
        "Argan Oil",
        "Coconut Oil",
        "Castor Oil",
        "Jojoba Oil",
        "Hair Mask",
        "Protein Treatment",
        "Keratin Treatment",
        "Color Treatment",
        "Hair Styling",
        "Hair Gel",
        "Hair Wax",
        "Hair Spray",
        "Hair Mousse",
        "Heat Protectant",
        "Hair Tools",
        "Hair Dryer",
        "Straightener",
        "Curling Iron",
        "Hair Brush",
        "Diffuser",
      ],
    },
    {
      name: "Appliances",
      subcategories: [
        "Hair Dryer",
        "Professional Hair Dryer",
        "Travel Hair Dryer",
        "Ionic Hair Dryer",
        "Straightener",
        "Ceramic Straightener",
        "Titanium Straightener",
        "Tourmaline Straightener",
        "Curling Iron",
        "Conical Curling Iron",
        "Wand Curling Iron",
        "Multi-Barrel Curler",
        "Trimmer",
        "Beard Trimmer",
        "Nose Trimmer",
        "Body Groomer",
        "Massager",
        "Face Massager",
        "Scalp Massager",
        "Body Massager",
        "Foot Massager",
        "Face Devices",
        "Facial Steamer",
        "LED Light Therapy",
        "Microcurrent Device",
        "Guasha Tool",
      ],
    },
    {
      name: "Bath & Body",
      subcategories: [
        "Body Wash",
        "Shower Gel",
        "Body Scrub",
        "Exfoliating Scrub",
        "Sugar Scrub",
        "Body Lotion",
        "Moisturizing Lotion",
        "Body Butter",
        "Body Oil",
        "After Sun Lotion",
        "Body Scrub",
        "Salt Scrub",
        "Coffee Scrub",
        "Sugar Scrub",
        "Enzyme Scrub",
        "Soap",
        "Handmade Soap",
        "Glycerin Soap",
        "Charcoal Soap",
        "Milk Soap",
        "Deodorant",
        "Roll-on Deodorant",
        "Stick Deodorant",
        "Natural Deodorant",
        "Long-lasting Deodorant",
        "Bath Salts",
        "Epsom Salt",
        "Dead Sea Salt",
        "Himalayan Salt",
        "Aromatherapy Bath Salts",
      ],
    },
    {
      name: "Natural",
      subcategories: [
        "Herbal Products",
        "Aloe Vera",
        "Turmeric",
        "Neem",
        "Ashwagandha",
        "Triphala",
        "Organic Skincare",
        "Organic Face Wash",
        "Organic Moisturizer",
        "Organic Serum",
        "Organic Sunscreen",
        "Natural Hair Care",
        "Henna",
        "Amla",
        "Bhringraj",
        "Shikakai",
        "Reetha",
        "Ayurvedic",
        "Ayurvedic Face Pack",
        "Ayurvedic Oil",
        "Ayurvedic Soap",
        "Ayurvedic Supplements",
        "Essential Oils",
        "Lavender Oil",
        "Peppermint Oil",
        "Tea Tree Oil",
        "Eucalyptus Oil",
        "Lemon Oil",
      ],
    },
    {
      name: "Mom & Baby",
      subcategories: [
        "Baby Skincare",
        "Baby Lotion",
        "Baby Oil",
        "Baby Powder",
        "Baby Diaper Rash Cream",
        "Baby Bath",
        "Baby Shampoo",
        "Baby Wash",
        "Baby Bath Tub",
        "Baby Towel",
        "Diapers",
        "Disposable Diapers",
        "Cloth Diapers",
        "Diaper Wipes",
        "Diaper Cream",
        "Baby Food",
        "Infant Formula",
        "Baby Cereal",
        "Baby Snacks",
        "Organic Baby Food",
        "Mom Care",
        "Pregnancy Skincare",
        "Stretch Mark Cream",
        "Nursing Bra",
        "Maternity Wear",
        "Nursing",
        "Nursing Pillow",
        "Breast Pump",
        "Nursing Pads",
        "Lanolin Cream",
      ],
    },
    {
      name: "Health & Wellness",
      subcategories: [
        "Vitamins",
        "Vitamin C",
        "Vitamin D",
        "Multivitamin",
        "B Complex",
        "Calcium",
        "Supplements",
        "Protein Powder",
        "Collagen",
        "Omega 3",
        "Probiotics",
        "Fitness",
        "Yoga Mat",
        "Resistance Bands",
        "Dumbbells",
        "Fitness Tracker",
        "Weight Management",
        "Fat Burner",
        "Appetite Suppressant",
        "Metabolism Booster",
        "Sexual Wellness",
        "Condoms",
        "Lubricant",
        "Arousal Gel",
        "Delay Spray",
      ],
    },
    {
      name: "Men",
      subcategories: [
        "Grooming",
        "Face Wash",
        "Moisturizer",
        "Aftershave",
        "Men's Cologne",
        "Skincare",
        "Men's Serum",
        "Men's Sunscreen",
        "Men's Eye Cream",
        "Men's Face Mask",
        "Hair Care",
        "Men's Shampoo",
        "Men's Conditioner",
        "Men's Hair Oil",
        "Men's Styling",
        "Fragrance",
        "Men's Perfume",
        "Men's Deodorant",
        "Men's Body Spray",
        "Men's Cologne",
        "Shaving",
        "Shaving Cream",
        "Shaving Gel",
        "Aftershave Balm",
        "Razor",
        "Beard Care",
        "Beard Oil",
        "Beard Balm",
        "Beard Wash",
        "Beard Comb",
      ],
    },
    {
      name: "Fragrance",
      subcategories: [
        "Perfumes",
        "Women's Perfume",
        "Men's Perfume",
        "Unisex Perfume",
        "Designer Fragrance",
        "Deodorants",
        "Roll-on Deodorant",
        "Stick Deodorant",
        "Spray Deodorant",
        "Natural Deodorant",
        "Body Mists",
        "Floral Mist",
        "Citrus Mist",
        "Oriental Mist",
        "Fresh Mist",
        "Attars",
        "Rose Attar",
        "Jasmine Attar",
        "Sandalwood Attar",
        "Musk Attar",
        "Gift Sets",
        "Perfume Gift Set",
        "Body Mist Gift Set",
        "Candle Gift Set",
        "Diffuser Gift Set",
      ],
    },
    {
      name: "Lingerie & Accessories",
      subcategories: [
        "Bras",
        "Push-up Bra",
        "T-shirt Bra",
        "Sports Bra",
        "Nursing Bra",
        "Panties",
        "Cotton Panties",
        "Lace Panties",
        "Thong",
        "Boyshorts",
        "Sleepwear",
        "Nightgown",
        "Pajamas",
        "Camisole",
        "Robe",
        "Shapewear",
        "Waist Cincher",
        "Body Shaper",
        "Control Panties",
        "Postpartum Shapewear",
        "Accessories",
        "Hair Accessories",
        "Jewelry",
        "Belts",
        "Scarves",
      ],
    },
    {
      name: "OFFERS",
      subcategories: [
        "Today's Deals",
        "Flash Sale",
        "Limited Time Offer",
        "Clearance Sale",
        "Buy More Save More",
        "Buy 2 Get 1",
        "Buy 3 Get 1",
        "Combo Offers",
        "Gift Cards",
        "E-Gift Card",
        "Physical Gift Card",
        "Birthday Gift Card",
        "Free Samples",
        "Free Shipping",
        "Cashback Offers",
        "Loyalty Points",
      ],
    },
  ];

  const handleMouseEnter = (index) => {
    setActiveDropdown(index);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <div className="category-nav" role="navigation" aria-label="Categories">
      <div className="category-inner">
        {categories.map((category, index) => (
          <div
            key={category.name}
            className={`cat-item-wrapper ${
              category.name === "OFFERS" ? "offers" : ""
            } ${activeDropdown === index ? "active" : ""}`}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              to={`/products/${encodeURIComponent(category.name)}`}
              className="cat-item"
              onMouseEnter={() => handleMouseEnter(index)}
            >
              {category.name}
              {category.name !== "OFFERS" && (
                <span className="dropdown-arrow">▼</span>
              )}
            </Link>
            {category.subcategories && (
              <div className="dropdown-menu">
                <div className="dropdown-content">
                  {(() => {
                    const itemsPerColumn = Math.ceil(
                      category.subcategories.length / 3
                    );
                    const columns = [];
                    for (let i = 0; i < 3; i++) {
                      const startIndex = i * itemsPerColumn;
                      const endIndex = Math.min(
                        startIndex + itemsPerColumn,
                        category.subcategories.length
                      );
                      const columnItems = category.subcategories.slice(
                        startIndex,
                        endIndex
                      );

                      columns.push(
                        <div key={i} className="dropdown-column">
                          {columnItems.map((subcategory, subIndex) => (
                            <Link
                              key={`${subcategory}-${startIndex + subIndex}`}
                              to={`/products/${encodeURIComponent(
                                category.name
                              )}/${encodeURIComponent(subcategory)}`}
                              className="dropdown-item"
                            >
                              {subcategory}
                            </Link>
                          ))}
                        </div>
                      );
                    }
                    return columns;
                  })()}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
