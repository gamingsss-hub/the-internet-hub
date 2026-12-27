
/* =========================================================
   VYRO WORLDWIDE INTERNET DIRECTORY
   GLOBAL DATABASE — PART 1
   Database foundation + category structure
   Existing country-data.js ko modify nahi karna.
========================================================= */

(function () {
  "use strict";

  window.VYRO_GLOBAL_DATA = window.VYRO_GLOBAL_DATA || {
    version: "1.0.0",
    lastUpdated: null,
    websites: [],
    categories: []
  };

  const DB = window.VYRO_GLOBAL_DATA;

  /* ---------- CATEGORY DATABASE ---------- */

  DB.categories = [
    {
      id: "government",
      name: "Government & Citizen Services",
      icon: "🏛️",
      subcategories: [
        "National Government",
        "Identity & Citizen Documents",
        "Passport & Immigration",
        "Tax & Revenue",
        "Driving Licence & Vehicles",
        "Police & Public Safety",
        "Courts & Legal Services",
        "Elections & Voting",
        "Social Security & Benefits",
        "Local Government",
        "Public Utilities",
        "Digital Government Services"
      ]
    },
    {
      id: "jobs",
      name: "Jobs & Careers",
      icon: "💼",
      subcategories: [
        "Government Jobs",
        "Private Jobs",
        "International Jobs",
        "Remote Jobs",
        "Part-Time Jobs",
        "Internships",
        "Job Search Engines",
        "Recruitment Agencies",
        "Career Guidance",
        "Professional Networking"
      ]
    },
    {
      id: "shopping",
      name: "Shopping & Retail",
      icon: "🛍️",
      subcategories: [
        "General Marketplaces",
        "Fashion & Clothing",
        "Shoes & Sneakers",
        "Sportswear",
        "Electronics",
        "Mobiles & Computers",
        "Luxury Brands",
        "Beauty & Skincare",
        "Watches & Accessories",
        "Furniture & Home",
        "Home Appliances",
        "Supermarkets & Groceries",
        "Books & Stationery",
        "Toys & Baby Products",
        "Automotive & Accessories",
        "Gaming & Consoles",
        "Local Shopping",
        "Second-Hand Marketplaces"
      ]
    },
    {
      id: "education",
      name: "Education & Universities",
      icon: "🎓",
      subcategories: [
        "School Education",
        "Universities & Colleges",
        "Admissions & Applications",
        "Scholarships",
        "Online Courses",
        "Free Learning",
        "Competitive Exams",
        "Language Learning",
        "Coding & Technology Learning",
        "Study Materials",
        "Research & Publications",
        "Libraries"
      ]
    },
    {
      id: "travel",
      name: "Travel & Booking",
      icon: "✈️",
      subcategories: [
        "Flights",
        "Hotels & Accommodation",
        "Holiday Packages",
        "Travel Agencies",
        "Tourism Boards",
        "Tourist Attractions",
        "Visa Information",
        "Car Rentals",
        "Hostels & Guesthouses",
        "Travel Guides",
        "Travel Insurance",
        "Local Experiences"
      ]
    },
    {
      id: "finance",
      name: "Banking & Finance",
      icon: "💳",
      subcategories: [
        "Central Banks",
        "Commercial Banks",
        "Digital Banking",
        "Mobile Payments",
        "Money Transfers",
        "Payment Gateways",
        "Insurance",
        "Investment Information",
        "Stock Exchanges",
        "Personal Finance",
        "Microfinance",
        "Financial Regulators"
      ]
    },
    {
      id: "healthcare",
      name: "Healthcare",
      icon: "🏥",
      subcategories: [
        "Government Health Services",
        "Hospitals",
        "Clinics",
        "Doctor Directories",
        "Pharmacy Directories",
        "Appointment Booking",
        "Health Information",
        "Emergency Services",
        "Medical Laboratories",
        "Health Insurance",
        "Telehealth Services"
      ]
    },
    {
      id: "food",
      name: "Food & Delivery",
      icon: "🍔",
      subcategories: [
        "Food Delivery",
        "Restaurant Discovery",
        "Restaurant Booking",
        "Groceries",
        "Supermarkets",
        "Food Ordering",
        "Meal Kits",
        "Local Food Brands",
        "Recipes & Cooking"
      ]
    },
    {
      id: "technology",
      name: "Technology & Internet",
      icon: "💻",
      subcategories: [
        "Search Engines",
        "Web Browsers",
        "Software & Applications",
        "Cloud Services",
        "Developer Platforms",
        "Programming Resources",
        "AI Tools",
        "Cybersecurity",
        "Web Hosting",
        "Domains & Websites",
        "Telecommunications",
        "Internet Providers",
        "Technology Companies"
      ]
    },
    {
      id: "property",
      name: "Property & Real Estate",
      icon: "🏠",
      subcategories: [
        "Property Buying",
        "Property Selling",
        "House & Apartment Rentals",
        "Commercial Property",
        "Land & Plots",
        "Real Estate Agencies",
        "Property Valuation",
        "Construction & Housing"
      ]
    },
    {
      id: "transport",
      name: "Transport & Mobility",
      icon: "🚆",
      subcategories: [
        "Railways",
        "Bus Services",
        "Airports",
        "Public Transport",
        "Taxi & Ride-Hailing",
        "Car Rentals",
        "Shipping & Logistics",
        "Vehicle Registration",
        "Road & Highway Information",
        "Ferry & Water Transport",
        "Electric Vehicles"
      ]
    },
    {
      id: "freelancing",
      name: "Freelancing & Business",
      icon: "🌐",
      subcategories: [
        "Freelance Marketplaces",
        "Remote Work Platforms",
        "Business Directories",
        "Company Registration",
        "Small Business Services",
        "Website & Store Builders",
        "Digital Marketing",
        "Design & Creative Services",
        "Professional Services",
        "Business Payments",
        "Startup Resources"
      ]
    },
    {
      id: "entertainment",
      name: "Entertainment & Media",
      icon: "🎬",
      subcategories: [
        "Movies & TV",
        "Music Platforms",
        "Video Platforms",
        "News & Media",
        "Gaming",
        "Sports & Live Events",
        "Books & E-books",
        "Podcasts",
        "Anime & Animation"
      ]
    },
    {
      id: "social",
      name: "Social & Communication",
      icon: "💬",
      subcategories: [
        "Social Networks",
        "Messaging",
        "Video Calling",
        "Professional Communities",
        "Forums & Discussion",
        "Email Services",
        "Online Communities"
      ]
    },
    {
      id: "everyday",
      name: "Everyday Online Services",
      icon: "🧰",
      subcategories: [
        "Document Services",
        "Bill Payments",
        "Utility Services",
        "Appointments",
        "Postal Services",
        "Public Information",
        "Local Directories",
        "Event Listings",
        "Maps & Navigation",
        "Consumer Support"
      ]
    }
  ];

  /* ---------- WEBSITE RECORD FORMAT ---------- */

  /*
    Every website record will follow this structure:

    {
      id: "unique-id",
      name: "Website name",
      description: "Detailed explanation",
      url: "Official website URL",

      category: "shopping",
      subcategory: "Shoes & Sneakers",

      logo: "",
      images: [],

      countryAvailability: ["IN", "JP"],
      availabilityNote: "",

      app: {
        android: "",
        ios: ""
      },

      services: [],
      tags: [],

      verification: {
        status: "not_checked",
        lastChecked: null,
        notes: ""
      }
    }
  */

  /* ---------- DATABASE STATUS VALUES ---------- */

  DB.statusTypes = [
    "verified",
    "temporarily_unavailable",
    "not_checked",
    "discontinued"
  ];

  /* ---------- SAFE WEBSITE REGISTRATION ---------- */

  DB.addWebsite = function (website) {
    if (!website || typeof website !== "object") {
      console.error("VYRO: Invalid website record.");
      return false;
    }

    if (!website.id || !website.name || !website.url) {
      console.error("VYRO: Website requires id, name and official URL.");
      return false;
    }

    const duplicate = DB.websites.some(function (item) {
      return item.id === website.id;
    });

    if (duplicate) {
      console.warn("VYRO: Duplicate website ID skipped:", website.id);
      return false;
    }

    const categoryExists = DB.categories.some(function (category) {
      return category.id === website.category;
    });

    if (!categoryExists) {
      console.warn("VYRO: Unknown category:", website.category);
      return false;
    }

    DB.websites.push(website);
    return true;
  };

  /* ---------- DATABASE SEARCH ---------- */

  DB.findWebsite = function (id) {
    return DB.websites.find(function (website) {
      return website.id === id;
    }) || null;
  };

  DB.getByCategory = function (categoryId) {
    return DB.websites.filter(function (website) {
      return website.category === categoryId;
    });
  };

  DB.getByCountry = function (countryCode) {
    return DB.websites.filter(function (website) {
      return Array.isArray(website.countryAvailability) &&
        website.countryAvailability.includes(countryCode);
    });
  };

  /* ---------- DATABASE SUMMARY ---------- */

  DB.getSummary = function () {
    return {
      totalWebsites: DB.websites.length,
      totalCategories: DB.categories.length,
      verified: DB.websites.filter(function (website) {
        return website.verification &&
          website.verification.status === "verified";
      }).length,
      notChecked: DB.websites.filter(function (website) {
        return !website.verification ||
          website.verification.status === "not_checked";
      }).length
    };
  };

  console.log("VYRO: Global database foundation loaded.");
  console.log("VYRO: Categories:", DB.categories.length);

})();



/* =========================================================
   VYRO GLOBAL DATABASE
   PART 2 — SHOPPING, FASHION & INTERNATIONAL BRANDS
========================================================= */

(function () {
  "use strict";

  const DB = window.VYRO_GLOBAL_DATA;

  if (!DB || typeof DB.addWebsite !== "function") {
    console.error("VYRO: Load global-data.js Part 1 first.");
    return;
  }

  const websites = [

    /* ===== SHOES & SNEAKERS ===== */

    {
      id: "nike",
      name: "Nike",
      description: "Official Nike store for athletic footwear, sneakers, sportswear, clothing and accessories.",
      url: "https://www.nike.com/",
      category: "shopping",
      subcategory: "Shoes & Sneakers",
      services: ["Sneakers", "Running shoes", "Sportswear", "Clothing", "Accessories"],
      tags: ["sports", "shoes", "fashion"]
    },
    {
      id: "air-jordan",
      name: "Air Jordan",
      description: "Nike's Jordan brand featuring basketball sneakers, Jordan clothing and sports-inspired products.",
      url: "https://www.nike.com/jordan",
      category: "shopping",
      subcategory: "Shoes & Sneakers",
      services: ["Jordan sneakers", "Basketball shoes", "Jordan clothing", "Accessories"],
      tags: ["jordan", "basketball", "sneakers"]
    },
    {
      id: "adidas",
      name: "Adidas",
      description: "Sportswear brand selling footwear, sneakers, clothing, training products and sports accessories.",
      url: "https://www.adidas.com/",
      category: "shopping",
      subcategory: "Sportswear",
      services: ["Shoes", "Sportswear", "Football products", "Training clothing", "Accessories"],
      tags: ["sports", "fashion", "shoes"]
    },
    {
      id: "puma",
      name: "PUMA",
      description: "Sports and lifestyle brand offering footwear, athletic clothing and sports accessories.",
      url: "https://www.puma.com/",
      category: "shopping",
      subcategory: "Sportswear",
      services: ["Sneakers", "Sportswear", "Running shoes", "Accessories"],
      tags: ["sports", "shoes", "fashion"]
    },
    {
      id: "asics",
      name: "ASICS",
      description: "Sports footwear and apparel brand known for running shoes, training shoes and athletic products.",
      url: "https://www.asics.com/",
      category: "shopping",
      subcategory: "Shoes & Sneakers",
      services: ["Running shoes", "Training shoes", "Sports clothing", "Accessories"],
      tags: ["running", "sports", "shoes"]
    },
    {
      id: "new-balance",
      name: "New Balance",
      description: "Footwear and sportswear company offering running shoes, lifestyle sneakers and athletic clothing.",
      url: "https://www.newbalance.com/",
      category: "shopping",
      subcategory: "Shoes & Sneakers",
      services: ["Running shoes", "Lifestyle sneakers", "Sportswear"],
      tags: ["sneakers", "running", "fashion"]
    },
    {
      id: "converse",
      name: "Converse",
      description: "Footwear and lifestyle brand known for canvas sneakers, casual shoes and clothing.",
      url: "https://www.converse.com/",
      category: "shopping",
      subcategory: "Shoes & Sneakers",
      services: ["Sneakers", "Canvas shoes", "Clothing", "Accessories"],
      tags: ["sneakers", "casual", "fashion"]
    },
    {
      id: "vans",
      name: "Vans",
      description: "Lifestyle footwear and apparel brand associated with skateboarding shoes, clothing and accessories.",
      url: "https://www.vans.com/",
      category: "shopping",
      subcategory: "Shoes & Sneakers",
      services: ["Skate shoes", "Sneakers", "Clothing", "Accessories"],
      tags: ["skateboarding", "shoes", "fashion"]
    },
    {
      id: "skechers",
      name: "Skechers",
      description: "Footwear company offering casual shoes, walking shoes, running footwear and apparel.",
      url: "https://www.skechers.com/",
      category: "shopping",
      subcategory: "Shoes & Sneakers",
      services: ["Walking shoes", "Running shoes", "Casual footwear", "Clothing"],
      tags: ["comfort", "shoes", "sports"]
    },
    {
      id: "reebok",
      name: "Reebok",
      description: "Sports and fitness brand selling training footwear, sneakers, sports clothing and accessories.",
      url: "https://www.reebok.com/",
      category: "shopping",
      subcategory: "Sportswear",
      services: ["Training shoes", "Sportswear", "Fitness clothing", "Accessories"],
      tags: ["fitness", "sports", "shoes"]
    },

    /* ===== FASHION & CLOTHING ===== */

    {
      id: "uniqlo",
      name: "UNIQLO",
      description: "Japanese clothing retailer offering everyday clothing, basics, outerwear and LifeWear collections.",
      url: "https://www.uniqlo.com/",
      category: "shopping",
      subcategory: "Fashion & Clothing",
      services: ["Everyday clothing", "Basics", "Outerwear", "Accessories"],
      tags: ["japanese fashion", "clothing", "basics"]
    },
    {
      id: "zara",
      name: "ZARA",
      description: "Fashion retailer selling clothing, footwear, bags and accessories for different styles and occasions.",
      url: "https://www.zara.com/",
      category: "shopping",
      subcategory: "Fashion & Clothing",
      services: ["Clothing", "Shoes", "Bags", "Accessories"],
      tags: ["fashion", "clothing", "retail"]
    },
    {
      id: "hm",
      name: "H&M",
      description: "Fashion retailer offering clothing, footwear, accessories and selected home products.",
      url: "https://www.hm.com/",
      category: "shopping",
      subcategory: "Fashion & Clothing",
      services: ["Clothing", "Shoes", "Accessories", "Home products"],
      tags: ["fashion", "clothing", "retail"]
    },
    {
      id: "gu",
      name: "GU",
      description: "Japanese fashion retailer offering casual clothing, everyday fashion and accessories.",
      url: "https://www.gu-global.com/",
      category: "shopping",
      subcategory: "Fashion & Clothing",
      services: ["Casual clothing", "Fashion basics", "Accessories"],
      tags: ["japanese fashion", "casual clothing"]
    },
    {
      id: "mango",
      name: "Mango",
      description: "Fashion retailer offering clothing, shoes, bags and accessories for different collections.",
      url: "https://shop.mango.com/",
      category: "shopping",
      subcategory: "Fashion & Clothing",
      services: ["Clothing", "Shoes", "Bags", "Accessories"],
      tags: ["fashion", "clothing"]
    },
    {
      id: "levis",
      name: "Levi's",
      description: "Clothing brand known for denim jeans, jackets, casual clothing and accessories.",
      url: "https://www.levi.com/",
      category: "shopping",
      subcategory: "Fashion & Clothing",
      services: ["Jeans", "Denim jackets", "Casual clothing", "Accessories"],
      tags: ["denim", "jeans", "fashion"]
    },
    {
      id: "asos",
      name: "ASOS",
      description: "Online fashion retailer featuring clothing, footwear, accessories and multiple fashion brands.",
      url: "https://www.asos.com/",
      category: "shopping",
      subcategory: "Fashion & Clothing",
      services: ["Clothing", "Shoes", "Accessories", "Fashion brands"],
      tags: ["online fashion", "clothing"]
    },

    /* ===== ONLINE MARKETPLACES ===== */

    {
      id: "amazon",
      name: "Amazon",
      description: "Online marketplace offering products across electronics, books, fashion, home, groceries and many other categories.",
      url: "https://www.amazon.com/",
      category: "shopping",
      subcategory: "General Marketplaces",
      services: ["Online shopping", "Electronics", "Books", "Fashion", "Home products"],
      tags: ["marketplace", "ecommerce", "online shopping"]
    },
    {
      id: "ebay",
      name: "eBay",
      description: "Online marketplace for new and pre-owned products, collectibles, electronics, fashion and auctions.",
      url: "https://www.ebay.com/",
      category: "shopping",
      subcategory: "Second-Hand Marketplaces",
      services: ["New products", "Used products", "Auctions", "Collectibles"],
      tags: ["marketplace", "resale", "auctions"]
    },
    {
      id: "aliexpress",
      name: "AliExpress",
      description: "Online retail marketplace connecting shoppers with sellers offering products across many categories.",
      url: "https://www.aliexpress.com/",
      category: "shopping",
      subcategory: "General Marketplaces",
      services: ["Electronics", "Fashion", "Home products", "Accessories"],
      tags: ["marketplace", "international shopping"]
    },
    {
      id: "etsy",
      name: "Etsy",
      description: "Marketplace focused on handmade goods, vintage items, craft supplies and independent creative products.",
      url: "https://www.etsy.com/",
      category: "shopping",
      subcategory: "General Marketplaces",
      services: ["Handmade products", "Vintage items", "Craft supplies", "Personalized gifts"],
      tags: ["handmade", "creative", "marketplace"]
    },
    {
      id: "temu",
      name: "Temu",
      description: "Online shopping marketplace listing products across fashion, home, electronics accessories and everyday goods.",
      url: "https://www.temu.com/",
      category: "shopping",
      subcategory: "General Marketplaces",
      services: ["Fashion", "Home products", "Accessories", "Everyday goods"],
      tags: ["marketplace", "online shopping"]
    },
    {
      id: "shein",
      name: "SHEIN",
      description: "Online fashion retailer offering clothing, footwear, accessories and lifestyle products.",
      url: "https://www.shein.com/",
      category: "shopping",
      subcategory: "Fashion & Clothing",
      services: ["Clothing", "Shoes", "Accessories", "Lifestyle products"],
      tags: ["fashion", "online retail"]
    },
    {
      id: "mercari",
      name: "Mercari",
      description: "Marketplace for buying and selling pre-owned and second-hand goods. Services and country versions vary.",
      url: "https://www.mercari.com/",
      category: "shopping",
      subcategory: "Second-Hand Marketplaces",
      services: ["Second-hand shopping", "Resale", "Pre-owned goods"],
      tags: ["resale", "second-hand", "marketplace"]
    },

    /* ===== ELECTRONICS & TECHNOLOGY RETAIL ===== */

    {
      id: "apple",
      name: "Apple",
      description: "Official Apple website for iPhone, Mac, iPad, Apple Watch, accessories, software and support.",
      url: "https://www.apple.com/",
      category: "shopping",
      subcategory: "Electronics",
      services: ["iPhone", "Mac", "iPad", "Apple Watch", "Accessories", "Support"],
      tags: ["technology", "electronics", "devices"]
    },
    {
      id: "samsung",
      name: "Samsung",
      description: "Technology company offering smartphones, televisions, home appliances, monitors and other electronics.",
      url: "https://www.samsung.com/",
      category: "shopping",
      subcategory: "Electronics",
      services: ["Smartphones", "TVs", "Home appliances", "Monitors", "Accessories"],
      tags: ["technology", "electronics"]
    },
    {
      id: "sony",
      name: "Sony",
      description: "Electronics and entertainment company offering cameras, televisions, audio products and gaming devices.",
      url: "https://www.sony.com/",
      category: "shopping",
      subcategory: "Electronics",
      services: ["Cameras", "TVs", "Audio", "Electronics", "Gaming"],
      tags: ["electronics", "entertainment"]
    },
    {
      id: "lg",
      name: "LG",
      description: "Electronics company offering televisions, monitors, home appliances and consumer technology products.",
      url: "https://www.lg.com/",
      category: "shopping",
      subcategory: "Electronics",
      services: ["TVs", "Refrigerators", "Washing machines", "Monitors", "Appliances"],
      tags: ["electronics", "home appliances"]
    },
    {
      id: "lenovo",
      name: "Lenovo",
      description: "Technology company selling laptops, desktop computers, tablets, accessories and business devices.",
      url: "https://www.lenovo.com/",
      category: "shopping",
      subcategory: "Mobiles & Computers",
      services: ["Laptops", "Desktops", "Tablets", "Computer accessories"],
      tags: ["computers", "technology"]
    },
    {
      id: "dell",
      name: "Dell",
      description: "Computer technology company offering laptops, desktops, monitors, workstations and business solutions.",
      url: "https://www.dell.com/",
      category: "shopping",
      subcategory: "Mobiles & Computers",
      services: ["Laptops", "Desktops", "Monitors", "Workstations"],
      tags: ["computers", "technology"]
    },
    {
      id: "hp",
      name: "HP",
      description: "Technology company offering computers, laptops, printers, monitors and related accessories.",
      url: "https://www.hp.com/",
      category: "shopping",
      subcategory: "Mobiles & Computers",
      services: ["Laptops", "Desktops", "Printers", "Monitors"],
      tags: ["computers", "printing", "technology"]
    },
    {
      id: "xiaomi",
      name: "Xiaomi",
      description: "Consumer electronics company offering smartphones, smart home products, wearables and accessories.",
      url: "https://www.mi.com/",
      category: "shopping",
      subcategory: "Electronics",
      services: ["Smartphones", "Wearables", "Smart home", "Accessories"],
      tags: ["electronics", "smartphones"]
    },

    /* ===== LUXURY FASHION ===== */

    {
      id: "gucci",
      name: "Gucci",
      description: "Luxury fashion house offering designer clothing, handbags, shoes, accessories and fashion collections.",
      url: "https://www.gucci.com/",
      category: "shopping",
      subcategory: "Luxury Brands",
      services: ["Designer clothing", "Handbags", "Shoes", "Accessories"],
      tags: ["luxury", "designer fashion"]
    },
    {
      id: "louis-vuitton",
      name: "Louis Vuitton",
      description: "Luxury fashion house offering handbags, luggage, clothing, shoes, accessories and other designer products.",
      url: "https://www.louisvuitton.com/",
      category: "shopping",
      subcategory: "Luxury Brands",
      services: ["Handbags", "Luggage", "Clothing", "Shoes", "Accessories"],
      tags: ["luxury", "designer"]
    },
    {
      id: "chanel",
      name: "CHANEL",
      description: "Luxury fashion and beauty house offering fashion, handbags, fragrances, makeup, skincare and accessories.",
      url: "https://www.chanel.com/",
      category: "shopping",
      subcategory: "Luxury Brands",
      services: ["Fashion", "Handbags", "Fragrance", "Beauty", "Accessories"],
      tags: ["luxury", "fashion", "beauty"]
    },
    {
      id: "prada",
      name: "Prada",
      description: "Luxury fashion brand offering designer clothing, bags, shoes, accessories and eyewear.",
      url: "https://www.prada.com/",
      category: "shopping",
      subcategory: "Luxury Brands",
      services: ["Designer clothing", "Bags", "Shoes", "Accessories"],
      tags: ["luxury", "designer fashion"]
    },
    {
      id: "dior",
      name: "Dior",
      description: "Luxury fashion and beauty brand offering couture, clothing, handbags, fragrances and cosmetics.",
      url: "https://www.dior.com/",
      category: "shopping",
      subcategory: "Luxury Brands",
      services: ["Fashion", "Handbags", "Fragrance", "Beauty", "Accessories"],
      tags: ["luxury", "fashion", "beauty"]
    },

    /* ===== BEAUTY & SKINCARE ===== */

    {
      id: "sephora",
      name: "Sephora",
      description: "Beauty retailer selling cosmetics, skincare, fragrance, haircare and products from multiple beauty brands.",
      url: "https://www.sephora.com/",
      category: "shopping",
      subcategory: "Beauty & Skincare",
      services: ["Makeup", "Skincare", "Fragrance", "Haircare", "Beauty products"],
      tags: ["beauty", "cosmetics", "retail"]
    },
    {
      id: "shiseido",
      name: "Shiseido",
      description: "Japanese beauty company offering skincare, makeup, sun care and cosmetic products.",
      url: "https://www.shiseido.com/",
      category: "shopping",
      subcategory: "Beauty & Skincare",
      services: ["Skincare", "Makeup", "Sun care", "Beauty products"],
      tags: ["japanese beauty", "skincare"]
    },
    {
      id: "loreal",
      name: "L'Oréal",
      description: "Global beauty company with products and brands across skincare, makeup, haircare and beauty.",
      url: "https://www.loreal.com/",
      category: "shopping",
      subcategory: "Beauty & Skincare",
      services: ["Skincare", "Makeup", "Haircare", "Beauty brands"],
      tags: ["beauty", "cosmetics"]
    },
    {
      id: "esteelauder",
      name: "Estée Lauder",
      description: "Beauty company offering skincare, makeup, fragrance and other cosmetic products.",
      url: "https://www.esteelauder.com/",
      category: "shopping",
      subcategory: "Beauty & Skincare",
      services: ["Skincare", "Makeup", "Fragrance"],
      tags: ["beauty", "skincare"]
    },

    /* ===== HOME & FURNITURE ===== */

    {
      id: "ikea",
      name: "IKEA",
      description: "Home furnishing retailer offering furniture, kitchen products, storage, lighting and home accessories.",
      url: "https://www.ikea.com/",
      category: "shopping",
      subcategory: "Furniture & Home",
      services: ["Furniture", "Home decor", "Kitchen", "Storage", "Lighting"],
      tags: ["home", "furniture", "interior"]
    },
    {
      id: "wayfair",
      name: "Wayfair",
      description: "Online home retailer offering furniture, home decor, lighting, kitchen and household products.",
      url: "https://www.wayfair.com/",
      category: "shopping",
      subcategory: "Furniture & Home",
      services: ["Furniture", "Home decor", "Lighting", "Household products"],
      tags: ["home", "furniture", "online shopping"]
    },

    /* ===== GAMING PRODUCTS ===== */

    {
      id: "nintendo",
      name: "Nintendo",
      description: "Video game company offering Nintendo consoles, games, accessories and gaming information.",
      url: "https://www.nintendo.com/",
      category: "shopping",
      subcategory: "Gaming & Consoles",
      services: ["Gaming consoles", "Video games", "Accessories", "Nintendo products"],
      tags: ["gaming", "consoles", "video games"]
    },
    {
      id: "playstation",
      name: "PlayStation",
      description: "Sony's gaming platform featuring PlayStation consoles, games, accessories and digital services.",
      url: "https://www.playstation.com/",
      category: "shopping",
      subcategory: "Gaming & Consoles",
      services: ["PlayStation consoles", "Games", "Controllers", "Gaming accessories"],
      tags: ["gaming", "sony", "consoles"]
    },
    {
      id: "xbox",
      name: "Xbox",
      description: "Microsoft gaming platform offering Xbox consoles, games, accessories and gaming services.",
      url: "https://www.xbox.com/",
      category: "shopping",
      subcategory: "Gaming & Consoles",
      services: ["Xbox consoles", "Games", "Controllers", "Gaming accessories"],
      tags: ["gaming", "microsoft", "consoles"]
    }

  ];

  /* ---------- REGISTER WEBSITE RECORDS ---------- */

  let added = 0;
  let skipped = 0;

  websites.forEach(function (website) {
    const record = {
      ...website,

      logo: null,
      logoSource: "official_favicon_pending",
      images: [],

      countryAvailability: [],
      availabilityNote: "Country-specific availability has not yet been verified.",

      app: {
        android: null,
        ios: null
      },

      verification: {
        status: "not_checked",
        lastChecked: null,
        notes: "Official domain recorded; country availability and link status require verification."
      }
    };

    if (DB.addWebsite(record)) {
      added++;
    } else {
      skipped++;
    }
  });

  console.log("VYRO Part 2 loaded.");
  console.log("New website records:", added);
  console.log("Skipped records:", skipped);
  console.log("Total global websites:", DB.websites.length);

})();



/* =========================================================
   VYRO GLOBAL DATABASE
   PART 3 — INTERNATIONAL SERVICES & PLATFORMS
========================================================= */

(function () {
  "use strict";

  const DB = window.VYRO_GLOBAL_DATA;

  if (!DB || typeof DB.addWebsite !== "function") {
    console.error("VYRO: Part 1 must load first.");
    return;
  }

  const websites = [

    /* ========== EDUCATION & LEARNING ========== */

    {
      id: "khan-academy",
      name: "Khan Academy",
      description: "Online learning platform providing lessons, practice exercises and learning resources across mathematics, science, computing and other subjects.",
      url: "https://www.khanacademy.org/",
      category: "education",
      subcategory: "Free Learning",
      services: ["Math lessons", "Science", "Computing", "Practice exercises"],
      tags: ["education", "free learning"]
    },
    {
      id: "coursera",
      name: "Coursera",
      description: "Online education platform offering courses, professional certificates and degree programmes from educational institutions and companies.",
      url: "https://www.coursera.org/",
      category: "education",
      subcategory: "Online Courses",
      services: ["Online courses", "Certificates", "Professional learning", "Degrees"],
      tags: ["online education", "courses"]
    },
    {
      id: "edx",
      name: "edX",
      description: "Online learning platform offering courses and programmes from universities and educational organisations.",
      url: "https://www.edx.org/",
      category: "education",
      subcategory: "Online Courses",
      services: ["University courses", "Professional certificates", "Online programmes"],
      tags: ["education", "university"]
    },
    {
      id: "mit-opencourseware",
      name: "MIT OpenCourseWare",
      description: "Massachusetts Institute of Technology resource providing free access to educational materials from many MIT courses.",
      url: "https://ocw.mit.edu/",
      category: "education",
      subcategory: "Study Materials",
      services: ["Lecture notes", "Course materials", "Study resources"],
      tags: ["MIT", "free education", "research"]
    },
    {
      id: "openlearn",
      name: "OpenLearn",
      description: "The Open University platform providing free learning materials and courses across a variety of subjects.",
      url: "https://www.open.edu/openlearn/",
      category: "education",
      subcategory: "Free Learning",
      services: ["Free courses", "Learning materials", "Subject resources"],
      tags: ["education", "free courses"]
    },
    {
      id: "duolingo",
      name: "Duolingo",
      description: "Language-learning platform offering interactive lessons and practice activities for learning languages.",
      url: "https://www.duolingo.com/",
      category: "education",
      subcategory: "Language Learning",
      services: ["Language lessons", "Vocabulary", "Practice activities"],
      tags: ["languages", "learning"]
    },
    {
      id: "wikipedia",
      name: "Wikipedia",
      description: "Collaborative online encyclopedia containing articles and reference information across a wide range of subjects.",
      url: "https://www.wikipedia.org/",
      category: "education",
      subcategory: "Study Materials",
      services: ["Encyclopedia", "Reference articles", "Research starting points"],
      tags: ["knowledge", "reference", "education"]
    },

    /* ========== JOBS & CAREERS ========== */

    {
      id: "linkedin",
      name: "LinkedIn",
      description: "Professional networking platform used for career profiles, professional connections, company information and job discovery.",
      url: "https://www.linkedin.com/",
      category: "jobs",
      subcategory: "Professional Networking",
      services: ["Professional profiles", "Networking", "Company pages", "Job discovery"],
      tags: ["careers", "professional networking"]
    },
    {
      id: "indeed",
      name: "Indeed",
      description: "Job search platform where users can explore job listings, employers and career information in supported markets.",
      url: "https://www.indeed.com/",
      category: "jobs",
      subcategory: "Job Search Engines",
      services: ["Job search", "Job listings", "Employer discovery"],
      tags: ["jobs", "careers"]
    },
    {
      id: "glassdoor",
      name: "Glassdoor",
      description: "Career platform providing company information, workplace reviews, salary information and job listings.",
      url: "https://www.glassdoor.com/",
      category: "jobs",
      subcategory: "Career Guidance",
      services: ["Company reviews", "Salary information", "Job listings", "Career research"],
      tags: ["careers", "companies", "salary information"]
    },
    {
      id: "wellfound",
      name: "Wellfound",
      description: "Platform focused on startup jobs and connecting professionals with startup companies.",
      url: "https://wellfound.com/",
      category: "jobs",
      subcategory: "Private Jobs",
      services: ["Startup jobs", "Company discovery", "Career profiles"],
      tags: ["startups", "jobs", "technology"]
    },
    {
      id: "remote-ok",
      name: "Remote OK",
      description: "Job board featuring remote-work opportunities across technology, design, marketing and other professional fields.",
      url: "https://remoteok.com/",
      category: "jobs",
      subcategory: "Remote Jobs",
      services: ["Remote job listings", "Technology jobs", "International job discovery"],
      tags: ["remote work", "jobs"]
    },

    /* ========== FREELANCING & BUSINESS ========== */

    {
      id: "fiverr",
      name: "Fiverr",
      description: "Freelance services marketplace where clients can discover independent service providers across creative, technical and business categories.",
      url: "https://www.fiverr.com/",
      category: "freelancing",
      subcategory: "Freelance Marketplaces",
      services: ["Graphic design", "Writing", "Programming", "Video editing", "Digital services"],
      tags: ["freelancing", "services", "marketplace"]
    },
    {
      id: "upwork",
      name: "Upwork",
      description: "Freelance work platform connecting clients with independent professionals for projects and ongoing work.",
      url: "https://www.upwork.com/",
      category: "freelancing",
      subcategory: "Freelance Marketplaces",
      services: ["Freelance projects", "Development", "Writing", "Design", "Consulting"],
      tags: ["freelancing", "remote work"]
    },
    {
      id: "freelancer",
      name: "Freelancer",
      description: "Online marketplace where clients can post projects and find freelancers across different professional categories.",
      url: "https://www.freelancer.com/",
      category: "freelancing",
      subcategory: "Freelance Marketplaces",
      services: ["Project bidding", "Design", "Programming", "Writing", "Business services"],
      tags: ["freelancing", "projects"]
    },
    {
      id: "behance",
      name: "Behance",
      description: "Creative portfolio platform where designers and other creative professionals showcase projects and discover work.",
      url: "https://www.behance.net/",
      category: "freelancing",
      subcategory: "Design & Creative Services",
      services: ["Creative portfolios", "Design projects", "Creative discovery"],
      tags: ["design", "creative", "portfolio"]
    },
    {
      id: "shopify",
      name: "Shopify",
      description: "E-commerce platform providing tools for businesses to create online stores, manage products and operate digital shops.",
      url: "https://www.shopify.com/",
      category: "freelancing",
      subcategory: "Website & Store Builders",
      services: ["Online stores", "Product management", "Storefront tools", "Business tools"],
      tags: ["ecommerce", "business", "store builder"]
    },
    {
      id: "wordpress",
      name: "WordPress",
      description: "Website publishing and content management platform used to create blogs, business websites and other online publications.",
      url: "https://wordpress.org/",
      category: "freelancing",
      subcategory: "Website & Store Builders",
      services: ["Website creation", "Blog publishing", "Themes", "Plugins"],
      tags: ["websites", "publishing", "business"]
    },
    {
      id: "wix",
      name: "Wix",
      description: "Website building platform providing visual tools for creating websites and online business pages.",
      url: "https://www.wix.com/",
      category: "freelancing",
      subcategory: "Website & Store Builders",
      services: ["Website builder", "Business websites", "Online stores"],
      tags: ["website builder", "business"]
    },

    /* ========== TECHNOLOGY & INTERNET ========== */

    {
      id: "github",
      name: "GitHub",
      description: "Software development platform for hosting code repositories, collaborating on projects and managing software development.",
      url: "https://github.com/",
      category: "technology",
      subcategory: "Developer Platforms",
      services: ["Code repositories", "Version control", "Collaboration", "Open-source projects"],
      tags: ["programming", "developers", "software"]
    },
    {
      id: "mdn",
      name: "MDN Web Docs",
      description: "Developer documentation and learning resource covering HTML, CSS, JavaScript and web platform technologies.",
      url: "https://developer.mozilla.org/",
      category: "technology",
      subcategory: "Programming Resources",
      services: ["Web documentation", "HTML", "CSS", "JavaScript", "Tutorials"],
      tags: ["web development", "programming"]
    },
    {
      id: "w3schools",
      name: "W3Schools",
      description: "Online learning resource offering tutorials and examples for web development and programming technologies.",
      url: "https://www.w3schools.com/",
      category: "technology",
      subcategory: "Programming Resources",
      services: ["HTML tutorials", "CSS tutorials", "JavaScript", "Programming examples"],
      tags: ["coding", "web development"]
    },
    {
      id: "freecodecamp",
      name: "freeCodeCamp",
      description: "Free learning platform offering coding lessons, programming exercises and projects for web development and other technical subjects.",
      url: "https://www.freecodecamp.org/",
      category: "technology",
      subcategory: "Programming Resources",
      services: ["Coding lessons", "Programming practice", "Projects", "Learning resources"],
      tags: ["coding", "free education"]
    },
    {
      id: "google-developers",
      name: "Google for Developers",
      description: "Google's developer portal containing documentation, tools and resources for building applications and services using Google technologies.",
      url: "https://developers.google.com/",
      category: "technology",
      subcategory: "Developer Platforms",
      services: ["Developer documentation", "APIs", "Development tools", "Technical guides"],
      tags: ["Google", "developers", "technology"]
    },
    {
      id: "cloudflare",
      name: "Cloudflare",
      description: "Internet infrastructure company providing website security, performance, DNS and network services.",
      url: "https://www.cloudflare.com/",
      category: "technology",
      subcategory: "Cybersecurity",
      services: ["Website security", "DNS", "CDN", "Network services"],
      tags: ["internet", "security", "web infrastructure"]
    },
    {
      id: "canva",
      name: "Canva",
      description: "Online visual design platform for creating presentations, graphics, documents, posters and other visual content.",
      url: "https://www.canva.com/",
      category: "technology",
      subcategory: "Software & Applications",
      services: ["Graphic design", "Presentations", "Documents", "Visual content"],
      tags: ["design", "creative tools"]
    },
    {
      id: "google-translate",
      name: "Google Translate",
      description: "Translation service for translating text and supported content between multiple languages.",
      url: "https://translate.google.com/",
      category: "technology",
      subcategory: "Software & Applications",
      services: ["Text translation", "Language translation", "Translation tools"],
      tags: ["translation", "languages"]
    },

    /* ========== TRAVEL & BOOKING ========== */

    {
      id: "booking-com",
      name: "Booking.com",
      description: "Travel booking platform for finding accommodation and other travel-related options in supported destinations.",
      url: "https://www.booking.com/",
      category: "travel",
      subcategory: "Hotels & Accommodation",
      services: ["Hotels", "Accommodation", "Travel reservations"],
      tags: ["travel", "hotels", "booking"]
    },
    {
      id: "airbnb",
      name: "Airbnb",
      description: "Accommodation and travel experiences platform connecting guests with hosts in supported locations.",
      url: "https://www.airbnb.com/",
      category: "travel",
      subcategory: "Hotels & Accommodation",
      services: ["Holiday rentals", "Accommodation", "Experiences"],
      tags: ["travel", "accommodation"]
    },
    {
      id: "skyscanner",
      name: "Skyscanner",
      description: "Travel search platform for comparing flight options, hotels and car rental offers.",
      url: "https://www.skyscanner.net/",
      category: "travel",
      subcategory: "Flights",
      services: ["Flight search", "Hotel search", "Car rental comparison"],
      tags: ["travel", "flights"]
    },
    {
      id: "tripadvisor",
      name: "Tripadvisor",
      description: "Travel information platform featuring traveller reviews, destination information, attractions and accommodation discovery.",
      url: "https://www.tripadvisor.com/",
      category: "travel",
      subcategory: "Travel Guides",
      services: ["Travel reviews", "Attractions", "Restaurants", "Hotels"],
      tags: ["travel", "reviews", "tourism"]
    },
    {
      id: "expedia",
      name: "Expedia",
      description: "Online travel platform offering travel search and booking options for flights, hotels and holiday packages.",
      url: "https://www.expedia.com/",
      category: "travel",
      subcategory: "Travel Agencies",
      services: ["Flights", "Hotels", "Holiday packages", "Travel planning"],
      tags: ["travel", "booking"]
    },

    /* ========== FINANCE & PAYMENTS ========== */

    {
      id: "paypal",
      name: "PayPal",
      description: "Digital payments service used for supported online payments, money transfers and merchant payment processing.",
      url: "https://www.paypal.com/",
      category: "finance",
      subcategory: "Payment Gateways",
      services: ["Online payments", "Merchant payments", "Money transfers"],
      tags: ["payments", "finance"]
    },
    {
      id: "wise",
      name: "Wise",
      description: "International financial services platform offering supported cross-border transfers and multi-currency account services.",
      url: "https://wise.com/",
      category: "finance",
      subcategory: "Money Transfers",
      services: ["International transfers", "Currency services", "Account services"],
      tags: ["international finance", "transfers"]
    },
    {
      id: "stripe",
      name: "Stripe",
      description: "Financial technology platform providing payment processing and related financial tools for businesses.",
      url: "https://stripe.com/",
      category: "finance",
      subcategory: "Payment Gateways",
      services: ["Payment processing", "Online checkout", "Business payment tools"],
      tags: ["payments", "business", "fintech"]
    },
    {
      id: "western-union",
      name: "Western Union",
      description: "International money transfer company providing supported money transfer and payment services.",
      url: "https://www.westernunion.com/",
      category: "finance",
      subcategory: "Money Transfers",
      services: ["Money transfers", "International remittances", "Payment services"],
      tags: ["money transfer", "finance"]
    },

    /* ========== ENTERTAINMENT & MEDIA ========== */

    {
      id: "youtube",
      name: "YouTube",
      description: "Video-sharing platform for watching, publishing and discovering videos, educational content, music and entertainment.",
      url: "https://www.youtube.com/",
      category: "entertainment",
      subcategory: "Video Platforms",
      services: ["Video streaming", "Video publishing", "Educational videos", "Creator channels"],
      tags: ["video", "entertainment"]
    },
    {
      id: "netflix",
      name: "Netflix",
      description: "Subscription entertainment service offering films, series, documentaries and other video content in supported regions.",
      url: "https://www.netflix.com/",
      category: "entertainment",
      subcategory: "Movies & TV",
      services: ["Movies", "Series", "Documentaries", "Streaming"],
      tags: ["streaming", "entertainment"]
    },
    {
      id: "spotify",
      name: "Spotify",
      description: "Audio streaming platform offering music, podcasts and other audio content in supported markets.",
      url: "https://www.spotify.com/",
      category: "entertainment",
      subcategory: "Music Platforms",
      services: ["Music streaming", "Podcasts", "Audio discovery"],
      tags: ["music", "audio"]
    },
    {
      id: "twitch",
      name: "Twitch",
      description: "Live streaming platform featuring gaming broadcasts, creative streams and other live content.",
      url: "https://www.twitch.tv/",
      category: "entertainment",
      subcategory: "Gaming",
      services: ["Live streaming", "Gaming broadcasts", "Creator channels"],
      tags: ["gaming", "streaming"]
    },
    {
      id: "imdb",
      name: "IMDb",
      description: "Entertainment information database featuring movie, television and celebrity information, credits and ratings.",
      url: "https://www.imdb.com/",
      category: "entertainment",
      subcategory: "Movies & TV",
      services: ["Movie information", "TV information", "Cast details", "Ratings"],
      tags: ["movies", "television", "entertainment"]
    },
    {
      id: "crunchyroll",
      name: "Crunchyroll",
      description: "Anime-focused entertainment platform offering anime streaming and related entertainment information in supported regions.",
      url: "https://www.crunchyroll.com/",
      category: "entertainment",
      subcategory: "Anime & Animation",
      services: ["Anime streaming", "Anime discovery", "Related entertainment"],
      tags: ["anime", "streaming"]
    },

    /* ========== SOCIAL & COMMUNICATION ========== */

    {
      id: "whatsapp",
      name: "WhatsApp",
      description: "Messaging service offering supported text messaging, voice and video calls, group communication and media sharing.",
      url: "https://www.whatsapp.com/",
      category: "social",
      subcategory: "Messaging",
      services: ["Messaging", "Voice calls", "Video calls", "Group chats"],
      tags: ["communication", "messaging"]
    },
    {
      id: "telegram",
      name: "Telegram",
      description: "Messaging platform offering chats, groups, channels and file sharing features.",
      url: "https://telegram.org/",
      category: "social",
      subcategory: "Messaging",
      services: ["Messaging", "Groups", "Channels", "File sharing"],
      tags: ["communication", "messaging"]
    },
    {
      id: "discord",
      name: "Discord",
      description: "Communication platform built around communities, servers, text channels and voice communication.",
      url: "https://discord.com/",
      category: "social",
      subcategory: "Online Communities",
      services: ["Community servers", "Text chat", "Voice chat", "Video communication"],
      tags: ["communities", "communication"]
    },
    {
      id: "zoom",
      name: "Zoom",
      description: "Online communication platform offering video meetings, virtual collaboration and related workplace tools.",
      url: "https://zoom.us/",
      category: "social",
      subcategory: "Video Calling",
      services: ["Video meetings", "Online calls", "Team collaboration"],
      tags: ["video calls", "meetings"]
    },
    {
      id: "gmail",
      name: "Gmail",
      description: "Google email service for sending, receiving and organising email communications.",
      url: "https://mail.google.com/",
      category: "social",
      subcategory: "Email Services",
      services: ["Email", "Inbox management", "Email organisation"],
      tags: ["email", "communication"]
    },

    /* ========== EVERYDAY ONLINE SERVICES ========== */

    {
      id: "google-maps",
      name: "Google Maps",
      description: "Mapping and navigation service for exploring locations, finding places and viewing route information.",
      url: "https://maps.google.com/",
      category: "everyday",
      subcategory: "Maps & Navigation",
      services: ["Maps", "Navigation", "Place discovery", "Route information"],
      tags: ["maps", "navigation"]
    },
    {
      id: "dropbox",
      name: "Dropbox",
      description: "Cloud storage and file collaboration platform for storing, sharing and managing digital files.",
      url: "https://www.dropbox.com/",
      category: "everyday",
      subcategory: "Document Services",
      services: ["Cloud storage", "File sharing", "File collaboration"],
      tags: ["cloud", "files", "productivity"]
    },
    {
      id: "docusign",
      name: "DocuSign",
      description: "Electronic agreement platform providing tools for preparing, sending and signing documents online.",
      url: "https://www.docusign.com/",
      category: "everyday",
      subcategory: "Document Services",
      services: ["Electronic signatures", "Document workflows", "Agreement management"],
      tags: ["documents", "electronic signatures"]
    }

  ];

  let added = 0;
  let skipped = 0;

  websites.forEach(function (website) {
    const record = {
      ...website,

      logo: null,
      logoSource: "official_favicon_pending",
      images: [],

      countryAvailability: [],
      availabilityNote: "Country-specific availability has not yet been verified.",

      app: {
        android: null,
        ios: null
      },

      verification: {
        status: "not_checked",
        lastChecked: null,
        notes: "Official domain recorded; country availability and link status require verification."
      }
    };

    if (DB.addWebsite(record)) {
      added++;
    } else {
      skipped++;
    }
  });

  console.log("VYRO Part 3 loaded.");
  console.log("New website records:", added);
  console.log("Skipped records:", skipped);
  console.log("Total global websites:", DB.websites.length);

})();



/* =========================================================
   VYRO GLOBAL DATABASE
   PART 4 — LOGOS, IMAGES & VERIFICATION SYSTEM
========================================================= */

(function () {
  "use strict";

  const DB = window.VYRO_GLOBAL_DATA;

  if (!DB) {
    console.error("VYRO: Global database not found.");
    return;
  }

  /* ---------- FIND WEBSITE ---------- */

  DB.getWebsite = function (id) {
    return DB.websites.find(function (website) {
      return website.id === id;
    }) || null;
  };

  /* ---------- SAFE URL CHECK ---------- */

  DB.isValidWebURL = function (value) {
    if (typeof value !== "string" || !value.trim()) {
      return false;
    }

    try {
      const parsed = new URL(value);

      return parsed.protocol === "https:" ||
             parsed.protocol === "http:";
    } catch (error) {
      return false;
    }
  };

  /* ---------- AUTOMATIC WEBSITE FAVICON ---------- */

  DB.getLogoURL = function (id) {
    const website = DB.getWebsite(id);

    if (!website || !DB.isValidWebURL(website.url)) {
      return null;
    }

    const domain = new URL(website.url).hostname;

    return "https://www.google.com/s2/favicons?domain=" +
      encodeURIComponent(domain) + "&sz=128";
  };

  /* ---------- CURATED WEBSITE IMAGES ---------- */

  DB.setWebsiteImages = function (id, images) {
    const website = DB.getWebsite(id);

    if (!website || !Array.isArray(images)) {
      return false;
    }

    const safeImages = images.filter(function (item) {
      return item &&
        typeof item === "object" &&
        DB.isValidWebURL(item.url) &&
        typeof item.alt === "string";
    });

    website.images = safeImages.map(function (item) {
      return {
        url: item.url,
        alt: item.alt,
        source: item.source || "not_specified"
      };
    });

    return true;
  };

  /* ---------- UPDATE OFFICIAL APP LINKS ---------- */

  DB.setAppLinks = function (id, appLinks) {
    const website = DB.getWebsite(id);

    if (!website || !appLinks || typeof appLinks !== "object") {
      return false;
    }

    website.app = {
      android: DB.isValidWebURL(appLinks.android)
        ? appLinks.android
        : null,

      ios: DB.isValidWebURL(appLinks.ios)
        ? appLinks.ios
        : null
    };

    return true;
  };

  /* ---------- COUNTRY AVAILABILITY ---------- */

  DB.setCountryAvailability = function (id, countryCodes, note) {
    const website = DB.getWebsite(id);

    if (!website || !Array.isArray(countryCodes)) {
      return false;
    }

    const validCodes = countryCodes.filter(function (code) {
      return typeof code === "string" &&
        /^[A-Z]{2}$/.test(code);
    });

    website.countryAvailability = [...new Set(validCodes)];

    website.availabilityNote =
      typeof note === "string"
        ? note
        : "Availability recorded; individual services may vary.";

    return true;
  };

  /* ---------- WEBSITE VERIFICATION ---------- */

  DB.setVerification = function (id, status, notes) {
    const website = DB.getWebsite(id);

    const allowedStatuses = [
      "verified",
      "temporarily_unavailable",
      "not_checked",
      "discontinued"
    ];

    if (!website || !allowedStatuses.includes(status)) {
      return false;
    }

    website.verification = {
      status: status,
      lastChecked: new Date().toISOString(),
      notes: typeof notes === "string" ? notes : ""
    };

    return true;
  };

  /* ---------- WEBSITE DESCRIPTION UPDATE ---------- */

  DB.updateWebsiteDetails = function (id, updates) {
    const website = DB.getWebsite(id);

    if (!website || !updates || typeof updates !== "object") {
      return false;
    }

    if (typeof updates.description === "string") {
      website.description = updates.description;
    }

    if (typeof updates.name === "string") {
      website.name = updates.name;
    }

    if (typeof updates.subcategory === "string") {
      website.subcategory = updates.subcategory;
    }

    if (Array.isArray(updates.services)) {
      website.services = updates.services.filter(function (item) {
        return typeof item === "string";
      });
    }

    return true;
  };

  /* ---------- WEBSITE CARD DATA ---------- */

  DB.getCardData = function (id) {
    const website = DB.getWebsite(id);

    if (!website) {
      return null;
    }

    return {
      id: website.id,
      name: website.name,
      description: website.description,
      url: website.url,

      category: website.category,
      subcategory: website.subcategory,

      logo: website.logo || DB.getLogoURL(id),
      images: website.images || [],

      services: website.services || [],
      tags: website.tags || [],

      countryAvailability: website.countryAvailability || [],
      availabilityNote: website.availabilityNote || "",

      app: website.app || {
        android: null,
        ios: null
      },

      verification: website.verification || {
        status: "not_checked",
        lastChecked: null,
        notes: ""
      }
    };
  };

  /* ---------- SEARCH WEBSITES ---------- */

  DB.searchWebsites = function (query) {
    const searchTerm = String(query || "").trim().toLowerCase();

    if (!searchTerm) {
      return [];
    }

    return DB.websites.filter(function (website) {
      const searchableText = [
        website.name,
        website.description,
        website.category,
        website.subcategory,
        ...(website.services || []),
        ...(website.tags || [])
      ].join(" ").toLowerCase();

      return searchableText.includes(searchTerm);
    });
  };

  /* ---------- CATEGORY SUMMARY ---------- */

  DB.getCategorySummary = function () {
    return DB.categories.map(function (category) {
      const entries = DB.getByCategory(category.id);

      return {
        id: category.id,
        name: category.name,
        icon: category.icon,
        totalWebsites: entries.length
      };
    });
  };

  /* ---------- COUNTRY SUMMARY ---------- */

  DB.getCountrySummary = function (countryCode) {
    const entries = DB.getByCountry(countryCode);

    return {
      countryCode: countryCode,
      totalWebsites: entries.length,
      categories: [...new Set(entries.map(function (website) {
        return website.category;
      }))]
    };
  };

  console.log("VYRO Part 4 loaded.");
  console.log("Visual and verification helpers ready.");

})();


/* =========================================================
   VYRO GLOBAL DATABASE
   PART 5 — COUNTRY PORTAL CONNECTION SYSTEM
========================================================= */

(function () {
  "use strict";

  const DB = window.VYRO_GLOBAL_DATA;

  if (!DB) {
    console.error("VYRO: Global database not found.");
    return;
  }

  DB.countryProfiles = DB.countryProfiles || {};

  /* ---------- REGISTER COUNTRY ---------- */

  DB.registerCountry = function (country) {
    if (!country || typeof country !== "object") {
      return false;
    }

    const code = String(country.code || "").toUpperCase();

    if (!/^[A-Z]{2}$/.test(code) || !country.name) {
      console.warn("VYRO: Invalid country record:", country);
      return false;
    }

    DB.countryProfiles[code] = {
      code: code,
      name: country.name,
      flag: country.flag || "🌍",
      region: country.region || "",
      description: country.description || ""
    };

    return true;
  };

  /* ---------- SYNC EXISTING COUNTRY DATABASE ---------- */

  DB.syncCountryDatabase = function () {
    const countries = window.VYRO_COUNTRIES || {};
    let synced = 0;
    let skipped = 0;

    Object.keys(countries).forEach(function (countryName) {
      const country = countries[countryName];

      if (!country || typeof country !== "object") {
        skipped++;
        return;
      }

      const success = DB.registerCountry({
        name: country.name || countryName,
        code: country.code,
        flag: country.flag,
        region: country.region,
        description: country.description
      });

      if (success) {
        synced++;
      } else {
        skipped++;
      }
    });

    console.log("VYRO country sync complete.");
    console.log("Countries synced:", synced);
    console.log("Countries skipped:", skipped);

    return {
      synced: synced,
      skipped: skipped,
      total: Object.keys(DB.countryProfiles).length
    };
  };

  /* ---------- GET COUNTRY PROFILE ---------- */

  DB.getCountryProfile = function (countryCode) {
    const code = String(countryCode || "").toUpperCase();

    return DB.countryProfiles[code] || null;
  };

  /* ---------- ADD COUNTRY-SPECIFIC WEBSITE ---------- */

  DB.addLocalWebsite = function (countryCode, website) {
    const code = String(countryCode || "").toUpperCase();

    if (!DB.getCountryProfile(code)) {
      console.warn("VYRO: Country not registered:", code);
      return false;
    }

    if (!website || typeof website !== "object") {
      return false;
    }

    if (!website.id || !website.name || !website.url) {
      console.warn("VYRO: Local website needs id, name and URL.");
      return false;
    }

    if (!DB.isValidWebURL(website.url)) {
      console.warn("VYRO: Invalid website URL:", website.url);
      return false;
    }

    const record = {
      ...website,

      countryAvailability: [code],

      availabilityNote:
        website.availabilityNote ||
        "Listed specifically for this country; service details require verification.",

      logo: website.logo || null,
      images: Array.isArray(website.images) ? website.images : [],

      app: website.app || {
        android: null,
        ios: null
      },

      verification: website.verification || {
        status: "not_checked",
        lastChecked: null,
        notes: "Country-specific website record awaiting verification."
      }
    };

    return DB.addWebsite(record);
  };

  /* ---------- GET WEBSITES FOR COUNTRY ---------- */

  DB.getCountryWebsites = function (countryCode) {
    const code = String(countryCode || "").toUpperCase();

    if (!DB.getCountryProfile(code)) {
      return [];
    }

    return DB.getByCountry(code);
  };

  /* ---------- GET COUNTRY WEBSITES BY CATEGORY ---------- */

  DB.getCountryCategory = function (countryCode, categoryId) {
    return DB.getCountryWebsites(countryCode).filter(function (website) {
      return website.category === categoryId;
    });
  };

  /* ---------- GET COMPLETE COUNTRY PORTAL ---------- */

  DB.getCountryPortal = function (countryCode) {
    const code = String(countryCode || "").toUpperCase();
    const profile = DB.getCountryProfile(code);

    if (!profile) {
      return null;
    }

    const websites = DB.getCountryWebsites(code);

    const categoryResults = DB.categories.map(function (category) {
      const categoryWebsites = websites.filter(function (website) {
        return website.category === category.id;
      });

      return {
        id: category.id,
        name: category.name,
        icon: category.icon,
        totalWebsites: categoryWebsites.length,
        websites: categoryWebsites
      };
    });

    return {
      country: profile,
      totalWebsites: websites.length,
      categories: categoryResults
    };
  };

  /* ---------- GET ALL REGISTERED COUNTRIES ---------- */

  DB.getRegisteredCountries = function () {
    return Object.values(DB.countryProfiles).sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
  };

  /* ---------- COUNTRY AVAILABILITY CHECK ---------- */

  DB.isAvailableInCountry = function (websiteId, countryCode) {
    const website = DB.getWebsite(websiteId);
    const code = String(countryCode || "").toUpperCase();

    if (!website || !DB.getCountryProfile(code)) {
      return false;
    }

    return Array.isArray(website.countryAvailability) &&
      website.countryAvailability.includes(code);
  };

  /* ---------- SYNC ON SCRIPT LOAD ---------- */

  if (window.VYRO_COUNTRIES) {
    DB.syncCountryDatabase();
  } else {
    console.warn(
      "VYRO: country-data.js must load before global-data.js."
    );
  }

  console.log("VYRO Part 5 loaded.");
  console.log(
    "Registered country profiles:",
    Object.keys(DB.countryProfiles).length
  );

})();
/* =========================================================
   VYRO GLOBAL DATABASE
   PART 6 — INDIA COUNTRY WEBSITES
========================================================= */

(function () {
  "use strict";

  const DB = window.VYRO_GLOBAL_DATA;

  if (!DB) {
    console.error("VYRO: Global database not found.");
    return;
  }

  /* ---------- ENSURE INDIA PROFILE EXISTS ---------- */

  if (!DB.getCountryProfile("IN")) {
    DB.registerCountry({
      code: "IN",
      name: "India",
      flag: "🇮🇳",
      region: "Asia",
      description: "Official and country-specific online services for India."
    });
  }

  /* ---------- INDIA WEBSITE RECORDS ---------- */

  const indiaWebsites = [

    {
      id: "india-income-tax",
      name: "Income Tax e-Filing Portal",
      url: "https://www.incometax.gov.in/iec/foportal/",

      category: "government",
      subcategory: "Tax & Revenue",

      description:
        "Official Income Tax Department portal for income-tax e-filing, tax forms, refund-related services, e-verification and taxpayer information.",

      services: [
        "Income tax return e-filing",
        "Tax forms and online services",
        "Refund-related services",
        "Return e-verification",
        "Taxpayer information"
      ],

      official: true,

      verification: {
        status: "verified",
        lastChecked: "2026-12-27",
        notes: "Official Income Tax Department portal."
      }
    },

    {
      id: "india-gst",
      name: "GST Portal",
      url: "https://www.gst.gov.in/",

      category: "finance",
      subcategory: "Tax & Business Finance",

      description:
        "India's Goods and Services Tax online portal. Provides access to GST-related taxpayer services, registration information, returns and other GST facilities.",

      services: [
        "GST registration services",
        "GST return filing",
        "Taxpayer services",
        "GST information",
        "Online GST facilities"
      ],

      official: true,

      verification: {
        status: "verified",
        lastChecked: "2026-12-27",
        notes: "Government of India GST portal referenced by official government material."
      }
    },

    {
      id: "india-epfo",
      name: "EPFO",
      url: "https://www.epfindia.gov.in/",

      category: "government",
      subcategory: "Employment & Social Security",

      description:
        "Official Employees' Provident Fund Organisation website. Provides information and online-service access related to provident fund and employee social-security services.",

      services: [
        "Provident fund information",
        "Employee services",
        "Employer services",
        "EPFO online facilities",
        "Social security information"
      ],

      official: true,

      verification: {
        status: "verified",
        lastChecked: "2026-12-27",
        notes: "Official EPFO website referenced by government material."
      }
    }

  ];

  /* ---------- ADD WEBSITES TO INDIA ---------- */

  let added = 0;
  let skipped = 0;

  indiaWebsites.forEach(function (website) {

    const success = DB.addLocalWebsite("IN", website);

    if (success) {
      added++;
    } else {
      skipped++;
    }

  });

  /* ---------- INDIA DATABASE SUMMARY ---------- */

  const indiaPortal = DB.getCountryPortal("IN");

  console.log("VYRO PART 6 — INDIA DATA LOADED");

  console.log("New websites added:", added);
  console.log("Websites skipped:", skipped);

  console.log(
    "Total India websites:",
    indiaPortal ? indiaPortal.totalWebsites : 0
  );

  console.log(
    "India country profile:",
    DB.getCountryProfile("IN")
  );

  console.log("VYRO Part 6 loaded successfully.");

})();
