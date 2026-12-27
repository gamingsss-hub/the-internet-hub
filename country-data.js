
/* =====================================================
   VYRO WORLDWIDE COUNTRY DATABASE
   PART 1 — DATABASE FOUNDATION + INDIA
   Do not add closing code until the final part.
===================================================== */

window.VYRO_COUNTRIES = window.VYRO_COUNTRIES || {};

/* ---------- CATEGORY DEFINITIONS ---------- */

window.VYRO_CATEGORIES = [
  { id: "government", name: "Government & Citizen Services", icon: "🏛️" },
  { id: "jobs", name: "Jobs & Careers", icon: "💼" },
  { id: "shopping", name: "Shopping & Retail", icon: "🛍️" },
  { id: "education", name: "Education & Universities", icon: "🎓" },
  { id: "travel", name: "Travel & Booking", icon: "✈️" },
  { id: "finance", name: "Banking & Finance", icon: "💳" },
  { id: "healthcare", name: "Healthcare", icon: "🏥" },
  { id: "food", name: "Food & Delivery", icon: "🍔" },
  { id: "technology", name: "Technology", icon: "💻" },
  { id: "property", name: "Property & Real Estate", icon: "🏠" },
  { id: "transport", name: "Transport", icon: "🚆" },
  { id: "freelancing", name: "Freelancing & Remote Work", icon: "🌐" }
];

/* ---------- SHARED RESOURCE FORMAT ---------- */

/*
Every resource uses:
{
  name: "Website name",
  description: "What this website is used for",
  url: "Official website URL"
}
*/

/* =====================================================
   INDIA 🇮🇳
===================================================== */

window.VYRO_COUNTRIES["India"] = {
  name: "India",
  flag: "🇮🇳",
  code: "IN",
  region: "South Asia",
  description: "Explore India's official government services, careers, shopping, education, finance, travel and everyday websites.",

  resources: {

    government: [
      {
        name: "National Portal of India",
        description: "Central directory for Indian government information and public services.",
        url: "https://www.india.gov.in/"
      },
      {
        name: "MyGov India",
        description: "Government campaigns, citizen participation and public discussions.",
        url: "https://www.mygov.in/"
      },
      {
        name: "DigiLocker",
        description: "Access and manage supported digital documents and certificates.",
        url: "https://www.digilocker.gov.in/"
      },
      {
        name: "UIDAI",
        description: "Official Aadhaar information and services.",
        url: "https://uidai.gov.in/"
      },
      {
        name: "Passport Seva",
        description: "Indian passport information and application services.",
        url: "https://www.passportindia.gov.in/"
      },
      {
        name: "Income Tax India",
        description: "Official income tax information, e-filing and related services.",
        url: "https://www.incometax.gov.in/"
      },
      {
        name: "Election Commission of India",
        description: "Election information and voter-related services.",
        url: "https://www.eci.gov.in/"
      },
      {
        name: "Parivahan",
        description: "Driving licence and vehicle-related government services.",
        url: "https://parivahan.gov.in/"
      },
      {
        name: "EPFO",
        description: "Employees' Provident Fund information and services.",
        url: "https://www.epfindia.gov.in/"
      },
      {
        name: "ESIC",
        description: "Employee State Insurance information and services.",
        url: "https://www.esic.gov.in/"
      },
      {
        name: "National Scholarship Portal",
        description: "Government scholarship information and applications.",
        url: "https://scholarships.gov.in/"
      },
      {
        name: "UMANG",
        description: "Access supported central and state government services.",
        url: "https://web.umang.gov.in/"
      }
    ],

    jobs: [
      {
        name: "National Career Service",
        description: "Government employment services, career information and job search.",
        url: "https://www.ncs.gov.in/"
      },
      {
        name: "UPSC",
        description: "Civil services and other Union Public Service Commission examinations.",
        url: "https://upsc.gov.in/"
      },
      {
        name: "Staff Selection Commission",
        description: "Central government recruitment examinations and notifications.",
        url: "https://ssc.gov.in/"
      },
      {
        name: "Indian Railways Recruitment",
        description: "Official railway recruitment information and regional RRB links.",
        url: "https://indianrailways.gov.in/"
      },
      {
        name: "India Post",
        description: "Postal department recruitment and official notifications.",
        url: "https://www.indiapost.gov.in/"
      },
      {
        name: "Employment News",
        description: "Government recruitment advertisements and career information.",
        url: "https://employmentnews.gov.in/"
      },
      {
        name: "LinkedIn",
        description: "Professional networking, internships and job discovery.",
        url: "https://www.linkedin.com/"
      },
      {
        name: "Indeed India",
        description: "Search for jobs and explore career opportunities.",
        url: "https://in.indeed.com/"
      },
      {
        name: "Naukri",
        description: "Indian job search and recruitment platform.",
        url: "https://www.naukri.com/"
      }
    ],

    shopping: [
      {
        name: "Amazon India",
        description: "Online shopping across electronics, books, home and everyday categories.",
        url: "https://www.amazon.in/"
      },
      {
        name: "Flipkart",
        description: "Indian online shopping marketplace.",
        url: "https://www.flipkart.com/"
      },
      {
        name: "Myntra",
        description: "Fashion, clothing, footwear and accessories.",
        url: "https://www.myntra.com/"
      },
      {
        name: "AJIO",
        description: "Fashion and lifestyle shopping.",
        url: "https://www.ajio.com/"
      },
      {
        name: "Nykaa",
        description: "Beauty, skincare and personal-care shopping.",
        url: "https://www.nykaa.com/"
      },
      {
        name: "Tata CLiQ",
        description: "Fashion, electronics and lifestyle products.",
        url: "https://www.tatacliq.com/"
      },
      {
        name: "Croma",
        description: "Electronics and consumer technology shopping.",
        url: "https://www.croma.com/"
      },
      {
        name: "Reliance Digital",
        description: "Electronics, appliances and technology products.",
        url: "https://www.reliancedigital.in/"
      },
      {
        name: "IKEA India",
        description: "Furniture, home accessories and home inspiration.",
        url: "https://www.ikea.com/in/en/"
      }
    ],

    education: [
      {
        name: "SWAYAM",
        description: "Government-supported online learning courses.",
        url: "https://swayam.gov.in/"
      },
      {
        name: "National Digital Library of India",
        description: "Digital learning resources, books and academic materials.",
        url: "https://ndl.iitkgp.ac.in/"
      },
      {
        name: "University Grants Commission",
        description: "University information, higher education and official notices.",
        url: "https://www.ugc.gov.in/"
      },
      {
        name: "NTA",
        description: "National-level entrance examination information and updates.",
        url: "https://nta.ac.in/"
      },
      {
        name: "NCERT",
        description: "School education resources, textbooks and academic material.",
        url: "https://ncert.nic.in/"
      },
      {
        name: "ePathshala",
        description: "Digital textbooks and educational resources.",
        url: "https://epathshala.nic.in/"
      },
      {
        name: "IIT Delhi",
        description: "Official university website and academic programmes.",
        url: "https://home.iitd.ac.in/"
      },
      {
        name: "University of Delhi",
        description: "Admissions, courses and university information.",
        url: "https://www.du.ac.in/"
      },
      {
        name: "IGNOU",
        description: "Open and distance learning programmes.",
        url: "https://www.ignou.ac.in/"
      },
      {
        name: "Khan Academy",
        description: "Free learning resources across multiple subjects.",
        url: "https://www.khanacademy.org/"
      }
    ],

    travel: [
      {
        name: "IRCTC",
        description: "Official Indian Railways online ticket booking.",
        url: "https://www.irctc.co.in/"
      },
      {
        name: "IRCTC Tourism",
        description: "Railway tourism packages and travel services.",
        url: "https://www.irctctourism.com/"
      },
      {
        name: "MakeMyTrip",
        description: "Flights, hotels and holiday booking.",
        url: "https://www.makemytrip.com/"
      },
      {
        name: "Cleartrip",
        description: "Flight and hotel discovery and booking.",
        url: "https://www.cleartrip.com/"
      },
      {
        name: "RedBus",
        description: "Bus routes, schedules and ticket booking.",
        url: "https://www.redbus.in/"
      },
      {
        name: "Skyscanner",
        description: "Compare available flight options.",
        url: "https://www.skyscanner.co.in/"
      },
      {
        name: "Booking.com",
        description: "Hotel and accommodation search.",
        url: "https://www.booking.com/"
      },
      {
        name: "Incredible India",
        description: "Official tourism information and destinations in India.",
        url: "https://www.incredibleindia.gov.in/"
      }
    ],

    finance: [
      {
        name: "State Bank of India",
        description: "Official banking website and customer services.",
        url: "https://sbi.co.in/"
      },
      {
        name: "HDFC Bank",
        description: "Banking information and customer services.",
        url: "https://www.hdfcbank.com/"
      },
      {
        name: "ICICI Bank",
        description: "Banking and financial services.",
        url: "https://www.icicibank.com/"
      },
      {
        name: "Reserve Bank of India",
        description: "Central bank information, financial education and regulations.",
        url: "https://www.rbi.org.in/"
      },
      {
        name: "NPCI",
        description: "Information about India's retail payment systems.",
        url: "https://www.npci.org.in/"
      },
      {
        name: "PhonePe",
        description: "Digital payments platform.",
        url: "https://www.phonepe.com/"
      },
      {
        name: "Paytm",
        description: "Digital payments and supported financial services.",
        url: "https://paytm.com/"
      },
      {
        name: "Google Pay India",
        description: "Digital payments and supported payment services.",
        url: "https://pay.google.com/intl/en_in/about/"
      }
    ],

    healthcare: [
      {
        name: "National Health Portal",
        description: "Government health information and public health resources.",
        url: "https://www.nhp.gov.in/"
      },
      {
        name: "eSanjeevani",
        description: "Government telemedicine service information.",
        url: "https://esanjeevani.mohfw.gov.in/"
      },
      {
        name: "Ministry of Health",
        description: "Official health ministry information and announcements.",
        url: "https://mohfw.gov.in/"
      },
      {
        name: "Ayushman Bharat PM-JAY",
        description: "Official information about the national health assurance scheme.",
        url: "https://pmjay.gov.in/"
      },
      {
        name: "WHO India",
        description: "Public health information and WHO activities in India.",
        url: "https://www.who.int/india"
      }
    ],

    food: [
      {
        name: "Zomato",
        description: "Restaurant discovery and food delivery where available.",
        url: "https://www.zomato.com/"
      },
      {
        name: "Swiggy",
        description: "Food delivery and restaurant discovery.",
        url: "https://www.swiggy.com/"
      },
      {
        name: "Domino's India",
        description: "Restaurant menu and ordering.",
        url: "https://www.dominos.co.in/"
      },
      {
        name: "McDonald's India",
        description: "Menu, restaurant locations and ordering information.",
        url: "https://www.mcdonalds.com/in/en-in.html"
      }
    ],

    technology: [
      {
        name: "Reliance Jio",
        description: "Telecom, connectivity and digital services.",
        url: "https://www.jio.com/"
      },
      {
        name: "Airtel",
        description: "Telecom, broadband and digital services.",
        url: "https://www.airtel.in/"
      },
      {
        name: "BSNL",
        description: "Government-owned telecom services.",
        url: "https://www.bsnl.co.in/"
      },
      {
        name: "Digital India",
        description: "Government digital transformation initiatives.",
        url: "https://www.digitalindia.gov.in/"
      },
      {
        name: "MeitY",
        description: "Ministry of Electronics and Information Technology.",
        url: "https://www.meity.gov.in/"
      }
    ],

    property: [
      {
        name: "99acres",
        description: "Property listings and real estate discovery.",
        url: "https://www.99acres.com/"
      },
      {
        name: "Magicbricks",
        description: "Homes, rentals and property listings.",
        url: "https://www.magicbricks.com/"
      },
      {
        name: "Housing.com",
        description: "Residential property discovery and rentals.",
        url: "https://housing.com/"
      },
      {
        name: "NoBroker",
        description: "Property search and rental services.",
        url: "https://www.nobroker.in/"
      }
    ],

    transport: [
      {
        name: "Indian Railways",
        description: "Official railway information and services.",
        url: "https://indianrailways.gov.in/"
      },
      {
        name: "Delhi Metro",
        description: "Delhi Metro routes, fares and passenger information.",
        url: "https://delhimetrorail.com/"
      },
      {
        name: "FASTag / NHAI",
        description: "Highway and electronic toll collection information.",
        url: "https://nhai.gov.in/"
      },
      {
        name: "Ola",
        description: "Ride booking services where available.",
        url: "https://www.olacabs.com/"
      },
      {
        name: "Uber India",
        description: "Ride booking and mobility services.",
        url: "https://www.uber.com/in/en/"
      }
    ],

    freelancing: [
      {
        name: "Fiverr",
        description: "Freelance services and digital project marketplace.",
        url: "https://www.fiverr.com/"
      },
      {
        name: "Upwork",
        description: "Freelance projects and professional services.",
        url: "https://www.upwork.com/"
      },
      {
        name: "Freelancer",
        description: "Online freelance project marketplace.",
        url: "https://www.freelancer.com/"
      },
      {
        name: "Behance",
        description: "Creative portfolios and design community.",
        url: "https://www.behance.net/"
      },
      {
        name: "GitHub",
        description: "Code hosting, collaboration and open-source projects.",
        url: "https://github.com/"
      },
      {
        name: "LinkedIn",
        description: "Professional networking and career development.",
        url: "https://www.linkedin.com/"
      }
    ]

  }
};

/* ---------- PART 1 END ----------
   Continue the next part directly below this line.
   Do not add a closing bracket or script tag here.
---------------------------------- */

/* =====================================================
   VYRO WORLDWIDE COUNTRY DATABASE
   PART 2 — ASIA: SOUTH, EAST & SOUTHEAST ASIA
===================================================== */

/* ---------- PAKISTAN 🇵🇰 ---------- */

window.VYRO_COUNTRIES["Pakistan"] = {
  name: "Pakistan",
  flag: "🇵🇰",
  code: "PK",
  region: "South Asia",
  description: "Government, education, jobs, travel and everyday websites in Pakistan.",
  resources: {
    government: [
      ["Pakistan Government", "Official government information and services.", "https://www.pakistan.gov.pk/"],
      ["NADRA", "National identity registration and citizen services.", "https://www.nadra.gov.pk/"],
      ["Federal Board of Revenue", "Tax information and online services.", "https://www.fbr.gov.pk/"],
      ["National Database and Registration Authority", "Identity and registration services.", "https://id.nadra.gov.pk/"],
      ["Pakistan Citizen Portal", "Government complaint and feedback services.", "https://citizenportal.gov.pk/"],
      ["Election Commission", "Election information and voter services.", "https://www.ecp.gov.pk/"]
    ],
    jobs: [
      ["National Job Portal", "Government job listings and recruitment information.", "https://njp.gov.pk/"],
      ["FPSC", "Federal Public Service Commission examinations and recruitment.", "https://www.fpsc.gov.pk/"],
      ["Punjab Public Service Commission", "Punjab government recruitment information.", "https://www.ppsc.gop.pk/"],
      ["Sindh Public Service Commission", "Sindh government recruitment information.", "https://www.spsc.gov.pk/"],
      ["Rozee", "Private-sector job discovery platform.", "https://www.rozee.pk/"],
      ["LinkedIn", "Professional networking and job discovery.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Daraz Pakistan", "Online shopping marketplace.", "https://www.daraz.pk/"],
      ["PriceOye", "Electronics and mobile price discovery.", "https://priceoye.pk/"],
      ["Naheed", "Online grocery and retail shopping.", "https://www.naheed.pk/"]
    ],
    education: [
      ["Higher Education Commission", "Higher education policy and university information.", "https://www.hec.gov.pk/"],
      ["Virtual University of Pakistan", "Online and distance learning programmes.", "https://www.vu.edu.pk/"],
      ["Allama Iqbal Open University", "Distance education and academic programmes.", "https://www.aiou.edu.pk/"],
      ["Federal Board", "School examination and education information.", "https://www.fbise.edu.pk/"],
      ["National Testing Service", "Testing and assessment information.", "https://www.nts.org.pk/"]
    ],
    travel: [
      ["Pakistan Tourism", "Tourism information and travel destinations.", "https://tourism.gov.pk/"],
      ["Pakistan International Airlines", "Airline information and flight services.", "https://www.piac.com.pk/"],
      ["Bookme", "Travel and activity booking platform.", "https://bookme.pk/"]
    ],
    finance: [
      ["State Bank of Pakistan", "Central banking and financial information.", "https://www.sbp.org.pk/"],
      ["National Bank of Pakistan", "Banking products and services.", "https://www.nbp.com.pk/"],
      ["Meezan Bank", "Islamic banking services.", "https://www.meezanbank.com/"],
      ["JazzCash", "Digital payments and financial services.", "https://www.jazzcash.com.pk/"],
      ["Easypaisa", "Digital payments and money transfer services.", "https://easypaisa.com.pk/"]
    ],
    healthcare: [
      ["Ministry of National Health Services", "National health policy and public information.", "https://www.nhsrc.gov.pk/"],
      ["WHO Pakistan", "Public health information and programmes.", "https://www.who.int/countries/pak"]
    ],
    food: [
      ["Foodpanda Pakistan", "Restaurant discovery and food delivery.", "https://www.foodpanda.pk/"],
      ["Cheezious", "Restaurant menu and ordering information.", "https://cheezious.com/"]
    ],
    technology: [
      ["Pakistan Telecommunication Authority", "Telecom regulation and consumer information.", "https://www.pta.gov.pk/"],
      ["Jazz", "Telecommunications and digital services.", "https://jazz.com.pk/"],
      ["Zong", "Mobile network and connectivity services.", "https://www.zong.com.pk/"]
    ],
    property: [
      ["Zameen", "Property listings and real estate discovery.", "https://www.zameen.com/"],
      ["Graana", "Property search and real estate information.", "https://www.graana.com/"]
    ],
    transport: [
      ["Pakistan Railways", "Railway information and passenger services.", "https://www.pakrail.gov.pk/"],
      ["Daewoo Express", "Intercity bus services and booking information.", "https://daewoo.com.pk/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["Freelancer", "Online freelance projects.", "https://www.freelancer.com/"]
    ]
  }
};

/* ---------- BANGLADESH 🇧🇩 ---------- */

window.VYRO_COUNTRIES["Bangladesh"] = {
  name: "Bangladesh",
  flag: "🇧🇩",
  code: "BD",
  region: "South Asia",
  description: "Official services, education, employment, shopping and travel resources in Bangladesh.",
  resources: {
    government: [
      ["Bangladesh National Portal", "Central directory of government information and services.", "https://bangladesh.gov.bd/"],
      ["National Identity Wing", "National identity card information and services.", "https://www.nidw.gov.bd/"],
      ["e-Passport Bangladesh", "Passport application and information.", "https://www.epassport.gov.bd/"],
      ["National Board of Revenue", "Tax and revenue information.", "https://nbr.gov.bd/"],
      ["Election Commission", "Election and voter information.", "https://www.ecs.gov.bd/"]
    ],
    jobs: [
      ["Bangladesh Public Service Commission", "Public service examinations and recruitment.", "https://bpsc.gov.bd/"],
      ["Teletalk Jobs", "Government recruitment application services.", "https://alljobs.teletalk.com.bd/"],
      ["Bdjobs", "Private-sector job search platform.", "https://www.bdjobs.com/"],
      ["LinkedIn", "Professional networking and career opportunities.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Daraz Bangladesh", "Online shopping marketplace.", "https://www.daraz.com.bd/"],
      ["Pickaboo", "Electronics and technology shopping.", "https://www.pickaboo.com/"],
      ["Chaldal", "Online grocery shopping.", "https://chaldal.com/"]
    ],
    education: [
      ["University Grants Commission", "Higher education and university information.", "https://ugc.gov.bd/"],
      ["Education Board Bangladesh", "Public examination and education information.", "https://www.educationboard.gov.bd/"],
      ["National University", "Affiliated college and academic information.", "https://www.nu.ac.bd/"],
      ["Bangladesh Open University", "Open and distance learning programmes.", "https://bou.ac.bd/"],
      ["Shikkhok Batayon", "Digital education resources for teachers.", "https://www.teachers.gov.bd/"]
    ],
    travel: [
      ["Bangladesh Tourism Board", "Tourism information and destinations.", "https://tourismboard.gov.bd/"],
      ["Biman Bangladesh Airlines", "National airline and flight information.", "https://www.biman-airlines.com/"],
      ["Bangladesh Railway", "Railway information and ticket services.", "https://railway.gov.bd/"]
    ],
    finance: [
      ["Bangladesh Bank", "Central banking and financial information.", "https://www.bb.org.bd/"],
      ["Sonali Bank", "Banking services and information.", "https://www.sonalibank.com.bd/"],
      ["bKash", "Digital payments and mobile financial services.", "https://www.bkash.com/"],
      ["Nagad", "Digital financial services.", "https://nagad.com.bd/"]
    ],
    healthcare: [
      ["Ministry of Health", "National health information and services.", "https://mohfw.gov.bd/"],
      ["Directorate General of Health Services", "Public health services and information.", "https://dghs.gov.bd/"],
      ["WHO Bangladesh", "Public health information and programmes.", "https://www.who.int/countries/bgd"]
    ],
    food: [
      ["Foodpanda Bangladesh", "Restaurant discovery and food delivery.", "https://www.foodpanda.com.bd/"],
      ["HungryNaki", "Food delivery service information.", "https://hungrynaki.com/"]
    ],
    technology: [
      ["Bangladesh Hi-Tech Park Authority", "Technology parks and innovation information.", "https://bhtpa.gov.bd/"],
      ["BTRC", "Telecommunications regulation and information.", "https://btrc.gov.bd/"],
      ["Grameenphone", "Mobile connectivity and digital services.", "https://www.grameenphone.com/"]
    ],
    property: [
      ["Bproperty", "Property listings and real estate discovery.", "https://www.bproperty.com/"],
      ["Bikroy", "Classified listings including property.", "https://bikroy.com/"]
    ],
    transport: [
      ["Bangladesh Road Transport Authority", "Vehicle registration and driving licence information.", "https://brta.gov.bd/"],
      ["Bangladesh Railway", "Railway routes and passenger information.", "https://railway.gov.bd/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance work and project discovery.", "https://www.upwork.com/"],
      ["Freelancer", "Online freelance projects.", "https://www.freelancer.com/"]
    ]
  }
};

/* ---------- NEPAL 🇳🇵 ---------- */

window.VYRO_COUNTRIES["Nepal"] = {
  name: "Nepal",
  flag: "🇳🇵",
  code: "NP",
  region: "South Asia",
  description: "Government portals, education, jobs, travel and local services in Nepal.",
  resources: {
    government: [
      ["Nepal Government", "Official government information and services.", "https://nepal.gov.np/"],
      ["Department of Passport", "Passport services and information.", "https://nepalpassport.gov.np/"],
      ["Department of National ID", "National identity information and services.", "https://donidcr.gov.np/"],
      ["Inland Revenue Department", "Tax information and online services.", "https://ird.gov.np/"],
      ["Election Commission Nepal", "Election information and voter services.", "https://election.gov.np/"]
    ],
    jobs: [
      ["Public Service Commission", "Government recruitment and public service examinations.", "https://psc.gov.np/"],
      ["Ministry of Labour", "Labour and employment information.", "https://moless.gov.np/"],
      ["Merojob", "Private-sector job search platform.", "https://merojob.com/"],
      ["JobsNepal", "Job listings and career discovery.", "https://www.jobsnepal.com/"]
    ],
    shopping: [
      ["Daraz Nepal", "Online shopping marketplace.", "https://www.daraz.com.np/"],
      ["Sastodeal", "Online retail and shopping platform.", "https://www.sastodeal.com/"],
      ["Foodmandu", "Food and local delivery platform.", "https://foodmandu.com/"]
    ],
    education: [
      ["Tribhuvan University", "University programmes and academic information.", "https://tu.edu.np/"],
      ["Kathmandu University", "Courses, admissions and research.", "https://ku.edu.np/"],
      ["University Grants Commission Nepal", "Higher education and university information.", "https://ugcnepal.edu.np/"],
      ["National Examination Board", "School examination information.", "https://neb.gov.np/"],
      ["Open Learning Exchange Nepal", "Digital education resources.", "https://olenepal.org/"]
    ],
    travel: [
      ["Nepal Tourism Board", "Tourism information and travel destinations.", "https://ntb.gov.np/"],
      ["Nepal Airlines", "National airline information and booking.", "https://www.nepalairlines.com.np/"],
      ["Buddha Air", "Domestic and international flight information.", "https://www.buddhaair.com/"],
      ["Yatra", "Travel discovery and booking services.", "https://www.yatra.com/"]
    ],
    finance: [
      ["Nepal Rastra Bank", "Central banking and financial information.", "https://www.nrb.org.np/"],
      ["Nepal Bank", "Banking services and information.", "https://nepalbank.com.np/"],
      ["Nabil Bank", "Banking products and customer services.", "https://www.nabilbank.com/"],
      ["eSewa", "Digital wallet and payment services.", "https://esewa.com.np/"],
      ["Khalti", "Digital wallet and payment platform.", "https://khalti.com/"]
    ],
    healthcare: [
      ["Ministry of Health and Population", "National health information and policy.", "https://mohp.gov.np/"],
      ["Department of Health Services", "Public health programmes and services.", "https://dohs.gov.np/"],
      ["WHO Nepal", "Public health information and programmes.", "https://www.who.int/countries/npl"]
    ],
    food: [
      ["Foodmandu", "Restaurant discovery and food delivery.", "https://foodmandu.com/"],
      ["Bhoj Deals", "Food and local service discovery.", "https://bhojdeals.com/"]
    ],
    technology: [
      ["Nepal Telecommunications Authority", "Telecom regulation and consumer information.", "https://nta.gov.np/"],
      ["Nepal Telecom", "Telecom and connectivity services.", "https://www.ntc.net.np/"],
      ["Ncell", "Mobile network and digital services.", "https://www.ncell.com.np/"]
    ],
    property: [
      ["Gharbazar", "Property listings and real estate discovery.", "https://www.gharbazar.com/"],
      ["Hamrobazar", "Classified listings and local marketplace.", "https://hamrobazaar.com/"]
    ],
    transport: [
      ["Department of Transport Management", "Vehicle and transport administration.", "https://www.dotm.gov.np/"],
      ["Nepal Railways", "Railway information and updates.", "https://nepalrailway.com.np/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Code hosting and collaboration.", "https://github.com/"]
    ]
  }
};

/* ---------- BHUTAN 🇧🇹 ---------- */

window.VYRO_COUNTRIES["Bhutan"] = {
  name: "Bhutan",
  flag: "🇧🇹",
  code: "BT",
  region: "South Asia",
  description: "Official government, education, travel and public-service websites in Bhutan.",
  resources: {
    government: [
      ["Bhutan Government", "Official government portal and public information.", "https://www.gov.bt/"],
      ["National Land Commission", "Land administration and related information.", "https://www.nlcs.gov.bt/"],
      ["Department of Immigration", "Immigration and travel information.", "https://www.doi.gov.bt/"],
      ["Department of Revenue and Customs", "Tax and customs information.", "https://www.drc.gov.bt/"]
    ],
    jobs: [
      ["Royal Civil Service Commission", "Civil service recruitment and career information.", "https://www.rcsc.gov.bt/"],
      ["Ministry of Industry, Commerce and Employment", "Employment and industry information.", "https://www.moice.gov.bt/"]
    ],
    shopping: [
      ["Druk Ride", "Local mobility and service information.", "https://drukride.com/"]
    ],
    education: [
      ["Royal University of Bhutan", "University programmes and academic information.", "https://www.rub.edu.bt/"],
      ["Ministry of Education and Skills Development", "Education policy and school information.", "https://education.gov.bt/"],
      ["Bhutan Qualifications and Professionals Certification Authority", "Qualifications and certification information.", "https://www.bqpca.gov.bt/"]
    ],
    travel: [
      ["Department of Tourism", "Official tourism information and travel guidance.", "https://www.tourism.gov.bt/"],
      ["Drukair", "Bhutan's national airline and flight information.", "https://drukair.com.bt/"],
      ["Bhutan Airlines", "Airline information and flight services.", "https://www.bhutanairlines.bt/"]
    ],
    finance: [
      ["Royal Monetary Authority", "Central banking and financial information.", "https://www.rma.org.bt/"],
      ["Bank of Bhutan", "Banking products and customer services.", "https://www.bob.bt/"],
      ["Bhutan National Bank", "Banking services and information.", "https://bnb.bt/"]
    ],
    healthcare: [
      ["Ministry of Health", "National health information and public services.", "https://www.moh.gov.bt/"],
      ["WHO Bhutan", "Public health information and programmes.", "https://www.who.int/countries/btn"]
    ],
    food: [],
    technology: [
      ["Bhutan Telecom", "Telecommunications and connectivity services.", "https://www.bt.bt/"],
      ["Department of Information Technology and Telecom", "Government digital technology information.", "https://www.dit.gov.bt/"]
    ],
    property: [
      ["National Land Commission", "Official land administration information.", "https://www.nlcs.gov.bt/"]
    ],
    transport: [
      ["Road Safety and Transport Authority", "Vehicle and road transport information.", "https://www.rsta.gov.bt/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance projects and professional services.", "https://www.upwork.com/"],
      ["GitHub", "Code hosting and collaboration.", "https://github.com/"]
    ]
  }
};

/* ---------- SRI LANKA 🇱🇰 ---------- */

window.VYRO_COUNTRIES["Sri Lanka"] = {
  name: "Sri Lanka",
  flag: "🇱🇰",
  code: "LK",
  region: "South Asia",
  description: "Sri Lankan government services, education, jobs, shopping and travel resources.",
  resources: {
    government: [
      ["Government of Sri Lanka", "Central government information and services.", "https://www.gov.lk/"],
      ["Department of Immigration and Emigration", "Passport, visa and immigration services.", "https://www.immigration.gov.lk/"],
      ["Department of Registration of Persons", "National identity card information.", "https://www.drp.gov.lk/"],
      ["Inland Revenue Department", "Tax information and services.", "https://www.ird.gov.lk/"],
      ["Election Commission", "Election information and services.", "https://elections.gov.lk/"]
    ],
    jobs: [
      ["Public Service Commission", "Public-sector recruitment and service information.", "https://psc.gov.lk/"],
      ["Department of Labour", "Labour rights and employment information.", "https://labourdept.gov.lk/"],
      ["TopJobs", "Private-sector job discovery.", "https://www.topjobs.lk/"],
      ["LinkedIn", "Professional networking and job search.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Daraz Sri Lanka", "Online shopping marketplace.", "https://www.daraz.lk/"],
      ["Kapruka", "Online shopping and gift delivery.", "https://www.kapruka.com/"],
      ["Keells", "Grocery and supermarket services.", "https://www.keellssuper.com/"]
    ],
    education: [
      ["University Grants Commission", "University admissions and higher education information.", "https://www.ugc.ac.lk/"],
      ["University of Colombo", "University courses and academic information.", "https://cmb.ac.lk/"],
      ["University of Moratuwa", "Higher education and research programmes.", "https://uom.lk/"],
      ["Department of Examinations", "Public examination information.", "https://www.doenets.lk/"],
      ["Open University of Sri Lanka", "Open and distance learning programmes.", "https://ou.ac.lk/"]
    ],
    travel: [
      ["Sri Lanka Tourism", "Official tourism information and destinations.", "https://www.srilanka.travel/"],
      ["SriLankan Airlines", "National airline and flight services.", "https://www.srilankan.com/"],
      ["Sri Lanka Railways", "Railway information and passenger services.", "https://www.railway.gov.lk/"],
      ["PickMe", "Local ride and delivery services.", "https://pickme.lk/"]
    ],
    finance: [
      ["Central Bank of Sri Lanka", "Central banking and financial information.", "https://www.cbsl.gov.lk/"],
      ["Bank of Ceylon", "Banking services and information.", "https://www.boc.lk/"],
      ["Commercial Bank", "Banking and financial services.", "https://www.combank.lk/"],
      ["People's Bank", "Banking products and customer services.", "https://www.peoplesbank.lk/"]
    ],
    healthcare: [
      ["Ministry of Health", "National health policy and public information.", "https://www.health.gov.lk/"],
      ["National Hospital of Sri Lanka", "Hospital services and patient information.", "https://www.nhsl.health.gov.lk/"],
      ["WHO Sri Lanka", "Public health information and programmes.", "https://www.who.int/countries/lka"]
    ],
    food: [
      ["PickMe Food", "Restaurant discovery and food delivery.", "https://pickme.lk/"],
      ["Uber Eats", "Food delivery where available.", "https://www.ubereats.com/"]
    ],
    technology: [
      ["Telecommunications Regulatory Commission", "Telecom regulation and consumer information.", "https://www.trc.gov.lk/"],
      ["Dialog", "Mobile, broadband and digital services.", "https://www.dialog.lk/"],
      ["SLT-MOBITEL", "Telecommunications and connectivity services.", "https://www.slt.lk/"]
    ],
    property: [
      ["LankaPropertyWeb", "Property listings and real estate discovery.", "https://www.lankapropertyweb.com/"],
      ["House.lk", "Property search and real estate listings.", "https://house.lk/"]
    ],
    transport: [
      ["Sri Lanka Transport Board", "Public bus transport information.", "https://www.sltb.lk/"],
      ["Department of Motor Traffic", "Vehicle registration and driving licence services.", "https://dmt.gov.lk/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["Freelancer", "Online freelance projects.", "https://www.freelancer.com/"]
    ]
  }
};

/* ---------- MALDIVES 🇲🇻 ---------- */

window.VYRO_COUNTRIES["Maldives"] = {
  name: "Maldives",
  flag: "🇲🇻",
  code: "MV",
  region: "South Asia",
  description: "Government, tourism, education, finance and public-service websites in the Maldives.",
  resources: {
    government: [
      ["Maldives Government", "Official government information and services.", "https://www.gov.mv/"],
      ["Department of Immigration", "Immigration and passport information.", "https://immigration.gov.mv/"],
      ["Maldives Inland Revenue Authority", "Tax information and services.", "https://www.mira.gov.mv/"],
      ["Elections Commission", "Election information and voter services.", "https://www.elections.gov.mv/"]
    ],
    jobs: [
      ["Civil Service Commission", "Civil service recruitment and employment information.", "https://www.csc.gov.mv/"],
      ["Jobs Maldives", "Employment and career discovery.", "https://www.jobsmaldives.com/"]
    ],
    shopping: [
      ["Ooredoo Maldives", "Telecom and digital services.", "https://www.ooredoo.mv/"]
    ],
    education: [
      ["Maldives National University", "University programmes and admissions.", "https://mnu.edu.mv/"],
      ["Ministry of Education", "School education and national education information.", "https://education.gov.mv/"],
      ["Maldives Qualifications Authority", "Academic qualifications and accreditation information.", "https://mqa.gov.mv/"]
    ],
    travel: [
      ["Visit Maldives", "Official tourism information and destination discovery.", "https://visitmaldives.com/"],
      ["Maldivian", "Domestic and international airline information.", "https://maldivian.aero/"],
      ["Trans Maldivian Airways", "Seaplane transport and travel information.", "https://www.transmaldivian.com/"]
    ],
    finance: [
      ["Maldives Monetary Authority", "Central banking and financial information.", "https://www.mma.gov.mv/"],
      ["Bank of Maldives", "Banking services and customer information.", "https://www.bankofmaldives.com.mv/"],
      ["Maldives Islamic Bank", "Islamic banking services.", "https://www.mib.com.mv/"]
    ],
    healthcare: [
      ["Ministry of Health", "National health information and services.", "https://health.gov.mv/"],
      ["WHO Maldives", "Public health information and programmes.", "https://www.who.int/countries/mdv"]
    ],
    food: [],
    technology: [
      ["Communications Authority of Maldives", "Telecom regulation and digital communications.", "https://www.cam.gov.mv/"],
      ["Dhiraagu", "Telecommunications and digital services.", "https://www.dhiraagu.com.mv/"]
    ],
    property: [
      ["Housing Development Corporation", "Housing and development information.", "https://hdc.com.mv/"]
    ],
    transport: [
      ["Maldives Transport and Contracting Company", "Transport, ferry and mobility information.", "https://www.mtcc.com.mv/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- CHINA 🇨🇳 ---------- */

window.VYRO_COUNTRIES["China"] = {
  name: "China",
  flag: "🇨🇳",
  code: "CN",
  region: "East Asia",
  description: "Official Chinese government, education, travel, shopping and digital service websites.",
  resources: {
    government: [
      ["Chinese Government", "Central government information and official announcements.", "https://english.www.gov.cn/"],
      ["National Immigration Administration", "Immigration and entry-exit information.", "https://en.nia.gov.cn/"],
      ["State Taxation Administration", "Tax policy and administration information.", "https://www.chinatax.gov.cn/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://www.mfa.gov.cn/eng/"]
    ],
    jobs: [
      ["China International Talent Exchange", "International talent and employment information.", "https://www.ciic.com.cn/"],
      ["51job", "Employment and recruitment platform.", "https://www.51job.com/"],
      ["Zhaopin", "Job search and recruitment platform.", "https://www.zhaopin.com/"],
      ["LinkedIn", "Professional networking and career discovery.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Alibaba", "Global business-to-business marketplace.", "https://www.alibaba.com/"],
      ["AliExpress", "International online shopping marketplace.", "https://www.aliexpress.com/"],
      ["JD.com", "Online retail and electronics marketplace.", "https://www.jd.com/"],
      ["Tmall", "Online retail marketplace.", "https://www.tmall.com/"],
      ["Taobao", "Online shopping marketplace.", "https://www.taobao.com/"]
    ],
    education: [
      ["Ministry of Education", "National education policy and information.", "http://en.moe.gov.cn/"],
      ["Tsinghua University", "University programmes and research.", "https://www.tsinghua.edu.cn/en/"],
      ["Peking University", "Academic programmes and research.", "https://english.pku.edu.cn/"],
      ["Fudan University", "University admissions and academic information.", "https://www.fudan.edu.cn/en/"],
      ["China Scholarship Council", "Scholarship and international education information.", "https://www.csc.edu.cn/"]
    ],
    travel: [
      ["China National Tourist Office", "Tourism information and travel resources.", "https://www.cnto.org/"],
      ["Air China", "Airline information and flight booking.", "https://www.airchina.com/"],
      ["China Eastern Airlines", "Airline routes and flight services.", "https://www.ceair.com/"],
      ["Trip.com", "Flights, hotels and travel booking.", "https://www.trip.com/"]
    ],
    finance: [
      ["People's Bank of China", "Central banking and financial information.", "http://www.pbc.gov.cn/en/"],
      ["Bank of China", "Banking products and financial services.", "https://www.boc.cn/en/"],
      ["ICBC", "Banking and financial services.", "https://www.icbc.com.cn/"],
      ["Alipay", "Digital payments and supported financial services.", "https://www.alipay.com/"]
    ],
    healthcare: [
      ["National Health Commission", "National health policy and public information.", "http://en.nhc.gov.cn/"],
      ["WHO China", "Public health information and programmes.", "https://www.who.int/china"]
    ],
    food: [
      ["Meituan", "Food, local services and delivery platform.", "https://www.meituan.com/"],
      ["Ele.me", "Food delivery platform.", "https://www.ele.me/"]
    ],
    technology: [
      ["Ministry of Industry and Information Technology", "Technology, industry and telecom policy.", "https://www.miit.gov.cn/"],
      ["Huawei", "Technology, devices and enterprise solutions.", "https://www.huawei.com/"],
      ["Xiaomi", "Consumer technology and electronics.", "https://www.mi.com/"],
      ["Tencent", "Technology, internet and digital services.", "https://www.tencent.com/"]
    ],
    property: [
      ["Beike", "Property listings and housing services.", "https://www.ke.com/"],
      ["Anjuke", "Property search and real estate information.", "https://www.anjuke.com/"]
    ],
    transport: [
      ["China Railway", "Railway information and passenger services.", "https://www.12306.cn/"],
      ["Didi", "Mobility and ride services.", "https://www.didiglobal.com/"]
    ],
    freelancing: [
      ["Fiverr", "International freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "International freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Code hosting and developer collaboration.", "https://github.com/"]
    ]
  }
};

/* ---------- SINGAPORE 🇸🇬 ---------- */

window.VYRO_COUNTRIES["Singapore"] = {
  name: "Singapore",
  flag: "🇸🇬",
  code: "SG",
  region: "Southeast Asia",
  description: "Singapore government services, jobs, education, finance and travel resources.",
  resources: {
    government: [
      ["Gov.sg", "Official Singapore government information.", "https://www.gov.sg/"],
      ["Singpass", "Digital identity and access to government services.", "https://www.singpass.gov.sg/"],
      ["ICA", "Immigration, citizenship and passport information.", "https://www.ica.gov.sg/"],
      ["IRAS", "Tax information and digital tax services.", "https://www.iras.gov.sg/"],
      ["ACRA", "Business registration and corporate information.", "https://www.acra.gov.sg/"],
      ["OneService", "Municipal feedback and public service information.", "https://www.oneservice.gov.sg/"]
    ],
    jobs: [
      ["MyCareersFuture", "Government-supported job search platform.", "https://www.mycareersfuture.gov.sg/"],
      ["Careers@Gov", "Singapore public-sector career opportunities.", "https://www.careers.gov.sg/"],
      ["Workforce Singapore", "Employment support and career resources.", "https://www.wsg.gov.sg/"],
      ["JobStreet Singapore", "Private-sector job search platform.", "https://www.jobstreet.com.sg/"],
      ["LinkedIn", "Professional networking and job discovery.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Shopee Singapore", "Online shopping marketplace.", "https://shopee.sg/"],
      ["Lazada Singapore", "Online shopping and retail marketplace.", "https://www.lazada.sg/"],
      ["FairPrice", "Grocery and supermarket shopping.", "https://www.fairprice.com.sg/"],
      ["Amazon Singapore", "Online retail marketplace.", "https://www.amazon.sg/"]
    ],
    education: [
      ["Ministry of Education", "National education policy and school information.", "https://www.moe.gov.sg/"],
      ["National University of Singapore", "University programmes and research.", "https://www.nus.edu.sg/"],
      ["Nanyang Technological University", "Higher education and research.", "https://www.ntu.edu.sg/"],
      ["Singapore Management University", "University programmes and admissions.", "https://www.smu.edu.sg/"],
      ["SkillsFuture", "Skills development and lifelong learning information.", "https://www.skillsfuture.gov.sg/"]
    ],
    travel: [
      ["Visit Singapore", "Official tourism information and attractions.", "https://www.visitsingapore.com/"],
      ["Singapore Airlines", "Flight information and booking.", "https://www.singaporeair.com/"],
      ["Changi Airport", "Airport information, flights and passenger services.", "https://www.changiairport.com/"],
      ["Klook", "Travel activities and experience discovery.", "https://www.klook.com/"]
    ],
    finance: [
      ["Monetary Authority of Singapore", "Central banking and financial regulation.", "https://www.mas.gov.sg/"],
      ["DBS Bank", "Banking and financial services.", "https://www.dbs.com.sg/"],
      ["OCBC", "Banking products and customer services.", "https://www.ocbc.com/"],
      ["UOB", "Banking and financial services.", "https://www.uob.com.sg/"],
      ["PayNow", "Singapore's instant payment service information.", "https://www.abs.org.sg/consumer-banking/pay-now"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information and services.", "https://www.moh.gov.sg/"],
      ["HealthHub", "Public healthcare information and digital services.", "https://www.healthhub.sg/"],
      ["SingHealth", "Healthcare institutions and patient information.", "https://www.singhealth.com.sg/"],
      ["WHO Singapore", "Public health information and programmes.", "https://www.who.int/"]
    ],
    food: [
      ["GrabFood", "Food delivery and restaurant discovery.", "https://www.grab.com/sg/food/"],
      ["foodpanda Singapore", "Food delivery platform.", "https://www.foodpanda.sg/"]
    ],
    technology: [
      ["IMDA", "Digital development and telecommunications regulation.", "https://www.imda.gov.sg/"],
      ["GovTech Singapore", "Government digital services and technology.", "https://www.tech.gov.sg/"],
      ["Singtel", "Telecommunications and connectivity services.", "https://www.singtel.com/"],
      ["StarHub", "Telecom and digital services.", "https://www.starhub.com/"]
    ],
    property: [
      ["PropertyGuru Singapore", "Property listings and real estate discovery.", "https://www.propertyguru.com.sg/"],
      ["99.co", "Property search and housing listings.", "https://www.99.co/"],
      ["HDB", "Public housing information and services.", "https://www.hdb.gov.sg/"]
    ],
    transport: [
      ["Land Transport Authority", "Public transport, roads and mobility information.", "https://www.lta.gov.sg/"],
      ["SimplyGo", "Public transport payment and travel information.", "https://www.simplygo.com.sg/"],
      ["Grab", "Ride-hailing and mobility services.", "https://www.grab.com/sg/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["Freelancer", "Online freelance projects.", "https://www.freelancer.com/"],
      ["GitHub", "Developer collaboration and code hosting.", "https://github.com/"]
    ]
  }
};

/* ---------- MALAYSIA 🇲🇾 ---------- */

window.VYRO_COUNTRIES["Malaysia"] = {
  name: "Malaysia",
  flag: "🇲🇾",
  code: "MY",
  region: "Southeast Asia",
  description: "Malaysia's government portals, jobs, universities, shopping and travel services.",
  resources: {
    government: [
      ["MyGovernment", "National government services and information.", "https://www.malaysia.gov.my/"],
      ["Jabatan Imigresen Malaysia", "Immigration and passport services.", "https://www.imi.gov.my/"],
      ["LHDN", "Tax information and online services.", "https://www.hasil.gov.my/"],
      ["JPN", "National registration and identity services.", "https://www.jpn.gov.my/"],
      ["MyTax", "Official tax portal.", "https://mytax.hasil.gov.my/"]
    ],
    jobs: [
      ["MYFutureJobs", "National employment and job matching platform.", "https://www.myfuturejobs.gov.my/"],
      ["Public Services Commission", "Government recruitment and civil service information.", "https://www.spa.gov.my/"],
      ["JobStreet Malaysia", "Private-sector job discovery.", "https://www.jobstreet.com.my/"],
      ["Hiredly", "Career and job discovery platform.", "https://my.hiredly.com/"]
    ],
    shopping: [
      ["Shopee Malaysia", "Online shopping marketplace.", "https://shopee.com.my/"],
      ["Lazada Malaysia", "Online retail marketplace.", "https://www.lazada.com.my/"],
      ["PG Mall", "Online shopping and retail.", "https://www.pgmall.my/"],
      ["Mudah", "Classified listings and marketplace.", "https://www.mudah.my/"]
    ],
    education: [
      ["Ministry of Higher Education", "Higher education policy and university information.", "https://www.mohe.gov.my/"],
      ["Ministry of Education", "School education and national education information.", "https://www.moe.gov.my/"],
      ["Universiti Malaya", "University programmes and research.", "https://www.um.edu.my/"],
      ["Universiti Teknologi Malaysia", "Higher education and research.", "https://www.utm.my/"],
      ["Open University Malaysia", "Open and distance learning programmes.", "https://www.oum.edu.my/"],
      ["Malaysian Qualifications Agency", "Accreditation and qualification information.", "https://www.mqa.gov.my/"]
    ],
    travel: [
      ["Tourism Malaysia", "Official tourism information and destinations.", "https://www.malaysia.travel/"],
      ["Malaysia Airlines", "National airline and flight booking.", "https://www.malaysiaairlines.com/"],
      ["AirAsia", "Flight booking and travel services.", "https://www.airasia.com/"],
      ["KTMB", "Railway services and passenger information.", "https://www.ktmb.com.my/"]
    ],
    finance: [
      ["Bank Negara Malaysia", "Central banking and financial information.", "https://www.bnm.gov.my/"],
      ["Maybank", "Banking products and services.", "https://www.maybank2u.com.my/"],
      ["CIMB", "Banking and financial services.", "https://www.cimb.com.my/"],
      ["Touch 'n Go eWallet", "Digital wallet and payment services.", "https://www.touchngo.com.my/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information and services.", "https://www.moh.gov.my/"],
      ["MyHEALTH", "Health information and public resources.", "https://myhealth.gov.my/"],
      ["WHO Malaysia", "Public health information and programmes.", "https://www.who.int/countries/mys"]
    ],
    food: [
      ["GrabFood", "Food delivery and restaurant discovery.", "https://www.grab.com/my/food/"],
      ["foodpanda Malaysia", "Food delivery platform.", "https://www.foodpanda.my/"]
    ],
    technology: [
      ["MCMC", "Communications and multimedia regulation.", "https://www.mcmc.gov.my/"],
      ["CelcomDigi", "Telecom and digital services.", "https://www.celcomdigi.com/"],
      ["Maxis", "Mobile and broadband connectivity.", "https://www.maxis.com.my/"]
    ],
    property: [
      ["PropertyGuru Malaysia", "Property search and real estate listings.", "https://www.propertyguru.com.my/"],
      ["iProperty", "Property listings and housing discovery.", "https://www.iproperty.com.my/"],
      ["Mudah Property", "Property classifieds and listings.", "https://www.mudah.my/"]
    ],
    transport: [
      ["Rapid KL", "Public transport routes and passenger information.", "https://myrapid.com.my/"],
      ["Prasarana", "Public transport operations and services.", "https://www.prasarana.com.my/"],
      ["JPJ", "Road transport and vehicle administration.", "https://www.jpj.gov.my/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["Freelancer", "Online freelance projects.", "https://www.freelancer.com/"]
    ]
  }
};

/* ---------- INDONESIA 🇮🇩 ---------- */

window.VYRO_COUNTRIES["Indonesia"] = {
  name: "Indonesia",
  flag: "🇮🇩",
  code: "ID",
  region: "Southeast Asia",
  description: "Indonesian government services, education, jobs, shopping and travel resources.",
  resources: {
    government: [
      ["Indonesia Government", "Official government information and public services.", "https://indonesia.go.id/"],
      ["Directorate General of Immigration", "Immigration and passport information.", "https://www.imigrasi.go.id/"],
      ["Directorate General of Taxes", "Tax information and online services.", "https://www.pajak.go.id/"],
      ["Dukcapil", "Population and civil registration information.", "https://dukcapil.kemendagri.go.id/"],
      ["OSS Indonesia", "Business licensing and registration portal.", "https://oss.go.id/"]
    ],
    jobs: [
      ["Kemnaker", "Ministry of Manpower and employment information.", "https://kemnaker.go.id/"],
      ["Karir.com", "Job search and career discovery.", "https://www.karir.com/"],
      ["JobStreet Indonesia", "Private-sector job listings.", "https://www.jobstreet.co.id/"],
      ["LinkedIn", "Professional networking and job discovery.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Tokopedia", "Online shopping marketplace.", "https://www.tokopedia.com/"],
      ["Shopee Indonesia", "Online retail marketplace.", "https://shopee.co.id/"],
      ["Blibli", "Online shopping and retail platform.", "https://www.blibli.com/"],
      ["Lazada Indonesia", "Online shopping marketplace.", "https://www.lazada.co.id/"]
    ],
    education: [
      ["Ministry of Education", "National education information and policy.", "https://www.kemdikbud.go.id/"],
      ["Universitas Indonesia", "University programmes and admissions.", "https://www.ui.ac.id/"],
      ["Gadjah Mada University", "Higher education and research.", "https://ugm.ac.id/"],
      ["Institut Teknologi Bandung", "Technology education and research.", "https://www.itb.ac.id/"],
      ["Indonesia Endowment Fund for Education", "Scholarship and education funding information.", "https://lpdp.kemenkeu.go.id/"]
    ],
    travel: [
      ["Wonderful Indonesia", "Official tourism information and destinations.", "https://www.indonesia.travel/"],
      ["Garuda Indonesia", "National airline and flight services.", "https://www.garuda-indonesia.com/"],
      ["KAI", "Railway information and ticket booking.", "https://www.kai.id/"],
      ["Traveloka", "Flights, hotels and travel booking.", "https://www.traveloka.com/"]
    ],
    finance: [
      ["Bank Indonesia", "Central banking and financial information.", "https://www.bi.go.id/"],
      ["Bank Mandiri", "Banking services and customer information.", "https://www.bankmandiri.co.id/"],
      ["BCA", "Banking and financial services.", "https://www.bca.co.id/"],
      ["BRI", "Banking products and services.", "https://bri.co.id/"],
      ["GoPay", "Digital payments and wallet services.", "https://gopay.co.id/"]
    ],
    healthcare: [
      ["Ministry of Health", "National health policy and public information.", "https://www.kemkes.go.id/"],
      ["BPJS Kesehatan", "National health insurance information and services.", "https://www.bpjs-kesehatan.go.id/"],
      ["WHO Indonesia", "Public health information and programmes.", "https://www.who.int/indonesia"]
    ],
    food: [
      ["GoFood", "Restaurant discovery and food delivery.", "https://gofood.co.id/"],
      ["GrabFood", "Food delivery and restaurant discovery.", "https://www.grab.com/id/food/"]
    ],
    technology: [
      ["Kominfo", "Digital communications and technology policy.", "https://www.kominfo.go.id/"],
      ["Telkom Indonesia", "Telecom and digital infrastructure services.", "https://www.telkom.co.id/"],
      ["Telkomsel", "Mobile network and connectivity services.", "https://www.telkomsel.com/"]
    ],
    property: [
      ["Rumah123", "Property listings and real estate discovery.", "https://www.rumah123.com/"],
      ["99.co Indonesia", "Property search and housing listings.", "https://www.99.co/id/"],
      ["Lamudi Indonesia", "Real estate and property discovery.", "https://www.lamudi.co.id/"]
    ],
    transport: [
      ["KAI", "National railway information and services.", "https://www.kai.id/"],
      ["TransJakarta", "Jakarta public transport information.", "https://transjakarta.co.id/"],
      ["Gojek", "Mobility and local delivery services.", "https://www.gojek.com/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Developer collaboration and code hosting.", "https://github.com/"]
    ]
  }
};

/* ---------- THAILAND 🇹🇭 ---------- */

window.VYRO_COUNTRIES["Thailand"] = {
  name: "Thailand",
  flag: "🇹🇭",
  code: "TH",
  region: "Southeast Asia",
  description: "Thailand government portals, jobs, education, tourism and local services.",
  resources: {
    government: [
      ["Thai Government", "Official government information and public services.", "https://www.thaigov.go.th/"],
      ["Department of Consular Affairs", "Passport and consular information.", "https://consular.mfa.go.th/"],
      ["Revenue Department", "Tax information and online services.", "https://www.rd.go.th/"],
      ["Department of Business Development", "Business registration and company information.", "https://www.dbd.go.th/"]
    ],
    jobs: [
      ["Department of Employment", "Government employment and labour information.", "https://www.doe.go.th/"],
      ["JobsDB Thailand", "Job search and recruitment platform.", "https://th.jobsdb.com/"],
      ["JobThai", "Employment and career discovery.", "https://www.jobthai.com/"]
    ],
    shopping: [
      ["Shopee Thailand", "Online shopping marketplace.", "https://shopee.co.th/"],
      ["Lazada Thailand", "Online retail marketplace.", "https://www.lazada.co.th/"],
      ["Central Online", "Retail and department store shopping.", "https://www.central.co.th/"]
    ],
    education: [
      ["Ministry of Education", "National education policy and information.", "https://www.moe.go.th/"],
      ["Chulalongkorn University", "University programmes and research.", "https://www.chula.ac.th/en/"],
      ["Mahidol University", "Higher education and academic research.", "https://mahidol.ac.th/"],
      ["Thammasat University", "University admissions and programmes.", "https://tu.ac.th/en"]
    ],
    travel: [
      ["Tourism Authority of Thailand", "Official tourism information and destinations.", "https://www.tourismthailand.org/"],
      ["Thai Airways", "National airline and flight booking.", "https://www.thaiairways.com/"],
      ["AirAsia Thailand", "Flight booking and travel services.", "https://www.airasia.com/"],
      ["State Railway of Thailand", "Railway information and passenger services.", "https://www.railway.co.th/"]
    ],
    finance: [
      ["Bank of Thailand", "Central banking and financial information.", "https://www.bot.or.th/"],
      ["Bangkok Bank", "Banking products and services.", "https://www.bangkokbank.com/"],
      ["Kasikornbank", "Banking and financial services.", "https://www.kasikornbank.com/"],
      ["SCB", "Banking and digital financial services.", "https://www.scb.co.th/"]
    ],
    healthcare: [
      ["Ministry of Public Health", "National health information and services.", "https://www.moph.go.th/"],
      ["National Health Security Office", "Public health coverage and service information.", "https://www.nhso.go.th/"],
      ["WHO Thailand", "Public health information and programmes.", "https://www.who.int/thailand"]
    ],
    food: [
      ["Grab Thailand", "Food delivery and local services.", "https://www.grab.com/th/"],
      ["LINE MAN", "Food delivery and local services.", "https://lineman.line.me/"]
    ],
    technology: [
      ["NBTC", "Telecommunications and broadcasting regulation.", "https://www.nbtc.go.th/"],
      ["AIS", "Mobile, broadband and digital services.", "https://www.ais.th/"],
      ["True Corporation", "Telecom and digital connectivity services.", "https://www.true.th/"]
    ],
    property: [
      ["DDproperty", "Property search and real estate listings.", "https://www.ddproperty.com/"],
      ["LivingInsider", "Property listings and housing discovery.", "https://www.livinginsider.com/"]
    ],
    transport: [
      ["Bangkok Mass Transit Authority", "Public bus transport information.", "https://www.bmta.co.th/"],
      ["BTS Skytrain", "Bangkok urban rail routes and services.", "https://www.bts.co.th/"],
      ["MRT Bangkok", "Metro routes and passenger information.", "https://metro.bemplc.co.th/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["Freelancer", "Online freelance projects.", "https://www.freelancer.com/"]
    ]
  }
};

/* ---------- PHILIPPINES 🇵🇭 ---------- */

window.VYRO_COUNTRIES["Philippines"] = {
  name: "Philippines",
  flag: "🇵🇭",
  code: "PH",
  region: "Southeast Asia",
  description: "Philippines government services, education, jobs, shopping and travel resources.",
  resources: {
    government: [
      ["Official Gazette", "Government announcements, laws and official information.", "https://www.officialgazette.gov.ph/"],
      ["Philippine Government", "Government directory and public services.", "https://www.gov.ph/"],
      ["Department of Foreign Affairs", "Passport and consular services.", "https://dfa.gov.ph/"],
      ["Bureau of Internal Revenue", "Tax information and services.", "https://www.bir.gov.ph/"],
      ["Philippine Statistics Authority", "Civil registration and national statistics.", "https://psa.gov.ph/"],
      ["PhilSys", "National identification system information.", "https://philsys.gov.ph/"]
    ],
    jobs: [
      ["PhilJobNet", "Government-supported job matching platform.", "https://philjobnet.gov.ph/"],
      ["Civil Service Commission", "Public-sector recruitment and examination information.", "https://www.csc.gov.ph/"],
      ["JobStreet Philippines", "Private-sector job discovery.", "https://www.jobstreet.com.ph/"],
      ["Kalibrr", "Job search and recruitment platform.", "https://www.kalibrr.com/"]
    ],
    shopping: [
      ["Shopee Philippines", "Online shopping marketplace.", "https://shopee.ph/"],
      ["Lazada Philippines", "Online retail marketplace.", "https://www.lazada.com.ph/"],
      ["SM Store", "Department store and retail shopping.", "https://www.thesmstore.com/"]
    ],
    education: [
      ["Department of Education", "School education and national education information.", "https://www.deped.gov.ph/"],
      ["Commission on Higher Education", "Higher education and university information.", "https://ched.gov.ph/"],
      ["University of the Philippines", "University programmes and research.", "https://up.edu.ph/"],
      ["Ateneo de Manila University", "University programmes and admissions.", "https://www.ateneo.edu/"],
      ["De La Salle University", "Higher education and academic programmes.", "https://www.dlsu.edu.ph/"]
    ],
    travel: [
      ["Department of Tourism", "Official tourism information and destinations.", "https://tourism.gov.ph/"],
      ["Philippine Airlines", "National airline and flight services.", "https://www.philippineairlines.com/"],
      ["Cebu Pacific", "Flight booking and travel services.", "https://www.cebupacificair.com/"],
      ["Philippine National Railways", "Railway information and services.", "https://pnr.gov.ph/"]
    ],
    finance: [
      ["Bangko Sentral ng Pilipinas", "Central banking and financial information.", "https://www.bsp.gov.ph/"],
      ["BDO", "Banking products and financial services.", "https://www.bdo.com.ph/"],
      ["BPI", "Banking and customer services.", "https://www.bpi.com.ph/"],
      ["GCash", "Digital wallet and payment services.", "https://www.gcash.com/"],
      ["Maya", "Digital payments and financial services.", "https://www.maya.ph/"]
    ],
    healthcare: [
      ["Department of Health", "National healthcare information and public services.", "https://doh.gov.ph/"],
      ["PhilHealth", "National health insurance information and services.", "https://www.philhealth.gov.ph/"],
      ["WHO Philippines", "Public health information and programmes.", "https://www.who.int/countries/phl"]
    ],
    food: [
      ["GrabFood", "Restaurant discovery and food delivery.", "https://www.grab.com/ph/food/"],
      ["foodpanda Philippines", "Food delivery and restaurant discovery.", "https://www.foodpanda.ph/"]
    ],
    technology: [
      ["DICT", "Digital infrastructure and information technology policy.", "https://dict.gov.ph/"],
      ["Globe", "Telecommunications and digital services.", "https://www.globe.com.ph/"],
      ["Smart", "Mobile and broadband connectivity.", "https://smart.com.ph/"]
    ],
    property: [
      ["Lamudi Philippines", "Property listings and real estate discovery.", "https://www.lamudi.com.ph/"],
      ["Property24 Philippines", "Property search and housing listings.", "https://www.property24.com.ph/"],
      ["Carousell Philippines", "Classified marketplace including property listings.", "https://www.carousell.ph/"]
    ],
    transport: [
      ["Land Transportation Office", "Driving licence and vehicle registration information.", "https://lto.gov.ph/"],
      ["LTFRB", "Public land transport regulation and information.", "https://ltfrb.gov.ph/"],
      ["Grab", "Ride-hailing and mobility services.", "https://www.grab.com/ph/"]
    ],
    freelancing: [
      ["OnlineJobs.ph", "Remote work and employment discovery.", "https://www.onlinejobs.ph/"],
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- VIETNAM 🇻🇳 ---------- */

window.VYRO_COUNTRIES["Vietnam"] = {
  name: "Vietnam",
  flag: "🇻🇳",
  code: "VN",
  region: "Southeast Asia",
  description: "Vietnam government portals, jobs, education, shopping, travel and public services.",
  resources: {
    government: [
      ["Vietnam Government Portal", "Official government information and public services.", "https://en.baochinhphu.vn/"],
      ["National Public Service Portal", "Online government administrative services.", "https://dichvucong.gov.vn/"],
      ["Vietnam Immigration", "Immigration and entry information.", "https://evisa.gov.vn/"],
      ["General Department of Taxation", "Tax information and administration.", "https://www.gdt.gov.vn/"],
      ["Ministry of Justice", "Legal and public administration information.", "https://moj.gov.vn/"]
    ],
    jobs: [
      ["VietnamWorks", "Private-sector job search platform.", "https://www.vietnamworks.com/"],
      ["TopCV", "Job search and career platform.", "https://www.topcv.vn/"],
      ["CareerBuilder Vietnam", "Employment and recruitment information.", "https://careerbuilder.vn/"],
      ["LinkedIn", "Professional networking and job discovery.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Shopee Vietnam", "Online shopping marketplace.", "https://shopee.vn/"],
      ["Lazada Vietnam", "Online retail marketplace.", "https://www.lazada.vn/"],
      ["Tiki", "Online shopping and retail platform.", "https://tiki.vn/"],
      ["The Gioi Di Dong", "Electronics and mobile shopping.", "https://www.thegioididong.com/"]
    ],
    education: [
      ["Ministry of Education and Training", "National education policy and information.", "https://moet.gov.vn/"],
      ["Vietnam National University Hanoi", "University programmes and research.", "https://vnu.edu.vn/"],
      ["Vietnam National University HCMC", "Higher education and academic programmes.", "https://vnuhcm.edu.vn/"],
      ["Hanoi University of Science and Technology", "Engineering education and research.", "https://hust.edu.vn/"]
    ],
    travel: [
      ["Vietnam Tourism", "Official tourism information and destinations.", "https://vietnam.travel/"],
      ["Vietnam Airlines", "National airline and flight booking.", "https://www.vietnamairlines.com/"],
      ["VietJet Air", "Airline routes and flight services.", "https://www.vietjetair.com/"],
      ["Vietnam Railways", "Railway information and passenger services.", "https://dsvn.vn/"]
    ],
    finance: [
      ["State Bank of Vietnam", "Central banking and financial information.", "https://www.sbv.gov.vn/"],
      ["Vietcombank", "Banking products and services.", "https://www.vietcombank.com.vn/"],
      ["BIDV", "Banking and financial services.", "https://www.bidv.com.vn/"],
      ["MoMo", "Digital wallet and payment services.", "https://momo.vn/"]
    ],
    healthcare: [
      ["Ministry of Health", "National health information and policy.", "https://moh.gov.vn/"],
      ["Vietnam Social Security", "Social and health insurance information.", "https://baohiemxahoi.gov.vn/"],
      ["WHO Vietnam", "Public health information and programmes.", "https://www.who.int/vietnam"]
    ],
    food: [
      ["GrabFood", "Restaurant discovery and food delivery.", "https://www.grab.com/vn/food/"],
      ["ShopeeFood", "Food delivery and restaurant discovery.", "https://shopeefood.vn/"]
    ],
    technology: [
      ["Ministry of Science and Technology", "Science, technology and innovation policy.", "https://mst.gov.vn/"],
      ["Viettel", "Telecommunications and digital services.", "https://viettel.com.vn/"],
      ["VNPT", "Telecommunications and connectivity.", "https://vnpt.com.vn/"]
    ],
    property: [
      ["Batdongsan", "Property listings and real estate discovery.", "https://batdongsan.com.vn/"],
      ["Chotot", "Classified listings and local marketplace.", "https://www.chotot.com/"]
    ],
    transport: [
      ["Vietnam Railways", "Railway services and passenger information.", "https://dsvn.vn/"],
      ["Mai Linh", "Taxi and transport services.", "https://mailinh.vn/"],
      ["Grab", "Mobility and ride services.", "https://www.grab.com/vn/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Code hosting and developer collaboration.", "https://github.com/"]
    ]
  }
};

/* ---------- SOUTH KOREA 🇰🇷 ---------- */

window.VYRO_COUNTRIES["South Korea"] = {
  name: "South Korea",
  flag: "🇰🇷",
  code: "KR",
  region: "East Asia",
  description: "South Korean government portals, universities, jobs, shopping and travel services.",
  resources: {
    government: [
      ["Korea Government", "Official government information and services.", "https://www.korea.kr/"],
      ["Government24", "Government certificates and administrative services.", "https://www.gov.kr/"],
      ["Hi Korea", "Immigration and foreign resident services.", "https://www.hikorea.go.kr/"],
      ["National Tax Service", "Tax information and online services.", "https://www.nts.go.kr/"],
      ["Korea Customs Service", "Customs and import-export information.", "https://www.customs.go.kr/"]
    ],
    jobs: [
      ["Work24", "Employment support, job search and career services.", "https://www.work24.go.kr/"],
      ["KOTRA", "Trade, investment and international business information.", "https://www.kotra.or.kr/"],
      ["Saramin", "Private-sector job search platform.", "https://www.saramin.co.kr/"],
      ["JobKorea", "Employment and recruitment platform.", "https://www.jobkorea.co.kr/"]
    ],
    shopping: [
      ["Coupang", "Online shopping and delivery marketplace.", "https://www.coupang.com/"],
      ["Gmarket", "Online retail marketplace.", "https://www.gmarket.co.kr/"],
      ["11st", "Online shopping platform.", "https://www.11st.co.kr/"],
      ["Musinsa", "Fashion and lifestyle shopping.", "https://www.musinsa.com/"]
    ],
    education: [
      ["Ministry of Education", "National education policy and information.", "https://english.moe.go.kr/"],
      ["Study in Korea", "Official international student information.", "https://www.studyinkorea.go.kr/"],
      ["Seoul National University", "University programmes and research.", "https://en.snu.ac.kr/"],
      ["KAIST", "Science, engineering and technology education.", "https://www.kaist.ac.kr/en/"],
      ["Yonsei University", "University admissions and academic information.", "https://www.yonsei.ac.kr/en_sc/"]
    ],
    travel: [
      ["Visit Korea", "Official tourism information and destinations.", "https://english.visitkorea.or.kr/"],
      ["Korean Air", "Airline information and flight booking.", "https://www.koreanair.com/"],
      ["Asiana Airlines", "Flight information and travel services.", "https://flyasiana.com/"],
      ["KORAIL", "Railway information and passenger services.", "https://www.letskorail.com/"]
    ],
    finance: [
      ["Bank of Korea", "Central banking and financial information.", "https://www.bok.or.kr/eng/main/main.do"],
      ["Shinhan Bank", "Banking products and services.", "https://www.shinhan.com/"],
      ["Kookmin Bank", "Banking and financial services.", "https://www.kbstar.com/"],
      ["Woori Bank", "Banking services and customer information.", "https://www.wooribank.com/"]
    ],
    healthcare: [
      ["Ministry of Health and Welfare", "National health policy and public information.", "https://www.mohw.go.kr/eng/"],
      ["National Health Insurance Service", "Health insurance information and services.", "https://www.nhis.or.kr/english/"],
      ["Korea Disease Control and Prevention Agency", "Public health and disease prevention information.", "https://www.kdca.go.kr/eng/"]
    ],
    food: [
      ["Baemin", "Restaurant discovery and food delivery.", "https://www.baemin.com/"],
      ["Yogiyo", "Food delivery platform.", "https://www.yogiyo.co.kr/"]
    ],
    technology: [
      ["Ministry of Science and ICT", "Technology, communications and digital policy.", "https://www.msit.go.kr/eng/"],
      ["Samsung", "Consumer electronics and technology.", "https://www.samsung.com/sec/"],
      ["LG", "Consumer electronics and technology.", "https://www.lge.co.kr/"],
      ["SK Telecom", "Telecommunications and digital services.", "https://www.sktelecom.com/"]
    ],
    property: [
      ["Naver Real Estate", "Property listings and housing discovery.", "https://land.naver.com/"],
      ["Zigbang", "Housing and rental discovery.", "https://www.zigbang.com/"],
      ["Dabang", "Property search and rental listings.", "https://www.dabangapp.com/"]
    ],
    transport: [
      ["Seoul Metro", "Metro routes and passenger information.", "https://www.seoulmetro.co.kr/"],
      ["KORAIL", "National railway information and services.", "https://www.letskorail.com/"],
      ["Kakao Mobility", "Mobility and taxi services.", "https://www.kakaomobility.com/"]
    ],
    freelancing: [
      ["Fiverr", "International freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "International freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Developer collaboration and code hosting.", "https://github.com/"]
    ]
  }
};

/* ---------- JAPAN 🇯🇵 ---------- */

window.VYRO_COUNTRIES["Japan"] = {
  name: "Japan",
  flag: "🇯🇵",
  code: "JP",
  region: "East Asia",
  description: "Japan government services, jobs, education, shopping, finance and travel websites.",
  resources: {
    government: [
      ["Japan Government", "Official government information and services.", "https://www.japan.go.jp/"],
      ["Digital Agency", "Digital government services and initiatives.", "https://www.digital.go.jp/en/"],
      ["Ministry of Foreign Affairs", "Passport, consular and foreign affairs information.", "https://www.mofa.go.jp/"],
      ["Immigration Services Agency", "Immigration and residence information.", "https://www.moj.go.jp/isa/"],
      ["National Tax Agency", "Tax information and administration.", "https://www.nta.go.jp/english/"]
    ],
    jobs: [
      ["Hello Work", "Public employment services and job information.", "https://www.hellowork.mhlw.go.jp/"],
      ["JETRO", "Business, trade and investment information.", "https://www.jetro.go.jp/en/"],
      ["Daijob", "Job discovery and international career opportunities.", "https://www.daijob.com/en/"],
      ["CareerCross", "Bilingual and international job discovery.", "https://www.careercross.com/en/"],
      ["LinkedIn", "Professional networking and career discovery.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Amazon Japan", "Online shopping marketplace.", "https://www.amazon.co.jp/"],
      ["Rakuten", "Online shopping and digital services.", "https://www.rakuten.co.jp/"],
      ["Mercari Japan", "Second-hand marketplace.", "https://jp.mercari.com/"],
      ["Yodobashi", "Electronics and retail shopping.", "https://www.yodobashi.com/"],
      ["Uniqlo Japan", "Clothing and fashion shopping.", "https://www.uniqlo.com/jp/"]
    ],
    education: [
      ["Ministry of Education", "National education policy and information.", "https://www.mext.go.jp/en/"],
      ["Study in Japan", "Official international student information.", "https://www.studyinjapan.go.jp/en/"],
      ["University of Tokyo", "University programmes and research.", "https://www.u-tokyo.ac.jp/en/"],
      ["Kyoto University", "Higher education and research.", "https://www.kyoto-u.ac.jp/en"],
      ["Japan Student Services Organization", "Scholarship and international student support.", "https://www.jasso.go.jp/en/"]
    ],
    travel: [
      ["Japan National Tourism Organization", "Official tourism information and travel guidance.", "https://www.japan.travel/en/"],
      ["Japan Airlines", "Airline information and flight booking.", "https://www.jal.co.jp/"],
      ["All Nippon Airways", "Flight information and travel services.", "https://www.ana.co.jp/"],
      ["JR East", "Railway routes and passenger information.", "https://www.jreast.co.jp/e/"],
      ["Japan Travel", "Travel planning and destination discovery.", "https://japantravel.com/"]
    ],
    finance: [
      ["Bank of Japan", "Central banking and financial information.", "https://www.boj.or.jp/en/"],
      ["MUFG", "Banking and financial services.", "https://www.bk.mufg.jp/global/"],
      ["SMBC", "Banking products and customer services.", "https://www.smbc.co.jp/global/"],
      ["Mizuho Bank", "Banking and financial services.", "https://www.mizuhogroup.com/"]
    ],
    healthcare: [
      ["Ministry of Health, Labour and Welfare", "National health policy and services.", "https://www.mhlw.go.jp/english/"],
      ["Japan Healthcare Information", "Healthcare information for international visitors.", "https://www.jnto.go.jp/emergency/eng/mi_guide.html"],
      ["WHO Japan", "Public health information and programmes.", "https://www.who.int/countries/jpn"]
    ],
    food: [
      ["Uber Eats Japan", "Restaurant discovery and food delivery.", "https://www.ubereats.com/jp"],
      ["Demae-can", "Food delivery and restaurant discovery.", "https://demae-can.com/"]
    ],
    technology: [
      ["Ministry of Internal Affairs and Communications", "Telecommunications and digital policy.", "https://www.soumu.go.jp/english/"],
      ["NTT", "Telecommunications and technology services.", "https://group.ntt/en/"],
      ["Sony", "Consumer electronics and technology.", "https://www.sony.com/"],
      ["Panasonic", "Electronics and technology products.", "https://www.panasonic.com/global/"]
    ],
    property: [
      ["SUUMO", "Property search and housing listings.", "https://suumo.jp/"],
      ["LIFULL HOME'S", "Property and rental discovery.", "https://www.homes.co.jp/"],
      ["At Home", "Real estate listings and housing search.", "https://www.athome.co.jp/"]
    ],
    transport: [
      ["Japan Railways Group", "Railway information and passenger services.", "https://www.japanrailpass.net/en/"],
      ["Tokyo Metro", "Tokyo subway routes and passenger information.", "https://www.tokyometro.jp/en/"],
      ["Japan Highway Public Corporation Information", "Highway and road travel information.", "https://www.c-nexco.co.jp/en/"]
    ],
    freelancing: [
      ["Fiverr", "International freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "International freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Developer collaboration and code hosting.", "https://github.com/"]
    ]
  }
};

/* ---------- PART 2 END ----------
   Part 3 will continue directly below this line.
---------------------------------- */

/* =====================================================
   VYRO WORLDWIDE COUNTRY DATABASE
   PART 3 — CENTRAL ASIA, WEST ASIA & MIDDLE EAST
===================================================== */

/* ---------- AFGHANISTAN 🇦🇫 ---------- */


window.VYRO_COUNTRIES["Afghanistan"] = {
  name: "Afghanistan",
  flag: "🇦🇫",
  code: "AF",
  region: "South Asia",
  description: "Government, education, public information and travel resources for Afghanistan.",
  resources: {
    government: [
      ["Afghanistan Government Information", "Public information and government announcements.", "https://www.afghanistan-analysts.org/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://mfa.gov.af/"],
      ["Afghanistan Central Statistics", "National statistics and data resources.", "https://nsia.gov.af/"]
    ],

    jobs: [
      ["UN Careers", "Employment opportunities with the United Nations.", "https://careers.un.org/"],
      ["ReliefWeb Jobs", "Humanitarian and development-sector opportunities.", "https://reliefweb.int/jobs"]
    ],

    shopping: [
      ["Sawdagar", "Afghanistan online shopping marketplace connecting local suppliers and customers.", "https://sawdagar.com/"],
      ["Sale.af", "Afghanistan online shopping marketplace for electronics, clothing, books and more.", "https://sale.af/"]
    ],

    education: [
      ["UNESCO Afghanistan", "Education and learning information.", "https://www.unesco.org/en/countries/afghanistan"],
      ["Kabul University", "University information and academic programmes.", "https://ku.edu.af/"]
    ],

    travel: [
      ["Ministry of Foreign Affairs", "Official consular and travel-related information.", "https://mfa.gov.af/"],
      ["UN Tourism", "International tourism information.", "https://www.unwto.org/"]
    ],

    finance: [
      ["Da Afghanistan Bank", "Central banking and financial information.", "https://dab.gov.af/"]
    ],

    healthcare: [
      ["Ministry of Public Health", "Public health information and services.", "https://moph.gov.af/"],
      ["WHO Afghanistan", "Public health information and programmes.", "https://www.who.int/countries/afg"]
    ],

    food: [
      ["Naan App", "Online food ordering platform in Afghanistan.", "https://www.naanapp.af/en"],
      ["Zhmary", "Food and grocery delivery in supported Afghan cities.", "https://www.zhmary.com/"],
      ["Loqma", "Restaurant discovery and food delivery platform.", "https://www.loqma.af/?lang=en"],
      ["Mizban", "Restaurant food ordering, delivery and pickup platform.", "https://dev.mizbanapp.com/en/faq"]
    ],

    technology: [
      ["Afghanistan Telecom Regulatory Authority", "Telecommunications information and regulation.", "https://atra.gov.af/"]
    ],

    property: [
      ["Home.af", "Property listings for buying and renting homes, land and commercial spaces.", "https://home.af/"],
      ["Maskanyab.af", "Afghanistan real estate listings and property marketplace.", "https://maskanyab.af/"]
    ],

    transport: [
      ["Ministry of Transport and Aviation", "Official transport and aviation information.", "https://www.mota.gov.af/eng"],
      ["Ministry of Public Works", "Roads, highways, bridges and transport infrastructure.", "https://mopw.gov.af/"]
    ],

    freelancing: [
      ["Fiverr", "International freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "International freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};



window.VYRO_COUNTRIES["Albania"] = {
  name: "Albania",
  flag: "🇦🇱",
  code: "AL",
  region: "Europe",
  description: "Government, jobs, education, shopping, finance, travel and public services for Albania.",

  resources: {
    government: [
      ["e-Albania", "Official government portal for public digital services.", "https://e-albania.al/"],
      ["Prime Minister of Albania", "Government announcements, policies and public information.", "https://www.kryeministria.al/en/"],
      ["INSTAT", "Albanian national statistics and official data.", "https://www.instat.gov.al/en/"]
    ],

    jobs: [
      ["Puna.gov.al", "National employment portal for jobs and employment services.", "https://puna.gov.al/"],
      ["Jobs.al", "Job vacancies and career opportunities across Albania.", "https://jobs.al/"],
      ["Staff.al", "Recruitment and employment opportunities in Albania.", "https://www.staff.al/en"]
    ],

    shopping: [
      ["Tana", "Albanian online marketplace for fashion, electronics and home products.", "https://www.tana.al/"],
      ["Alemiin", "Online marketplace for products from shops and private sellers.", "https://www.alemiin.com/en"],
      ["Jiji Albania", "Marketplace for electronics, fashion, household goods and more.", "https://jiji.al/en"]
    ],

    education: [
      ["University of Tirana", "University information, faculties and academic programmes.", "https://unitir.edu.al/"],
      ["UNESCO Albania", "Education, culture and learning information for Albania.", "https://www.unesco.org/en/countries/albania"],
      ["TUMO Tirana", "Technology and creative learning programmes for young people.", "https://tirana.tumo.al/"]
    ],

    travel: [
      ["Official Tourism Albania", "Tourism information, destinations and travel inspiration.", "https://albania.al/"],
      ["Albanian Ministry of Tourism", "Government tourism and environment information.", "https://turizmi.gov.al/"],
      ["UN Tourism", "International tourism information and resources.", "https://www.unwto.org/"]
    ],

    finance: [
      ["Bank of Albania", "Central bank, monetary policy and financial information.", "https://www.bankofalbania.org/"],
      ["Albanian Financial Supervisory Authority", "Information about financial markets and supervision.", "https://amf.gov.al/"],
      ["Deposit Insurance Agency Albania", "Information about insured bank deposits.", "https://asd.gov.al/"]
    ],

    healthcare: [
      ["Ministry of Health and Social Protection", "Official public health and social protection information.", "https://shendetesia.gov.al/"],
      ["WHO Albania", "Health information and public health programmes.", "https://www.who.int/countries/alb"],
      ["Institute of Public Health Albania", "Public health information, research and prevention resources.", "https://www.ishp.gov.al/"]
    ],

    food: [
      ["Wolt Albania", "Restaurant, grocery and food delivery in supported Albanian cities.", "https://wolt.com/en/alb"],
      ["Tani.al", "Discover food businesses, restaurants and local service providers.", "https://tani.al/en/"],
      ["Explore Albania", "Discover restaurants, food places and local experiences.", "https://www.explore.com.al/"]
    ],

    technology: [
      ["AKEP", "Albanian Electronic and Postal Communications Authority.", "https://akep.al/"],
      ["National Agency for Information Society", "Digital government and information society services.", "https://akshi.gov.al/"],
      ["TUMO Tirana", "Technology, programming, design and digital skills learning.", "https://tirana.tumo.al/"]
    ],

    property: [
      ["Tani.al Real Estate", "Property listings and real estate services across Albania.", "https://tani.al/en/"],
      ["Jiji Albania Property", "Houses, apartments, land and commercial property listings.", "https://jiji.al/en"],
      ["Alemiin Real Estate", "Marketplace with property and rental listings.", "https://www.alemiin.com/en"]
    ],

    transport: [
      ["Albanian Ministry of Infrastructure and Energy", "Official infrastructure, energy and transport information.", "https://www.infrastruktura.gov.al/"],
      ["Tirana International Airport", "Airport information, flights and passenger services.", "https://www.tirana-airport.com/"],
      ["Albanian Railways", "Information about railway services and rail transport.", "https://hekurudha.al/"]
    ],

    freelancing: [
      ["Fiverr", "International freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "International freelance project marketplace.", "https://www.upwork.com/"],
      ["Freelancer", "International platform for freelance projects and services.", "https://www.freelancer.com/"]
    ]
  }
};


/* ---------- ARMENIA 🇦🇲 ---------- */

window.VYRO_COUNTRIES["Armenia"] = {
  name: "Armenia",
  flag: "🇦🇲",
  code: "AM",
  region: "West Asia",
  description: "Armenian government, education, jobs, finance and travel resources.",
  resources: {
    government: [
      ["Government of Armenia", "Official government information and public services.", "https://www.gov.am/en/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://www.mfa.am/en/"],
      ["State Revenue Committee", "Tax and customs information.", "https://www.src.am/"]
    ],
    jobs: [
      ["Staff.am", "Job search and recruitment platform.", "https://staff.am/"],
      ["CareerCenter", "Employment and career information.", "https://careercenter.am/"]
    ],
    shopping: [
      ["List.am", "Classified marketplace and local listings.", "https://www.list.am/"]
    ],
    education: [
      ["Ministry of Education", "Education policy and public information.", "https://www.escs.am/"],
      ["Yerevan State University", "University programmes and academic information.", "https://www.ysu.am/"],
      ["American University of Armenia", "Higher education and admissions.", "https://aua.am/"]
    ],
    travel: [
      ["Armenia Travel", "Tourism information and destinations.", "https://armenia.travel/"],
      ["Armenian Airlines", "Airline information and flight services.", "https://armenianairlines.am/"],
      ["Zvartnots Airport", "Airport and passenger information.", "https://www.zvartnots.aero/"]
    ],
    finance: [
      ["Central Bank of Armenia", "Central banking and financial information.", "https://www.cba.am/"],
      ["Ameriabank", "Banking and financial services.", "https://ameriabank.am/"],
      ["ACBA Bank", "Banking products and customer services.", "https://www.acba.am/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information.", "https://moh.am/"],
      ["WHO Armenia", "Public health information and programmes.", "https://www.who.int/countries/arm"]
    ],
    food: [],
    technology: [
      ["Ucom", "Telecommunications and connectivity services.", "https://www.ucom.am/"],
      ["Team Telecom Armenia", "Mobile and broadband services.", "https://www.telecomarmenia.am/"]
    ],
    property: [
      ["List.am Real Estate", "Property listings and rental discovery.", "https://www.list.am/"]
    ],
    transport: [
      ["Yerevan Metro", "Metro routes and passenger information.", "https://www.yermetro.am/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Developer collaboration and code hosting.", "https://github.com/"]
    ]
  }
};

/* ---------- AZERBAIJAN 🇦🇿 ---------- */

window.VYRO_COUNTRIES["Azerbaijan"] = {
  name: "Azerbaijan",
  flag: "🇦🇿",
  code: "AZ",
  region: "West Asia",
  description: "Azerbaijan government services, education, employment, travel and finance websites.",
  resources: {
    government: [
      ["Azerbaijan Government", "Official government information and services.", "https://www.gov.az/en"],
      ["ASAN Service", "Public administrative and citizen services.", "https://asan.gov.az/en"],
      ["State Tax Service", "Tax information and services.", "https://www.taxes.gov.az/en"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://mfa.gov.az/en"]
    ],
    jobs: [
      ["State Employment Agency", "Employment and public career information.", "https://dma.gov.az/"],
      ["Boss.az", "Private-sector job search platform.", "https://boss.az/"]
    ],
    shopping: [
      ["Umico", "Online shopping and marketplace.", "https://umico.az/"],
      ["Baku Electronics", "Electronics and technology shopping.", "https://www.bakuelectronics.az/"]
    ],
    education: [
      ["Ministry of Science and Education", "National education information.", "https://edu.gov.az/en"],
      ["ADA University", "University programmes and admissions.", "https://www.ada.edu.az/"],
      ["Baku State University", "Higher education and research.", "https://bsu.edu.az/en"]
    ],
    travel: [
      ["Azerbaijan Travel", "Tourism information and destinations.", "https://azerbaijan.travel/"],
      ["Azerbaijan Airlines", "National airline and flight booking.", "https://www.azal.az/"],
      ["Azerbaijan eVisa", "Official electronic visa information and application.", "https://evisa.gov.az/"]
    ],
    finance: [
      ["Central Bank of Azerbaijan", "Central banking and financial information.", "https://www.cbar.az/"],
      ["Kapital Bank", "Banking products and services.", "https://www.kapitalbank.az/"],
      ["ABB", "Banking and financial services.", "https://abb-bank.az/"]
    ],
    healthcare: [
      ["Ministry of Health", "Healthcare information and public services.", "https://health.gov.az/"],
      ["WHO Azerbaijan", "Public health information and programmes.", "https://www.who.int/countries/aze"]
    ],
    food: [],
    technology: [
      ["Ministry of Digital Development and Transport", "Digital policy and transport information.", "https://mincom.gov.az/en"],
      ["Azercell", "Mobile connectivity and digital services.", "https://www.azercell.com/en/"]
    ],
    property: [
      ["Bina.az", "Property listings and real estate discovery.", "https://bina.az/"],
      ["Emlak.az", "Real estate listings and housing discovery.", "https://emlak.az/"]
    ],
    transport: [
      ["Baku Metro", "Metro routes and passenger information.", "https://metro.gov.az/en"],
      ["BakuBus", "Public bus services and route information.", "https://www.bakubus.az/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- BAHRAIN 🇧🇭 ---------- */

window.VYRO_COUNTRIES["Bahrain"] = {
  name: "Bahrain",
  flag: "🇧🇭",
  code: "BH",
  region: "Middle East",
  description: "Bahrain government portals, jobs, education, finance and travel resources.",
  resources: {
    government: [
      ["Bahrain National Portal", "Government information and digital services.", "https://www.bahrain.bh/"],
      ["Information and eGovernment Authority", "Digital government services.", "https://www.iga.gov.bh/"],
      ["Nationality, Passports and Residence Affairs", "Passport and residence information.", "https://www.npra.gov.bh/"],
      ["National Bureau for Revenue", "Tax information and services.", "https://www.nbr.gov.bh/"]
    ],
    jobs: [
      ["Civil Service Bureau", "Government employment and recruitment.", "https://www.csb.gov.bh/"],
      ["Bahrain Labour Market Regulatory Authority", "Employment and work permit information.", "https://www.lmra.gov.bh/"],
      ["LinkedIn", "Professional networking and job discovery.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Talabat Mart", "Grocery and everyday shopping services.", "https://www.talabat.com/bahrain"],
      ["Lulu Hypermarket", "Retail and grocery shopping.", "https://www.luluhypermarket.com/"]
    ],
    education: [
      ["Ministry of Education", "Education policy and school information.", "https://www.moe.gov.bh/"],
      ["University of Bahrain", "University programmes and admissions.", "https://www.uob.edu.bh/"],
      ["Bahrain Polytechnic", "Technical and applied education.", "https://www.polytechnic.bh/"]
    ],
    travel: [
      ["Bahrain Tourism", "Official tourism information and destinations.", "https://www.bahrain.com/"],
      ["Gulf Air", "National airline and flight booking.", "https://www.gulfair.com/"],
      ["Bahrain Airport", "Airport and passenger information.", "https://www.bahrainairport.bh/"]
    ],
    finance: [
      ["Central Bank of Bahrain", "Central banking and financial regulation.", "https://www.cbb.gov.bh/"],
      ["National Bank of Bahrain", "Banking services and information.", "https://www.nbbonline.com/"],
      ["Bank of Bahrain and Kuwait", "Banking and financial services.", "https://www.bbkonline.com/"]
    ],
    healthcare: [
      ["Ministry of Health", "Healthcare information and public services.", "https://www.moh.gov.bh/"],
      ["WHO Bahrain", "Public health information and programmes.", "https://www.who.int/countries/bhr"]
    ],
    food: [
      ["Talabat", "Restaurant discovery and food delivery.", "https://www.talabat.com/bahrain"]
    ],
    technology: [
      ["Telecommunications Regulatory Authority", "Telecom regulation and consumer information.", "https://www.tra.org.bh/"],
      ["Batelco", "Telecommunications and broadband services.", "https://www.batelco.com/"]
    ],
    property: [
      ["Property Finder Bahrain", "Property search and real estate listings.", "https://www.propertyfinder.bh/"],
      ["Bahrain Property World", "Property discovery and listings.", "https://www.bahrainpropertyworld.com/"]
    ],
    transport: [
      ["Bahrain Public Transport", "Bus routes and passenger information.", "https://www.bahrainbus.bh/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- CYPRUS 🇨🇾 ---------- */

window.VYRO_COUNTRIES["Cyprus"] = {
  name: "Cyprus",
  flag: "🇨🇾",
  code: "CY",
  region: "Europe",
  description: "Cyprus government information, education, jobs, finance and travel services.",
  resources: {
    government: [
      ["Government of Cyprus", "Official government information and public services.", "https://www.gov.cy/"],
      ["Civil Registry and Migration Department", "Migration and civil registration information.", "https://www.moi.gov.cy/"],
      ["Tax Department", "Tax information and online services.", "https://www.mof.gov.cy/mof/tax/taxdep.nsf/index_en/index_en"]
    ],
    jobs: [
      ["Public Employment Service", "Employment and job search information.", "https://www.pescps.dl.mlsi.gov.cy/"],
      ["Ergodotisi", "Private-sector job search platform.", "https://www.ergodotisi.com/"]
    ],
    shopping: [
      ["Skroutz Cyprus", "Product search and shopping comparison.", "https://www.skroutz.cy/"]
    ],
    education: [
      ["Ministry of Education", "Education policy and academic information.", "https://www.moec.gov.cy/"],
      ["University of Cyprus", "University programmes and research.", "https://www.ucy.ac.cy/"],
      ["Cyprus University of Technology", "Higher education and academic programmes.", "https://www.cut.ac.cy/"]
    ],
    travel: [
      ["Visit Cyprus", "Official tourism information and destinations.", "https://www.visitcyprus.com/"],
      ["Hermes Airports", "Airport and passenger information.", "https://www.hermesairports.com/"],
      ["Cyprus Airways", "Airline information and flight services.", "https://www.cyprusairways.com/"]
    ],
    finance: [
      ["Central Bank of Cyprus", "Central banking and financial information.", "https://www.centralbank.cy/"],
      ["Bank of Cyprus", "Banking products and services.", "https://www.bankofcyprus.com/"],
      ["Hellenic Bank", "Banking and financial services.", "https://www.hellenicbank.com/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information.", "https://www.moh.gov.cy/"],
      ["Health Insurance Organisation", "Healthcare system and insurance information.", "https://www.gesy.org.cy/"]
    ],
    food: [],
    technology: [
      ["Cyprus Telecommunications Authority", "Telecom and connectivity services.", "https://www.cyta.com.cy/"],
      ["Office of the Commissioner of Electronic Communications", "Communications regulation.", "https://ocecpr.ee.cy/"]
    ],
    property: [
      ["Bazaraki", "Classified listings and property discovery.", "https://www.bazaraki.com/"],
      ["Index.cy", "Property and local business listings.", "https://index.cy/"]
    ],
    transport: [
      ["Cyprus Public Transport", "Public bus routes and passenger information.", "https://www.publictransport.com.cy/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- GEORGIA 🇬🇪 ---------- */

window.VYRO_COUNTRIES["Georgia"] = {
  name: "Georgia",
  flag: "🇬🇪",
  code: "GE",
  region: "West Asia",
  description: "Georgia government portals, education, jobs, banking and tourism websites.",
  resources: {
    government: [
      ["Government of Georgia", "Official government information.", "https://www.gov.ge/"],
      ["Public Service Hall", "Public administrative and citizen services.", "https://psh.gov.ge/"],
      ["Revenue Service", "Tax and customs services.", "https://www.rs.ge/"],
      ["Public Service Development Agency", "Civil registration and identity services.", "https://sda.gov.ge/"]
    ],
    jobs: [
      ["HR.ge", "Job search and recruitment platform.", "https://www.hr.ge/"],
      ["Jobs.ge", "Employment and career discovery.", "https://jobs.ge/"],
      ["LinkedIn", "Professional networking and job discovery.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Extra.ge", "Online shopping marketplace.", "https://extra.ge/"],
      ["MyMarket", "Classified marketplace and retail listings.", "https://www.mymarket.ge/"]
    ],
    education: [
      ["Ministry of Education", "National education policy and information.", "https://mes.gov.ge/"],
      ["Tbilisi State University", "University programmes and research.", "https://www.tsu.ge/en"],
      ["Ilia State University", "Higher education and academic information.", "https://iliauni.edu.ge/en/"]
    ],
    travel: [
      ["Georgia Travel", "Official tourism information and destinations.", "https://georgia.travel/"],
      ["Georgian Airways", "Airline information and flight services.", "https://georgian-airways.com/"],
      ["Tbilisi Airport", "Airport and passenger information.", "https://www.tbilisiairport.com/"]
    ],
    finance: [
      ["National Bank of Georgia", "Central banking and financial information.", "https://nbg.gov.ge/en"],
      ["Bank of Georgia", "Banking and financial services.", "https://bankofgeorgia.ge/"],
      ["TBC Bank", "Banking products and services.", "https://www.tbcbank.ge/"]
    ],
    healthcare: [
      ["Ministry of Internally Displaced Persons, Labour, Health and Social Affairs", "National health information.", "https://www.moh.gov.ge/"],
      ["WHO Georgia", "Public health information and programmes.", "https://www.who.int/countries/geo"]
    ],
    food: [],
    technology: [
      ["Communications Commission", "Telecommunications regulation and information.", "https://comcom.ge/en"],
      ["Magti", "Mobile and broadband services.", "https://www.magticom.ge/"]
    ],
    property: [
      ["MyHome", "Property listings and housing discovery.", "https://www.myhome.ge/"],
      ["SS.ge", "Classified listings and property search.", "https://ss.ge/"]
    ],
    transport: [
      ["Tbilisi Transport Company", "Public transport routes and services.", "https://ttc.com.ge/en"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- IRAN 🇮🇷 ---------- */

window.VYRO_COUNTRIES["Iran"] = {
  name: "Iran",
  flag: "🇮🇷",
  code: "IR",
  region: "Middle East",
  description: "Iranian government information, education, public services and travel resources.",
  resources: {
    government: [
      ["Iran Government", "Official government information and announcements.", "https://dolat.ir/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://en.mfa.gov.ir/"],
      ["National Tax Administration", "Tax information and services.", "https://www.intamedia.ir/"]
    ],
    jobs: [
      ["Iran Talent", "Private-sector job search and career discovery.", "https://www.irantalent.com/"],
      ["Jobvision", "Employment and recruitment platform.", "https://jobvision.ir/"]
    ],
    shopping: [
      ["Digikala", "Online shopping marketplace.", "https://www.digikala.com/"],
      ["Snapp Market", "Online grocery and retail services.", "https://snapp.market/"]
    ],
    education: [
      ["Ministry of Science, Research and Technology", "Higher education and research information.", "https://www.msrt.ir/"],
      ["University of Tehran", "University programmes and research.", "https://ut.ac.ir/en"],
      ["Sharif University of Technology", "Engineering education and research.", "https://en.sharif.edu/"]
    ],
    travel: [
      ["Iran Tourism", "Tourism information and destination discovery.", "https://www.visitiran.ir/"],
      ["Iran Air", "Airline information and flight services.", "https://iranair.com/"]
    ],
    finance: [
      ["Central Bank of Iran", "Central banking and financial information.", "https://www.cbi.ir/"],
      ["Bank Melli Iran", "Banking services and information.", "https://www.bmi.ir/"]
    ],
    healthcare: [
      ["Ministry of Health", "National health information and services.", "https://behdasht.gov.ir/"],
      ["WHO Iran", "Public health information and programmes.", "https://www.who.int/countries/irn"]
    ],
    food: [
      ["Snappfood", "Restaurant discovery and food delivery.", "https://snappfood.ir/"]
    ],
    technology: [
      ["Ministry of Information and Communications Technology", "Telecommunications and digital policy.", "https://www.ict.gov.ir/"],
      ["Hamrah-e Aval", "Mobile connectivity and telecom services.", "https://mci.ir/"]
    ],
    property: [
      ["Divar", "Classified listings including property.", "https://divar.ir/"],
      ["Sheypoor", "Classified marketplace and property listings.", "https://www.sheypoor.com/"]
    ],
    transport: [
      ["Iran Railways", "Railway passenger information and services.", "https://www.rai.ir/"]
    ],
    freelancing: [
      ["Fiverr", "International freelance services marketplace.", "https://www.fiverr.com/"],
      ["GitHub", "Developer collaboration and code hosting.", "https://github.com/"]
    ]
  }
};

/* ---------- IRAQ 🇮🇶 ---------- */

window.VYRO_COUNTRIES["Iraq"] = {
  name: "Iraq",
  flag: "🇮🇶",
  code: "IQ",
  region: "Middle East",
  description: "Iraq government information, education, jobs, finance and public services.",
  resources: {
    government: [
      ["Government of Iraq", "Official government information and announcements.", "https://gds.gov.iq/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://mofa.gov.iq/"],
      ["Iraq National Investment Commission", "Investment information and services.", "https://investpromo.gov.iq/"]
    ],
    jobs: [
      ["United Nations Careers", "International employment opportunities.", "https://careers.un.org/"],
      ["ReliefWeb Jobs", "Humanitarian and development-sector jobs.", "https://reliefweb.int/jobs"]
    ],
    shopping: [],
    education: [
      ["Ministry of Higher Education", "University and higher education information.", "https://mohesr.gov.iq/"],
      ["University of Baghdad", "University programmes and research.", "https://uobaghdad.edu.iq/"]
    ],
    travel: [
      ["Iraq Tourism", "Tourism information and travel destinations.", "https://visit-iraq.com/"],
      ["Iraqi Airways", "National airline and flight information.", "https://www.iraqiairways.com.iq/"]
    ],
    finance: [
      ["Central Bank of Iraq", "Central banking and financial information.", "https://cbi.iq/"],
      ["Trade Bank of Iraq", "Banking services and financial information.", "https://tbi.com.iq/"]
    ],
    healthcare: [
      ["Ministry of Health", "National health information and public services.", "https://moh.gov.iq/"],
      ["WHO Iraq", "Public health information and programmes.", "https://www.who.int/countries/irq"]
    ],
    food: [],
    technology: [
      ["Communications and Media Commission", "Telecommunications and media regulation.", "https://cmc.iq/"]
    ],
    property: [],
    transport: [
      ["Iraqi Airways", "Airline and passenger services.", "https://www.iraqiairways.com.iq/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- ISRAEL 🇮🇱 ---------- */

window.VYRO_COUNTRIES["Israel"] = {
  name: "Israel",
  flag: "🇮🇱",
  code: "IL",
  region: "Middle East",
  description: "Israel government portals, education, jobs, finance and travel information.",
  resources: {
    government: [
      ["Israel Government", "Official government information and services.", "https://www.gov.il/en"],
      ["Population and Immigration Authority", "Immigration and population services.", "https://www.gov.il/en/departments/population_and_immigration_authority"],
      ["Israel Tax Authority", "Tax information and online services.", "https://www.gov.il/en/departments/israel_tax_authority"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://www.gov.il/en/departments/ministry_of_foreign_affairs"]
    ],
    jobs: [
      ["Israel Employment Service", "Employment support and job search information.", "https://www.taasuka.gov.il/"],
      ["AllJobs", "Private-sector job search platform.", "https://www.alljobs.co.il/"],
      ["LinkedIn", "Professional networking and job discovery.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["KSP", "Electronics and consumer technology shopping.", "https://ksp.co.il/"],
      ["Shufersal", "Retail and grocery shopping.", "https://www.shufersal.co.il/"]
    ],
    education: [
      ["Ministry of Education", "National education information and services.", "https://edu.gov.il/"],
      ["Council for Higher Education", "University accreditation and higher education.", "https://che.org.il/en/"],
      ["Hebrew University of Jerusalem", "University programmes and research.", "https://en.huji.ac.il/"],
      ["Tel Aviv University", "Higher education and academic programmes.", "https://english.tau.ac.il/"],
      ["Technion", "Science, engineering and technology education.", "https://www.technion.ac.il/en/"]
    ],
    travel: [
      ["Israel Tourism", "Tourism information and destination discovery.", "https://www.goisrael.com/"],
      ["El Al", "National airline and flight services.", "https://www.elal.com/"],
      ["Israel Railways", "Railway routes and passenger information.", "https://www.rail.co.il/"]
    ],
    finance: [
      ["Bank of Israel", "Central banking and financial information.", "https://www.boi.org.il/en/"],
      ["Bank Hapoalim", "Banking products and services.", "https://www.bankhapoalim.co.il/"],
      ["Leumi", "Banking and financial services.", "https://www.leumi.co.il/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information and services.", "https://www.gov.il/en/departments/ministry_of_health"],
      ["WHO Israel", "Public health information and programmes.", "https://www.who.int/"]
    ],
    food: [],
    technology: [
      ["Ministry of Communications", "Telecommunications and communications policy.", "https://www.gov.il/en/departments/ministry_of_communications"],
      ["Cellcom", "Mobile and connectivity services.", "https://www.cellcom.co.il/"]
    ],
    property: [
      ["Yad2", "Property listings and classified marketplace.", "https://www.yad2.co.il/"],
      ["Madlan", "Property search and real estate information.", "https://www.madlan.co.il/"]
    ],
    transport: [
      ["Israel Railways", "Railway passenger information.", "https://www.rail.co.il/"],
      ["Egged", "Public bus transport information.", "https://www.egged.co.il/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Developer collaboration and code hosting.", "https://github.com/"]
    ]
  }
};

/* ---------- JORDAN 🇯🇴 ---------- */

window.VYRO_COUNTRIES["Jordan"] = {
  name: "Jordan",
  flag: "🇯🇴",
  code: "JO",
  region: "Middle East",
  description: "Jordan government services, education, employment, tourism and banking websites.",
  resources: {
    government: [
      ["Jordan Government", "Official government information and services.", "https://portal.jordan.gov.jo/"],
      ["Ministry of Interior", "Civil status and public administration information.", "https://moi.gov.jo/"],
      ["Income and Sales Tax Department", "Tax information and services.", "https://istd.gov.jo/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://mfa.gov.jo/"]
    ],
    jobs: [
      ["Public Service and Administration Commission", "Public-sector recruitment and employment information.", "https://spac.gov.jo/"],
      ["Akhtaboot", "Job search and recruitment platform.", "https://www.akhtaboot.com/"],
      ["Bayt", "Regional job search and career discovery.", "https://www.bayt.com/"]
    ],
    shopping: [
      ["OpenSooq", "Classified marketplace and local listings.", "https://jo.opensooq.com/"],
      ["Carrefour Jordan", "Retail and grocery shopping.", "https://www.carrefourjordan.com/"]
    ],
    education: [
      ["Ministry of Education", "School education and national education information.", "https://moe.gov.jo/"],
      ["University of Jordan", "University programmes and admissions.", "https://www.ju.edu.jo/"],
      ["Jordan University of Science and Technology", "Higher education and research.", "https://www.just.edu.jo/"],
      ["German Jordanian University", "University programmes and academic information.", "https://www.gju.edu.jo/"]
    ],
    travel: [
      ["Visit Jordan", "Official tourism information and destinations.", "https://international.visitjordan.com/"],
      ["Royal Jordanian", "National airline and flight services.", "https://www.rj.com/"],
      ["Jordan Tourism Board", "Tourism promotion and destination information.", "https://www.jordan.travel/"]
    ],
    finance: [
      ["Central Bank of Jordan", "Central banking and financial information.", "https://www.cbj.gov.jo/"],
      ["Arab Bank", "Banking and financial services.", "https://www.arabbank.com/"],
      ["Housing Bank", "Banking products and services.", "https://hbtf.com/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information and services.", "https://moh.gov.jo/"],
      ["WHO Jordan", "Public health information and programmes.", "https://www.who.int/countries/jor"]
    ],
    food: [
      ["Talabat Jordan", "Food delivery and restaurant discovery.", "https://www.talabat.com/jordan"]
    ],
    technology: [
      ["Telecommunications Regulatory Commission", "Telecom regulation and consumer information.", "https://trc.gov.jo/"],
      ["Zain Jordan", "Telecommunications and digital services.", "https://www.jo.zain.com/"]
    ],
    property: [
      ["OpenSooq Property", "Property listings and housing discovery.", "https://jo.opensooq.com/"],
      ["Bayut Jordan", "Real estate search and property information.", "https://www.bayut.jo/"]
    ],
    transport: [
      ["Land Transport Regulatory Commission", "Public transport and land transport information.", "https://www.ltrc.gov.jo/"],
      ["Amman Bus", "Public bus routes and passenger information.", "https://www.ammanbus.jo/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- KAZAKHSTAN 🇰🇿 ---------- */

window.VYRO_COUNTRIES["Kazakhstan"] = {
  name: "Kazakhstan",
  flag: "🇰🇿",
  code: "KZ",
  region: "Central Asia",
  description: "Kazakhstan government portals, education, jobs, finance and travel resources.",
  resources: {
    government: [
      ["eGov Kazakhstan", "Government services and digital citizen portal.", "https://egov.kz/"],
      ["Government of Kazakhstan", "Official government information.", "https://www.gov.kz/"],
      ["Electronic Licensing", "Government licensing and permit services.", "https://elicense.kz/"],
      ["State Revenue Committee", "Tax and customs information.", "https://kgd.gov.kz/"]
    ],
    jobs: [
      ["Enbek", "National employment and job search platform.", "https://www.enbek.kz/"],
      ["HeadHunter Kazakhstan", "Private-sector job discovery.", "https://hh.kz/"],
      ["LinkedIn", "Professional networking and career opportunities.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Kaspi Магазин", "Online shopping and marketplace.", "https://kaspi.kz/"],
      ["Wildberries Kazakhstan", "Online retail marketplace.", "https://www.wildberries.kz/"],
      ["Satu.kz", "Online marketplace and retail listings.", "https://satu.kz/"]
    ],
    education: [
      ["Ministry of Science and Higher Education", "Higher education and research information.", "https://www.gov.kz/memleket/entities/sci?lang=en"],
      ["Nazarbayev University", "University programmes and research.", "https://nu.edu.kz/"],
      ["Al-Farabi Kazakh National University", "Higher education and academic programmes.", "https://www.kaznu.kz/"],
      ["Bolashak Scholarship", "International education scholarship information.", "https://bolashak.gov.kz/"]
    ],
    travel: [
      ["Kazakhstan Tourism", "Official tourism information and destinations.", "https://qaztourism.kz/"],
      ["Air Astana", "National airline and flight booking.", "https://airastana.com/"],
      ["Kazakhstan Temir Zholy", "Railway services and passenger information.", "https://railways.kz/"]
    ],
    finance: [
      ["National Bank of Kazakhstan", "Central banking and financial information.", "https://nationalbank.kz/"],
      ["Halyk Bank", "Banking products and services.", "https://halykbank.kz/"],
      ["Kaspi", "Digital financial services and payments.", "https://kaspi.kz/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information.", "https://www.gov.kz/memleket/entities/dsm?lang=en"],
      ["WHO Kazakhstan", "Public health information and programmes.", "https://www.who.int/countries/kaz"]
    ],
    food: [
      ["Wolt Kazakhstan", "Restaurant discovery and food delivery.", "https://wolt.com/"]
    ],
    technology: [
      ["Ministry of Digital Development", "Digital policy and government technology information.", "https://www.gov.kz/"],
      ["Beeline Kazakhstan", "Telecommunications and digital services.", "https://beeline.kz/"]
    ],
    property: [
      ["Krisha.kz", "Property listings and real estate discovery.", "https://krisha.kz/"],
      ["OLX Kazakhstan", "Classified listings and property search.", "https://www.olx.kz/"]
    ],
    transport: [
      ["Kazakhstan Temir Zholy", "National railway information.", "https://railways.kz/"],
      ["Astana LRT", "Urban transport project information.", "https://www.gov.kz/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Developer collaboration and code hosting.", "https://github.com/"]
    ]
  }
};

/* ---------- KUWAIT 🇰🇼 ---------- */

window.VYRO_COUNTRIES["Kuwait"] = {
  name: "Kuwait",
  flag: "🇰🇼",
  code: "KW",
  region: "Middle East",
  description: "Kuwait government services, jobs, education, banking and travel information.",
  resources: {
    government: [
      ["Kuwait Government Online", "Official government information and services.", "https://e.gov.kw/"],
      ["Ministry of Interior", "Civil ID, residency and public security information.", "https://www.moi.gov.kw/"],
      ["Public Authority for Civil Information", "Civil identification services.", "https://www.paci.gov.kw/"],
      ["Ministry of Finance", "Government financial information.", "https://www.mof.gov.kw/"]
    ],
    jobs: [
      ["Civil Service Commission", "Government recruitment and employment information.", "https://www.csc.gov.kw/"],
      ["Bayt Kuwait", "Regional employment and job search.", "https://www.bayt.com/en/kuwait/"],
      ["GulfTalent", "Professional job discovery in the Gulf region.", "https://www.gulftalent.com/"]
    ],
    shopping: [
      ["Xcite", "Electronics and technology shopping.", "https://www.xcite.com/"],
      ["Lulu Hypermarket", "Retail and grocery shopping.", "https://www.luluhypermarket.com/"]
    ],
    education: [
      ["Ministry of Education", "National school education information.", "https://www.moe.edu.kw/"],
      ["Kuwait University", "University programmes and admissions.", "https://www.ku.edu.kw/"],
      ["Public Authority for Applied Education", "Technical and applied education.", "https://www.paaet.edu.kw/"]
    ],
    travel: [
      ["Kuwait Tourism", "Tourism information and destination discovery.", "https://www.visit-kuwait.com/"],
      ["Kuwait Airways", "National airline and flight booking.", "https://www.kuwaitairways.com/"],
      ["Jazeera Airways", "Flight information and booking.", "https://www.jazeeraairways.com/"]
    ],
    finance: [
      ["Central Bank of Kuwait", "Central banking and financial information.", "https://www.cbk.gov.kw/"],
      ["National Bank of Kuwait", "Banking services and information.", "https://www.nbk.com/"],
      ["Kuwait Finance House", "Banking and financial services.", "https://www.kfh.com/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information and services.", "https://www.moh.gov.kw/"],
      ["WHO Kuwait", "Public health information and programmes.", "https://www.who.int/countries/kwt"]
    ],
    food: [
      ["Talabat Kuwait", "Restaurant discovery and food delivery.", "https://www.talabat.com/kuwait"]
    ],
    technology: [
      ["Communications and Information Technology Regulatory Authority", "Telecommunications and digital regulation.", "https://www.citra.gov.kw/"],
      ["Zain Kuwait", "Mobile and digital services.", "https://www.kw.zain.com/"],
      ["Ooredoo Kuwait", "Telecommunications and connectivity.", "https://www.ooredoo.com.kw/"]
    ],
    property: [
      ["4Sale", "Classified listings and property discovery.", "https://www.q84sale.com/"],
      ["Property Finder Kuwait", "Property search and real estate listings.", "https://www.propertyfinder.com.kw/"]
    ],
    transport: [
      ["Kuwait Public Transport Company", "Bus and public transport information.", "https://www.kptc.com.kw/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- KYRGYZSTAN 🇰🇬 ---------- */

window.VYRO_COUNTRIES["Kyrgyzstan"] = {
  name: "Kyrgyzstan",
  flag: "🇰🇬",
  code: "KG",
  region: "Central Asia",
  description: "Kyrgyzstan government, education, employment, finance and travel information.",
  resources: {
    government: [
      ["Government of Kyrgyzstan", "Official government information and services.", "https://www.gov.kg/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://mfa.gov.kg/"],
      ["State Tax Service", "Tax information and services.", "https://sti.gov.kg/"]
    ],
    jobs: [
      ["Ministry of Labour", "Employment and labour information.", "https://mlsp.gov.kg/"],
      ["HeadHunter Kyrgyzstan", "Private-sector job search.", "https://headhunter.kg/"]
    ],
    shopping: [
      ["Lalafo", "Classified marketplace and local shopping.", "https://lalafo.kg/"]
    ],
    education: [
      ["Ministry of Education", "National education information.", "https://edu.gov.kg/"],
      ["Kyrgyz National University", "University programmes and academic information.", "https://www.knu.kg/"],
      ["American University of Central Asia", "Higher education and admissions.", "https://auca.kg/"]
    ],
    travel: [
      ["Kyrgyzstan Tourism", "Tourism information and destinations.", "https://www.kyrgyzstan.travel/"],
      ["Manas International Airport", "Airport and passenger information.", "https://www.airport.kg/"]
    ],
    finance: [
      ["National Bank of the Kyrgyz Republic", "Central banking and financial information.", "https://www.nbkr.kg/"],
      ["Optima Bank", "Banking services and customer information.", "https://optimabank.kg/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information.", "https://med.kg/"],
      ["WHO Kyrgyzstan", "Public health information and programmes.", "https://www.who.int/countries/kgz"]
    ],
    food: [],
    technology: [
      ["State Communications Agency", "Telecommunications and communications information.", "https://nas.gov.kg/"],
      ["Mega", "Mobile connectivity and digital services.", "https://mega24.kg/"]
    ],
    property: [
      ["House.kg", "Property listings and real estate discovery.", "https://www.house.kg/"],
      ["Lalafo Property", "Classified property listings.", "https://lalafo.kg/"]
    ],
    transport: [
      ["Bishkek Public Transport", "Public transport information.", "https://bishkek.gov.kg/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- LAOS 🇱🇦 ---------- */

window.VYRO_COUNTRIES["Laos"] = {
  name: "Laos",
  flag: "🇱🇦",
  code: "LA",
  region: "Southeast Asia",
  description: "Laos government, education, employment, tourism and public information websites.",
  resources: {
    government: [
      ["Lao Government", "Official government information and public announcements.", "https://www.gov.la/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://www.mofa.gov.la/"],
      ["Ministry of Finance", "Government finance and public information.", "https://www.mof.gov.la/"]
    ],
    jobs: [
      ["Ministry of Labour and Social Welfare", "Employment and labour information.", "https://www.molsw.gov.la/"],
      ["UN Careers", "International employment opportunities.", "https://careers.un.org/"]
    ],
    shopping: [],
    education: [
      ["Ministry of Education and Sports", "Education policy and school information.", "https://moes.edu.la/"],
      ["National University of Laos", "University programmes and academic information.", "https://www.nuol.edu.la/"]
    ],
    travel: [
      ["Lao Tourism", "Tourism information and destinations.", "https://www.tourismlaos.org/"],
      ["Lao Airlines", "National airline and flight information.", "https://www.laoairlines.com/"],
      ["Lao-China Railway", "Railway information and passenger services.", "https://www.lcrc.gov.la/"]
    ],
    finance: [
      ["Bank of the Lao PDR", "Central banking and financial information.", "https://www.bol.gov.la/"],
      ["BCEL", "Banking services and customer information.", "https://www.bcel.com.la/"]
    ],
    healthcare: [
      ["Ministry of Health", "National health information and services.", "https://moh.gov.la/"],
      ["WHO Laos", "Public health information and programmes.", "https://www.who.int/countries/lao"]
    ],
    food: [],
    technology: [
      ["Lao Telecom", "Telecommunications and connectivity services.", "https://www.laotel.com/"],
      ["Ministry of Technology and Communications", "Digital and communications policy.", "https://mtc.gov.la/"]
    ],
    property: [],
    transport: [
      ["Lao-China Railway", "Railway passenger information.", "https://www.lcrc.gov.la/"],
      ["Lao Airlines", "Air transport information.", "https://www.laoairlines.com/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- LEBANON 🇱🇧 ---------- */

window.VYRO_COUNTRIES["Lebanon"] = {
  name: "Lebanon",
  flag: "🇱🇧",
  code: "LB",
  region: "Middle East",
  description: "Lebanon government, education, employment, banking and travel resources.",
  resources: {
    government: [
      ["Lebanon Government", "Official government information and services.", "https://www.dawlati.gov.lb/"],
      ["General Security", "Passport, visa and residency information.", "https://www.general-security.gov.lb/"],
      ["Ministry of Finance", "Tax and public finance information.", "https://www.finance.gov.lb/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular services.", "https://www.mfa.gov.lb/"]
    ],
    jobs: [
      ["National Employment Office", "Employment and labour information.", "https://www.neo.gov.lb/"],
      ["Bayt Lebanon", "Regional job search and recruitment.", "https://www.bayt.com/en/lebanon/"],
      ["HireLebanese", "Employment and career discovery.", "https://hirelebanese.com/"]
    ],
    shopping: [
      ["Toters", "Local shopping and delivery services.", "https://www.totersapp.com/"]
    ],
    education: [
      ["Ministry of Education", "National education information.", "https://www.mehe.gov.lb/"],
      ["American University of Beirut", "University programmes and research.", "https://www.aub.edu.lb/"],
      ["Lebanese University", "Public university programmes and admissions.", "https://www.ul.edu.lb/"]
    ],
    travel: [
      ["Lebanon Tourism", "Tourism information and destinations.", "https://www.destinationlebanon.gov.lb/"],
      ["Middle East Airlines", "National airline and flight services.", "https://www.mea.com.lb/"],
      ["Beirut Airport", "Airport and passenger information.", "https://www.beirutairport.gov.lb/"]
    ],
    finance: [
      ["Banque du Liban", "Central banking and financial information.", "https://www.bdl.gov.lb/"],
      ["Bank Audi", "Banking information and services.", "https://www.bankaudigroup.com/"],
      ["Byblos Bank", "Banking products and services.", "https://www.byblosbank.com/"]
    ],
    healthcare: [
      ["Ministry of Public Health", "National healthcare information.", "https://www.moph.gov.lb/"],
      ["WHO Lebanon", "Public health information and programmes.", "https://www.who.int/countries/lbn"]
    ],
    food: [
      ["Toters", "Restaurant discovery and local delivery.", "https://www.totersapp.com/"]
    ],
    technology: [
      ["Telecommunications Regulatory Authority", "Telecom regulation and information.", "https://www.tra.gov.lb/"],
      ["Touch", "Mobile connectivity and digital services.", "https://www.touch.com.lb/"]
    ],
    property: [
      ["Property Finder Lebanon", "Property listings and real estate discovery.", "https://www.propertyfinder.com.lb/"],
      ["OLX Lebanon", "Classified marketplace and property listings.", "https://www.olx.com.lb/"]
    ],
    transport: [
      ["Railway and Public Transport Authority", "Public transport information.", "https://www.railway.gov.lb/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- MONGOLIA 🇲🇳 ---------- */

window.VYRO_COUNTRIES["Mongolia"] = {
  name: "Mongolia",
  flag: "🇲🇳",
  code: "MN",
  region: "East Asia",
  description: "Mongolia government portals, education, jobs, banking and travel resources.",
  resources: {
    government: [
      ["Government of Mongolia", "Official government information.", "https://mongolia.gov.mn/"],
      ["E-Mongolia", "Digital government services and citizen portal.", "https://e-mongolia.mn/"],
      ["Immigration Agency", "Immigration and residence information.", "https://immigration.gov.mn/"],
      ["General Department of Taxation", "Tax information and services.", "https://mta.gov.mn/"]
    ],
    jobs: [
      ["Labour and Welfare Services", "Employment and labour information.", "https://mlsp.gov.mn/"],
      ["Zangia", "Job search and recruitment platform.", "https://www.zangia.mn/"]
    ],
    shopping: [
      ["Shoppy", "Online shopping marketplace.", "https://shoppy.mn/"],
      ["Unegui", "Classified marketplace and local listings.", "https://www.unegui.mn/"]
    ],
    education: [
      ["Ministry of Education", "National education information.", "https://moe.gov.mn/"],
      ["National University of Mongolia", "University programmes and research.", "https://www.num.edu.mn/"],
      ["Mongolian University of Science and Technology", "Technical education and research.", "https://must.edu.mn/"]
    ],
    travel: [
      ["Mongolia Tourism", "Tourism information and travel destinations.", "https://www.mongolia.travel/"],
      ["MIAT Mongolian Airlines", "National airline and flight services.", "https://www.miat.com/"]
    ],
    finance: [
      ["Bank of Mongolia", "Central banking and financial information.", "https://www.mongolbank.mn/"],
      ["Khan Bank", "Banking products and services.", "https://www.khanbank.com/"],
      ["Golomt Bank", "Banking and financial services.", "https://www.golomtbank.com/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information.", "https://moh.gov.mn/"],
      ["WHO Mongolia", "Public health information and programmes.", "https://www.who.int/countries/mng"]
    ],
    food: [],
    technology: [
      ["Communications Regulatory Commission", "Telecom and communications regulation.", "https://crc.gov.mn/"],
      ["Mobicom", "Mobile connectivity and digital services.", "https://www.mobicom.mn/"]
    ],
    property: [
      ["Unegui Property", "Classified property and rental listings.", "https://www.unegui.mn/"]
    ],
    transport: [
      ["Ulaanbaatar Railway", "Railway services and passenger information.", "https://www.ubtz.mn/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- MYANMAR 🇲🇲 ---------- */

window.VYRO_COUNTRIES["Myanmar"] = {
  name: "Myanmar",
  flag: "🇲🇲",
  code: "MM",
  region: "Southeast Asia",
  description: "Myanmar public information, education, travel and selected digital resources.",
  resources: {
    government: [
      ["Myanmar National Portal", "Public information and government announcements.", "https://myanmar.gov.mm/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://www.mofa.gov.mm/"],
      ["Department of Immigration", "Immigration and passport information.", "https://www.mip.gov.mm/"]
    ],
    jobs: [
      ["JobNet Myanmar", "Job search and recruitment platform.", "https://www.jobnet.com.mm/"],
      ["MyJobs", "Employment and career discovery.", "https://www.myjobs.com.mm/"]
    ],
    shopping: [
      ["City Mart", "Retail and grocery shopping.", "https://www.citymart.com.mm/"]
    ],
    education: [
      ["Ministry of Education", "Education information and public resources.", "https://www.moe.gov.mm/"],
      ["University of Yangon", "University programmes and academic information.", "https://www.uy.edu.mm/"]
    ],
    travel: [
      ["Myanmar Tourism", "Tourism information and destination discovery.", "https://tourism.gov.mm/"],
      ["Myanmar National Airlines", "Airline information and flight services.", "https://www.flymna.com/"]
    ],
    finance: [
      ["Central Bank of Myanmar", "Central banking and financial information.", "https://www.cbm.gov.mm/"],
      ["KBZ Bank", "Banking products and customer services.", "https://www.kbzbank.com/"]
    ],
    healthcare: [
      ["Ministry of Health", "Public health information.", "https://moh.gov.mm/"],
      ["WHO Myanmar", "Public health information and programmes.", "https://www.who.int/countries/mmr"]
    ],
    food: [],
    technology: [
      ["Myanmar Posts and Telecommunications", "Telecommunications and connectivity services.", "https://www.mpt.com.mm/"],
      ["ATOM Myanmar", "Mobile and digital services.", "https://www.atom.com.mm/"]
    ],
    property: [
      ["ShweProperty", "Property listings and real estate discovery.", "https://www.shweproperty.com/"],
      ["iMyanmarHouse", "Property search and housing listings.", "https://www.imyanmarhouse.com/"]
    ],
    transport: [
      ["Myanmar Railways", "Railway information and passenger services.", "https://www.railways.gov.mm/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- OMAN 🇴🇲 ---------- */

window.VYRO_COUNTRIES["Oman"] = {
  name: "Oman",
  flag: "🇴🇲",
  code: "OM",
  region: "Middle East",
  description: "Oman government services, jobs, education, travel and finance websites.",
  resources: {
    government: [
      ["Oman Government", "Official government information and digital services.", "https://www.oman.om/"],
      ["Royal Oman Police", "Identity, passport and public safety information.", "https://www.rop.gov.om/"],
      ["Tax Authority", "Tax information and services.", "https://taxoman.gov.om/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://www.fm.gov.om/"]
    ],
    jobs: [
      ["Ministry of Labour", "Employment and labour services.", "https://www.mol.gov.om/"],
      ["Oman Jobs", "Employment and career discovery.", "https://www.omanjobs.om/"],
      ["LinkedIn", "Professional networking and job discovery.", "https://www.linkedin.com/"]
    ],
    shopping: [
      ["Lulu Oman", "Retail and grocery shopping.", "https://www.luluhypermarket.com/"],
      ["Sharaf DG Oman", "Electronics and technology shopping.", "https://oman.sharafdg.com/"]
    ],
    education: [
      ["Ministry of Education", "School education and national information.", "https://home.moe.gov.om/"],
      ["Sultan Qaboos University", "University programmes and research.", "https://www.squ.edu.om/"],
      ["Higher Education Admission Centre", "Higher education admissions information.", "https://www.heac.gov.om/"]
    ],
    travel: [
      ["Experience Oman", "Official tourism information and destinations.", "https://experienceoman.om/"],
      ["Oman Air", "National airline and flight booking.", "https://www.omanair.com/"],
      ["SalamAir", "Airline information and flight services.", "https://www.salamair.com/"]
    ],
    finance: [
      ["Central Bank of Oman", "Central banking and financial information.", "https://cbo.gov.om/"],
      ["Bank Muscat", "Banking products and services.", "https://www.bankmuscat.com/"],
      ["National Bank of Oman", "Banking and financial services.", "https://www.nbo.om/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information and services.", "https://www.moh.gov.om/"],
      ["WHO Oman", "Public health information and programmes.", "https://www.who.int/countries/omn"]
    ],
    food: [
      ["Talabat Oman", "Food delivery and restaurant discovery.", "https://www.talabat.com/oman"]
    ],
    technology: [
      ["Telecommunications Regulatory Authority", "Telecom regulation and consumer information.", "https://www.tra.gov.om/"],
      ["Omantel", "Telecommunications and connectivity services.", "https://www.omantel.om/"],
      ["Ooredoo Oman", "Mobile and broadband services.", "https://www.ooredoo.om/"]
    ],
    property: [
      ["OpenSooq Oman", "Classified property and local listings.", "https://om.opensooq.com/"],
      ["Property Finder Oman", "Property search and real estate listings.", "https://www.propertyfinder.om/"]
    ],
    transport: [
      ["Mwasalat", "Public bus routes and passenger information.", "https://mwasalat.om/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- PALESTINE 🇵🇸 ---------- */

window.VYRO_COUNTRIES["Palestine"] = {
  name: "Palestine",
  flag: "🇵🇸",
  code: "PS",
  region: "Middle East",
  description: "Palestinian public information, education, employment and international service resources.",
  resources: {
    government: [
      ["Palestinian Government", "Official government information and announcements.", "https://www.palestinecabinet.gov.ps/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://www.mofa.pna.ps/"],
      ["Palestinian Central Bureau of Statistics", "National statistics and data.", "https://www.pcbs.gov.ps/"]
    ],
    jobs: [
      ["Palestinian Employment Fund", "Employment and labour market information.", "https://www.pef.ps/"],
      ["UN Careers", "International employment opportunities.", "https://careers.un.org/"],
      ["ReliefWeb Jobs", "Humanitarian and development-sector opportunities.", "https://reliefweb.int/jobs"]
    ],
    shopping: [],
    education: [
      ["Ministry of Education", "Education policy and school information.", "https://www.moe.edu.ps/"],
      ["Birzeit University", "University programmes and academic information.", "https://www.birzeit.edu/"],
      ["An-Najah National University", "Higher education and research.", "https://www.najah.edu/"]
    ],
    travel: [
      ["Palestine Tourism", "Tourism information and cultural destinations.", "https://visitpalestine.ps/"],
      ["Palestine Ministry of Tourism", "Tourism and heritage information.", "https://www.mota.ps/"]
    ],
    finance: [
      ["Palestine Monetary Authority", "Financial regulation and banking information.", "https://www.pma.ps/"],
      ["Bank of Palestine", "Banking products and services.", "https://www.bankofpalestine.com/"]
    ],
    healthcare: [
      ["Ministry of Health", "Public health information and services.", "https://www.moh.gov.ps/"],
      ["WHO occupied Palestinian territory", "Public health information and programmes.", "https://www.who.int/countries/pse"]
    ],
    food: [],
    technology: [
      ["Palestine Telecommunications", "Telecommunications and digital services.", "https://www.paltel.ps/"],
      ["Ooredoo Palestine", "Mobile and connectivity services.", "https://www.ooredoo.ps/"]
    ],
    property: [],
    transport: [],
    freelancing: [
      ["Fiverr", "International freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "International freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Developer collaboration and code hosting.", "https://github.com/"]
    ]
  }
};

/* ---------- QATAR 🇶🇦 ---------- */

window.VYRO_COUNTRIES["Qatar"] = {
  name: "Qatar",
  flag: "🇶🇦",
  code: "QA",
  region: "Middle East",
  description: "Qatar government portals, jobs, education, finance and tourism resources.",
  resources: {
    government: [
      ["Hukoomi", "Qatar's official government services portal.", "https://hukoomi.gov.qa/"],
      ["Ministry of Interior", "Identity, residency and public services.", "https://portal.moi.gov.qa/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://mofa.gov.qa/"],
      ["General Tax Authority", "Tax information and services.", "https://www.gta.gov.qa/"]
    ],
    jobs: [
      ["Government Jobs", "Public-sector recruitment information.", "https://www.gov.qa/"],
      ["Qatar Living Jobs", "Local job search and employment discovery.", "https://www.qatarliving.com/jobs"],
      ["Bayt Qatar", "Regional employment and job search.", "https://www.bayt.com/en/qatar/"]
    ],
    shopping: [
      ["Lulu Qatar", "Retail and grocery shopping.", "https://www.luluhypermarket.com/"],
      ["Carrefour Qatar", "Retail and supermarket shopping.", "https://www.carrefourqatar.com/"]
    ],
    education: [
      ["Ministry of Education", "National education information and services.", "https://www.edu.gov.qa/"],
      ["Qatar University", "University programmes and admissions.", "https://www.qu.edu.qa/"],
      ["Hamad Bin Khalifa University", "Higher education and research.", "https://www.hbku.edu.qa/"],
      ["Qatar Foundation", "Education, research and community programmes.", "https://www.qf.org.qa/"]
    ],
    travel: [
      ["Visit Qatar", "Official tourism information and destinations.", "https://visitqatar.com/"],
      ["Qatar Airways", "National airline and flight booking.", "https://www.qatarairways.com/"],
      ["Hamad International Airport", "Airport and passenger information.", "https://dohahamadairport.com/"]
    ],
    finance: [
      ["Qatar Central Bank", "Central banking and financial information.", "https://www.qcb.gov.qa/"],
      ["Qatar National Bank", "Banking products and services.", "https://www.qnb.com/"],
      ["Commercial Bank Qatar", "Banking and financial services.", "https://www.cbq.qa/"]
    ],
    healthcare: [
      ["Ministry of Public Health", "National healthcare information and services.", "https://www.moph.gov.qa/"],
      ["Hamad Medical Corporation", "Public hospital and healthcare information.", "https://www.hamad.qa/"],
      ["WHO Qatar", "Public health information and programmes.", "https://www.who.int/countries/qat"]
    ],
    food: [
      ["Talabat Qatar", "Restaurant discovery and food delivery.", "https://www.talabat.com/qatar"],
      ["Snoonu", "Local delivery and service platform.", "https://snoonu.com/"]
    ],
    technology: [
      ["Communications Regulatory Authority", "Telecommunications and digital regulation.", "https://www.cra.gov.qa/"],
      ["Ooredoo Qatar", "Mobile and broadband services.", "https://www.ooredoo.qa/"],
      ["Vodafone Qatar", "Telecommunications and digital services.", "https://www.vodafone.qa/"]
    ],
    property: [
      ["Property Finder Qatar", "Property listings and real estate discovery.", "https://www.propertyfinder.qa/"],
      ["Qatar Living Property", "Property listings and housing information.", "https://www.qatarliving.com/properties"]
    ],
    transport: [
      ["Qatar Rail", "Metro and rail passenger information.", "https://www.qr.com.qa/"],
      ["Mowasalat", "Public transport and taxi services.", "https://www.mowasalat.com/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- SAUDI ARABIA 🇸🇦 ---------- */

window.VYRO_COUNTRIES["Saudi Arabia"] = {
  name: "Saudi Arabia",
  flag: "🇸🇦",
  code: "SA",
  region: "Middle East",
  description: "Saudi government services, jobs, universities, shopping and travel resources.",
  resources: {
    government: [
      ["Saudi National Portal", "Government information and digital services.", "https://www.my.gov.sa/"],
      ["Absher", "Government identity and public services portal.", "https://www.absher.sa/"],
      ["Ministry of Interior", "Identity, residency and public security services.", "https://www.moi.gov.sa/"],
      ["ZATCA", "Tax, customs and zakat information.", "https://zatca.gov.sa/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and visa information.", "https://www.mofa.gov.sa/"]
    ],
    jobs: [
      ["Jadarat", "National employment and job matching services.", "https://jadarat.sa/"],
      ["Ministry of Human Resources", "Labour and employment services.", "https://www.hrsd.gov.sa/"],
      ["Bayt Saudi Arabia", "Regional job search and career discovery.", "https://www.bayt.com/en/saudi-arabia/"],
      ["GulfTalent", "Professional job opportunities in the Gulf.", "https://www.gulftalent.com/"]
    ],
    shopping: [
      ["Amazon Saudi Arabia", "Online shopping marketplace.", "https://www.amazon.sa/"],
      ["Noon", "Online shopping and retail marketplace.", "https://www.noon.com/saudi-en/"],
      ["Jarir", "Books, electronics and technology shopping.", "https://www.jarir.com/sa-en/"],
      ["Extra", "Electronics and appliances shopping.", "https://www.extra.com/"]
    ],
    education: [
      ["Ministry of Education", "National education policy and services.", "https://www.moe.gov.sa/"],
      ["King Saud University", "University programmes and research.", "https://ksu.edu.sa/"],
      ["King Abdulaziz University", "Higher education and admissions.", "https://www.kau.edu.sa/"],
      ["Study in Saudi", "International student and university information.", "https://studyinsaudi.moe.gov.sa/"]
    ],
    travel: [
      ["Saudi Tourism", "Official tourism information and destinations.", "https://www.visitsaudi.com/"],
      ["Saudi Arabian Airlines", "National airline and flight booking.", "https://www.saudia.com/"],
      ["Flynas", "Airline information and flight services.", "https://www.flynas.com/"],
      ["Haramain High Speed Railway", "Railway passenger information and booking.", "https://sar.hhr.sa/"]
    ],
    finance: [
      ["Saudi Central Bank", "Central banking and financial regulation.", "https://www.sama.gov.sa/"],
      ["Saudi National Bank", "Banking products and services.", "https://www.alahli.com/"],
      ["Al Rajhi Bank", "Banking and financial services.", "https://www.alrajhibank.com.sa/"],
      ["Riyad Bank", "Banking services and customer information.", "https://www.riyadbank.com/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information and services.", "https://www.moh.gov.sa/"],
      ["Sehhaty", "Digital healthcare services and information.", "https://www.sehhaty.sa/"],
      ["WHO Saudi Arabia", "Public health information and programmes.", "https://www.who.int/countries/sau"]
    ],
    food: [
      ["HungerStation", "Restaurant discovery and food delivery.", "https://hungerstation.com/"],
      ["Jahez", "Food delivery and restaurant services.", "https://jahez.net/"]
    ],
    technology: [
      ["Communications, Space and Technology Commission", "Telecom and digital regulation.", "https://www.cst.gov.sa/"],
      ["STC", "Telecommunications and digital services.", "https://www.stc.com.sa/"],
      ["Mobily", "Mobile and broadband services.", "https://www.mobily.com.sa/"]
    ],
    property: [
      ["Aqar", "Property listings and real estate discovery.", "https://sa.aqar.fm/"],
      ["Bayut Saudi Arabia", "Property search and housing listings.", "https://www.bayut.sa/"]
    ],
    transport: [
      ["Saudi Railways", "National railway information and passenger services.", "https://www.sar.com.sa/"],
      ["Riyadh Metro", "Metro routes and passenger information.", "https://www.rcrc.gov.sa/"],
      ["SAPTCO", "Intercity and public bus transport services.", "https://www.saptco.com.sa/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Developer collaboration and code hosting.", "https://github.com/"]
    ]
  }
};

/* ---------- SYRIA 🇸🇾 ---------- */

window.VYRO_COUNTRIES["Syria"] = {
  name: "Syria",
  flag: "🇸🇾",
  code: "SY",
  region: "Middle East",
  description: "Public information, education, humanitarian and international resources related to Syria.",
  resources: {
    government: [
      ["Syrian Government Information", "Public government information and announcements.", "https://sana.sy/en/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://mofaex.gov.sy/"]
    ],
    jobs: [
      ["UN Careers", "International employment opportunities.", "https://careers.un.org/"],
      ["ReliefWeb Jobs", "Humanitarian and development-sector jobs.", "https://reliefweb.int/jobs"]
    ],
    shopping: [],
    education: [
      ["Ministry of Education", "Education information and public announcements.", "https://moed.gov.sy/"],
      ["University of Damascus", "University programmes and academic information.", "https://www.damascusuniversity.edu.sy/"]
    ],
    travel: [
      ["Syrian Arab Airlines", "Airline information and flight services.", "https://www.syriaair.com/"]
    ],
    finance: [
      ["Central Bank of Syria", "Central banking and financial information.", "https://www.cb.gov.sy/"]
    ],
    healthcare: [
      ["Ministry of Health", "Public health information and services.", "https://moh.gov.sy/"],
      ["WHO Syria", "Public health information and programmes.", "https://www.who.int/countries/syr"]
    ],
    food: [],
    technology: [],
    property: [],
    transport: [],
    freelancing: [
      ["Fiverr", "International freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "International freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- TAJIKISTAN 🇹🇯 ---------- */

window.VYRO_COUNTRIES["Tajikistan"] = {
  name: "Tajikistan",
  flag: "🇹🇯",
  code: "TJ",
  region: "Central Asia",
  description: "Tajikistan government, education, employment, finance and travel resources.",
  resources: {
    government: [
      ["Government of Tajikistan", "Official government information.", "https://www.gov.tj/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://mfa.tj/"],
      ["Tax Committee", "Tax information and public services.", "https://andoz.tj/"]
    ],
    jobs: [
      ["Ministry of Labour", "Employment and labour information.", "https://mehnat.tj/"],
      ["UN Careers", "International employment opportunities.", "https://careers.un.org/"]
    ],
    shopping: [],
    education: [
      ["Ministry of Education and Science", "Education policy and academic information.", "https://maorif.tj/"],
      ["Tajik National University", "University programmes and research.", "https://tnu.tj/"]
    ],
    travel: [
      ["Tajikistan Tourism", "Tourism information and destinations.", "https://traveltajikistan.tj/"],
      ["Somon Air", "Airline information and flight services.", "https://somonair.com/"]
    ],
    finance: [
      ["National Bank of Tajikistan", "Central banking and financial information.", "https://nbt.tj/"],
      ["Amonatbank", "Banking products and services.", "https://amonatbank.tj/"]
    ],
    healthcare: [
      ["Ministry of Health", "National health information.", "https://moh.tj/"],
      ["WHO Tajikistan", "Public health information and programmes.", "https://www.who.int/countries/tjk"]
    ],
    food: [],
    technology: [
      ["Communications Service", "Telecommunications and communications information.", "https://cs.gov.tj/"],
      ["Tcell", "Mobile and connectivity services.", "https://www.tcell.tj/"]
    ],
    property: [],
    transport: [
      ["Tajikistan Railways", "Railway passenger information.", "https://railway.tj/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- TIMOR-LESTE 🇹🇱 ---------- */

window.VYRO_COUNTRIES["Timor-Leste"] = {
  name: "Timor-Leste",
  flag: "🇹🇱",
  code: "TL",
  region: "Southeast Asia",
  description: "Timor-Leste government, education, tourism and public information resources.",
  resources: {
    government: [
      ["Government of Timor-Leste", "Official government information and services.", "https://timor-leste.gov.tl/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://www.mnec.gov.tl/"]
    ],
    jobs: [
      ["UN Careers", "International employment opportunities.", "https://careers.un.org/"],
      ["ReliefWeb Jobs", "Humanitarian and development-sector opportunities.", "https://reliefweb.int/jobs"]
    ],
    shopping: [],
    education: [
      ["Ministry of Education", "Education policy and public information.", "https://www.moe.gov.tl/"],
      ["National University of Timor Lorosa'e", "University programmes and academic information.", "https://untl.edu.tl/"]
    ],
    travel: [
      ["Timor-Leste Tourism", "Tourism information and travel destinations.", "https://www.timorleste.tl/"],
      ["Airnorth", "Regional flight information.", "https://www.airnorth.com.au/"]
    ],
    finance: [
      ["Central Bank of Timor-Leste", "Central banking and financial information.", "https://www.bancocentral.tl/"]
    ],
    healthcare: [
      ["Ministry of Health", "National health information and services.", "https://www.moh.gov.tl/"],
      ["WHO Timor-Leste", "Public health information and programmes.", "https://www.who.int/countries/tls"]
    ],
    food: [],
    technology: [
      ["Autoridade Nacional de Comunicações", "Telecommunications regulation and information.", "https://anc.tl/"],
      ["Timor Telecom", "Telecommunications and connectivity services.", "https://www.timortelecom.tl/"]
    ],
    property: [],
    transport: [],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- TURKMENISTAN 🇹🇲 ---------- */

window.VYRO_COUNTRIES["Turkmenistan"] = {
  name: "Turkmenistan",
  flag: "🇹🇲",
  code: "TM",
  region: "Central Asia",
  description: "Turkmenistan government, education, public information and travel resources.",
  resources: {
    government: [
      ["Government of Turkmenistan", "Official government information and announcements.", "https://turkmenistan.gov.tm/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://www.mfa.gov.tm/"]
    ],
    jobs: [
      ["UN Careers", "International employment opportunities.", "https://careers.un.org/"],
      ["ReliefWeb Jobs", "International humanitarian job listings.", "https://reliefweb.int/jobs"]
    ],
    shopping: [],
    education: [
      ["Ministry of Education", "Education policy and public information.", "https://education.gov.tm/"],
      ["Magtymguly Turkmen State University", "University programmes and academic information.", "https://tsu.edu.tm/"]
    ],
    travel: [
      ["Turkmenistan Tourism", "Tourism and travel information.", "https://www.tourism.gov.tm/"],
      ["Turkmenistan Airlines", "National airline and flight information.", "https://turkmenistanairlines.tm/"]
    ],
    finance: [
      ["Central Bank of Turkmenistan", "Central banking and financial information.", "https://www.cbt.tm/"]
    ],
    healthcare: [
      ["Ministry of Health", "Public health information and services.", "https://saglykhm.gov.tm/"],
      ["WHO Turkmenistan", "Public health information and programmes.", "https://www.who.int/countries/tkm"]
    ],
    food: [],
    technology: [
      ["Ministry of Communications", "Telecommunications and communications information.", "https://mincom.gov.tm/"],
      ["Altyn Asyr", "Telecommunications and mobile services.", "https://altynasyr.com.tm/"]
    ],
    property: [],
    transport: [
      ["Turkmenistan Railways", "Railway information and passenger services.", "https://railway.gov.tm/"]
    ],
    freelancing: [
      ["Fiverr", "International freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "International freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- UNITED ARAB EMIRATES 🇦🇪 ---------- */

window.VYRO_COUNTRIES["United Arab Emirates"] = {
  name: "United Arab Emirates",
  flag: "🇦🇪",
  code: "AE",
  region: "Middle East",
  description: "UAE government services, employment, education, shopping, travel and finance portals.",
  resources: {
    government: [
      ["UAE Government Portal", "Official federal government information and digital services.", "https://u.ae/en"],
      ["ICP", "Identity, citizenship, customs and port security services.", "https://icp.gov.ae/en/"],
      ["Dubai Government", "Dubai government services and public information.", "https://www.dubai.ae/"],
      ["Abu Dhabi Government", "Abu Dhabi government services and information.", "https://www.tamm.abudhabi/"],
      ["Federal Tax Authority", "Tax registration and information.", "https://tax.gov.ae/"],
      ["Ministry of Human Resources", "Labour, employment and work permit information.", "https://www.mohre.gov.ae/"]
    ],
    jobs: [
      ["Federal Government Jobs", "Federal government career opportunities.", "https://www.federalerp.gov.ae/"],
      ["Dubai Careers", "Dubai government recruitment platform.", "https://dubaicareers.ae/"],
      ["Abu Dhabi Government Jobs", "Abu Dhabi public-sector employment information.", "https://www.tamm.abudhabi/"],
      ["Bayt UAE", "Regional job search and career discovery.", "https://www.bayt.com/en/uae/"],
      ["GulfTalent", "Professional jobs across the Gulf region.", "https://www.gulftalent.com/"]
    ],
    shopping: [
      ["Amazon UAE", "Online shopping marketplace.", "https://www.amazon.ae/"],
      ["Noon UAE", "Online retail and shopping marketplace.", "https://www.noon.com/uae-en/"],
      ["Carrefour UAE", "Grocery and retail shopping.", "https://www.carrefouruae.com/"],
      ["Sharaf DG", "Electronics and technology shopping.", "https://uae.sharafdg.com/"]
    ],
    education: [
      ["Ministry of Education", "National education information and services.", "https://www.moe.gov.ae/"],
      ["Khalifa University", "University programmes and research.", "https://www.ku.ac.ae/"],
      ["United Arab Emirates University", "Higher education and academic programmes.", "https://www.uaeu.ac.ae/"],
      ["NYU Abu Dhabi", "University admissions and research.", "https://nyuad.nyu.edu/"],
      ["Higher Colleges of Technology", "Applied higher education and programmes.", "https://www.hct.ac.ae/"]
    ],
    travel: [
      ["Visit Dubai", "Official Dubai tourism information.", "https://www.visitdubai.com/"],
      ["Visit Abu Dhabi", "Official Abu Dhabi tourism information.", "https://visitabudhabi.ae/"],
      ["Emirates", "International airline and flight booking.", "https://www.emirates.com/"],
      ["Etihad Airways", "National airline and flight services.", "https://www.etihad.com/"],
      ["Air Arabia", "Airline routes and flight booking.", "https://www.airarabia.com/"]
    ],
    finance: [
      ["Central Bank of UAE", "Central banking and financial regulation.", "https://www.centralbank.ae/"],
      ["Emirates NBD", "Banking products and financial services.", "https://www.emiratesnbd.com/"],
      ["First Abu Dhabi Bank", "Banking and financial services.", "https://www.bankfab.com/"],
      ["ADCB", "Banking products and customer services.", "https://www.adcb.com/"]
    ],
    healthcare: [
      ["Ministry of Health and Prevention", "National health information and services.", "https://mohap.gov.ae/"],
      ["Dubai Health Authority", "Dubai healthcare information and services.", "https://www.dha.gov.ae/"],
      ["Department of Health Abu Dhabi", "Abu Dhabi healthcare services.", "https://www.doh.gov.ae/"],
      ["WHO UAE", "Public health information and programmes.", "https://www.who.int/"]
    ],
    food: [
      ["Talabat UAE", "Restaurant discovery and food delivery.", "https://www.talabat.com/uae"],
      ["Deliveroo UAE", "Food delivery and restaurant discovery.", "https://deliveroo.ae/"],
      ["Careem", "Mobility and local services.", "https://www.careem.com/"]
    ],
    technology: [
      ["Telecommunications and Digital Government Regulatory Authority", "Telecom and digital services regulation.", "https://tdra.gov.ae/"],
      ["Etisalat by e&", "Telecommunications and connectivity.", "https://www.etisalat.ae/"],
      ["du", "Mobile, broadband and digital services.", "https://www.du.ae/"]
    ],
    property: [
      ["Property Finder UAE", "Property listings and real estate discovery.", "https://www.propertyfinder.ae/"],
      ["Bayut UAE", "Property search and housing listings.", "https://www.bayut.com/"],
      ["Dubizzle", "Classified listings and property discovery.", "https://dubizzle.com/"]
    ],
    transport: [
      ["RTA Dubai", "Dubai public transport, roads and mobility services.", "https://www.rta.ae/"],
      ["Abu Dhabi Mobility", "Public transport and mobility information.", "https://admobility.gov.ae/"],
      ["Dubai Taxi", "Taxi and transport information.", "https://www.dubaitaxi.ae/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["Nabbesh", "Regional freelance and professional services platform.", "https://www.nabbesh.com/"]
    ]
  }
};

/* ---------- UZBEKISTAN 🇺🇿 ---------- */

window.VYRO_COUNTRIES["Uzbekistan"] = {
  name: "Uzbekistan",
  flag: "🇺🇿",
  code: "UZ",
  region: "Central Asia",
  description: "Uzbekistan government services, jobs, education, finance and tourism websites.",
  resources: {
    government: [
      ["Government of Uzbekistan", "Official government information and services.", "https://gov.uz/en"],
      ["Public Services Portal", "Digital government and citizen services.", "https://my.gov.uz/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://mfa.uz/"],
      ["Tax Committee", "Tax information and online services.", "https://soliq.uz/"]
    ],
    jobs: [
      ["Ministry of Employment", "Employment and labour information.", "https://mehnat.uz/"],
      ["Ishkop", "Job search and recruitment platform.", "https://ishkop.uz/"],
      ["HeadHunter Uzbekistan", "Private-sector job discovery.", "https://hh.uz/"]
    ],
    shopping: [
      ["Uzum Market", "Online shopping marketplace.", "https://uzum.uz/"],
      ["Olcha", "Electronics and online retail shopping.", "https://olcha.uz/"]
    ],
    education: [
      ["Ministry of Higher Education", "Higher education policy and information.", "https://edu.uz/"],
      ["National University of Uzbekistan", "University programmes and research.", "https://nuu.uz/"],
      ["Tashkent University of Information Technologies", "Technology education and research.", "https://tuit.uz/"]
    ],
    travel: [
      ["Uzbekistan Travel", "Official tourism information and destinations.", "https://uzbekistan.travel/"],
      ["Uzbekistan Airways", "National airline and flight booking.", "https://www.uzairways.com/"],
      ["Uzbekistan Railways", "Railway information and passenger services.", "https://railway.uz/"]
    ],
    finance: [
      ["Central Bank of Uzbekistan", "Central banking and financial information.", "https://cbu.uz/en/"],
      ["National Bank of Uzbekistan", "Banking products and services.", "https://nbu.uz/"],
      ["Kapitalbank", "Banking and financial services.", "https://kapitalbank.uz/"]
    ],
    healthcare: [
      ["Ministry of Health", "National healthcare information.", "https://ssv.uz/"],
      ["WHO Uzbekistan", "Public health information and programmes.", "https://www.who.int/countries/uzb"]
    ],
    food: [
      ["Express24", "Restaurant discovery and delivery services.", "https://express24.uz/"]
    ],
    technology: [
      ["Ministry of Digital Technologies", "Digital development and technology policy.", "https://digital.uz/"],
      ["Uztelecom", "Telecommunications and connectivity services.", "https://uztelecom.uz/"]
    ],
    property: [
      ["Uybor", "Property listings and real estate discovery.", "https://uybor.uz/"],
      ["OLX Uzbekistan", "Classified marketplace and property listings.", "https://www.olx.uz/"]
    ],
    transport: [
      ["Uzbekistan Railways", "Railway routes and passenger services.", "https://railway.uz/"],
      ["Tashkent Metro", "Metro routes and passenger information.", "https://tashmetro.uz/"]
    ],
    freelancing: [
      ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
      ["GitHub", "Developer collaboration and code hosting.", "https://github.com/"]
    ]
  }
};

/* ---------- YEMEN 🇾🇪 ---------- */

window.VYRO_COUNTRIES["Yemen"] = {
  name: "Yemen",
  flag: "🇾🇪",
  code: "YE",
  region: "Middle East",
  description: "Public information, education, humanitarian and international resources related to Yemen.",
  resources: {
    government: [
      ["Yemen Government Information", "Public government information and announcements.", "https://www.yemen.gov.ye/"],
      ["Ministry of Foreign Affairs", "Foreign affairs and consular information.", "https://www.mofa-ye.org/"]
    ],
    jobs: [
      ["UN Careers", "International employment opportunities.", "https://careers.un.org/"],
      ["ReliefWeb Jobs", "Humanitarian and development-sector opportunities.", "https://reliefweb.int/jobs"]
    ],
    shopping: [],
    education: [
      ["Ministry of Education", "Education information and public services.", "https://moe-ye.net/"],
      ["Sana'a University", "University programmes and academic information.", "https://su.edu.ye/"]
    ],
    travel: [
      ["Yemenia Airways", "Airline information and flight services.", "https://yemenia.com/"]
    ],
    finance: [
      ["Central Bank of Yemen", "Central banking and financial information.", "https://www.centralbank.gov.ye/"]
    ],
    healthcare: [
      ["Ministry of Public Health", "Public health information and services.", "https://mophp-ye.org/"],
      ["WHO Yemen", "Public health information and programmes.", "https://www.who.int/countries/yem"]
    ],
    food: [],
    technology: [
      ["Public Telecommunications Corporation", "Telecommunications information and services.", "https://ptc.gov.ye/"]
    ],
    property: [],
    transport: [],
    freelancing: [
      ["Fiverr", "International freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "International freelance project marketplace.", "https://www.upwork.com/"]
    ]
  }
};

/* ---------- PART 3 END ----------
   Part 4 will continue directly below this line.
---------------------------------- */

/* ---------- PART 4: AFRICA ---------- */


window.VYRO_COUNTRIES["Algeria"] = {
  name: "Algeria",
  flag: "🇩🇿",
  code: "DZ",
  region: "North Africa",
  description: "Government, employment, education, shopping, finance and public services for Algeria.",

  resources: {
    government: [
      ["BAWABATIC", "Official Algerian public services and e-government portal.", "https://bawabatic.dz/"],
      ["Ministry of Interior", "Civil status, local administration and citizen services.", "https://www.interieur.gov.dz/"],
      ["National Office of Statistics", "Official national statistics and economic data.", "https://www.ons.dz/"]
    ],

    jobs: [
      ["ANEM Employment Services", "National employment and job-seeker services.", "https://www.anem.dz/"],
      ["Khadamati", "Online employment and labour-related public services.", "https://khadamati.mtess.gov.dz/"],
      ["ReliefWeb Jobs", "International humanitarian and development job opportunities.", "https://reliefweb.int/jobs"]
    ],

    shopping: [
      ["Ouedkniss", "Algerian classified marketplace for products and services.", "https://www.ouedkniss.com/"],
      ["Qdia", "Algerian shopping application and marketplace.", "https://qdia.com/"],
      ["Jumia", "International online shopping marketplace; check Algeria availability.", "https://www.jumia.com/"]
    ],

    education: [
      ["Ministry of Higher Education", "Official higher education and university information.", "https://www.mesrs.dz/"],
      ["Study in Algeria", "Information and application portal for international students.", "https://studyinalgeria.dz/"],
      ["Ministry of National Education", "National school education information and services.", "https://www.education.gov.dz/"],
      ["University of Algiers 1", "University programmes and academic information.", "https://www.univ-alger.dz/"]
    ],

    travel: [
      ["Algeria Tourism", "Tourism information, destinations and travel inspiration.", "https://www.algeria.com/"],
      ["Ministry of Tourism and Handicrafts", "Official tourism-sector information and services.", "https://www.mta.gov.dz/"],
      ["Air Algérie", "National airline information and flight services.", "https://airalgerie.dz/"]
    ],

    finance: [
      ["Bank of Algeria", "Central banking, monetary policy and financial information.", "https://www.bank-of-algeria.dz/"],
      ["Ministry of Finance", "Public finance, budget and government financial information.", "https://www.mf.gov.dz/"],
      ["Algérie Poste", "Postal financial services and account information.", "https://www.poste.dz/"]
    ],

    healthcare: [
      ["Ministry of Health", "Official public healthcare information and services.", "https://www.sante.gov.dz/"],
      ["National Institute of Public Health", "Public health research and information.", "https://www.insp.dz/"],
      ["WHO Algeria", "Health programmes and country health information.", "https://www.who.int/countries/dza"]
    ],

    food: [
      ["Family Market", "Online grocery shopping and delivery in supported Algerian areas.", "https://familymarket.dz/"],
      ["Wolt", "International restaurant and grocery delivery platform; check local availability.", "https://wolt.com/"],
      ["Tripadvisor Restaurants", "Restaurant discovery and reviews in Algeria.", "https://www.tripadvisor.com/Restaurants-g293717-Algeria.html"]
    ],

    technology: [
      ["Algeria Telecom", "Internet, fixed-line and telecommunications services.", "https://www.algerietelecom.dz/"],
      ["Startup Algeria", "National startup ecosystem and entrepreneurship resources.", "https://startup.dz/"],
      ["National Agency for Digitalisation", "Digital transformation and public technology initiatives.", "https://dzds.dz/"]
    ],

    property: [
      ["Ouedkniss Real Estate", "Property advertisements for buying and renting.", "https://www.ouedkniss.com/"],
      ["Dealyly", "Algerian classifieds marketplace with buy, sell and rent listings.", "https://dealyly.com/"],
      ["International Property Portal", "International property search and real estate information.", "https://www.rightmove.co.uk/"]
    ],

    transport: [
      ["Ministry of Transport", "Official transport policy and public transport information.", "https://www.mt.gov.dz/"],
      ["SOGRAL", "Intercity bus station and passenger transport information.", "https://www.sogral.dz/"],
      ["Air Algérie", "Air travel, flight information and passenger services.", "https://airalgerie.dz/"]
    ],

    freelancing: [
      ["Fiverr", "International freelance services marketplace.", "https://www.fiverr.com/"],
      ["Upwork", "International freelance project marketplace.", "https://www.upwork.com/"],
      ["Freelancer", "International platform for freelance projects and services.", "https://www.freelancer.com/"]
    ]
  }
};

  "Angola": {
    flag: "🇦🇴", region: "Central Africa",
    description: "Government and education resources for Angola.",
    resources: {
      government: [
        ["Angola Government", "Official government portal.", "https://governo.gov.ao/"]
      ],
      education: [
        ["Ministry of Education", "Education information and services.", "https://med.gov.ao/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["TAAG Angola Airlines", "National airline information.", "https://www.taag.com/"]
      ]
    }
  },

  "Benin": {
    flag: "🇧🇯", region: "West Africa",
    description: "Public administration and education resources for Benin.",
    resources: {
      government: [
        ["Benin Government", "Official government portal.", "https://www.gouv.bj/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      education: [
        ["University of Abomey-Calavi", "Public university information.", "https://uac.bj/"]
      ]
    }
  },

  "Botswana": {
    flag: "🇧🇼", region: "Southern Africa",
    description: "Government, employment and education resources for Botswana.",
    resources: {
      government: [
        ["Botswana Government", "Official government portal.", "https://www.gov.bw/"]
      ],
      jobs: [
        ["Botswana Public Service", "Public service and government information.", "https://www.gov.bw/"]
      ],
      education: [
        ["University of Botswana", "University courses and admissions.", "https://www.ub.bw/"]
      ],
      travel: [
        ["Air Botswana", "National airline information.", "https://www.airbotswana.co.bw/"]
      ]
    }
  },

  "Burkina Faso": {
    flag: "🇧🇫", region: "West Africa",
    description: "Government and public information resources for Burkina Faso.",
    resources: {
      government: [
        ["Burkina Faso Government", "Official government portal.", "https://www.gouvernement.gov.bf/"]
      ],
      education: [
        ["University of Ouagadougou", "University information.", "https://www.univ-ouaga.bf/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Burundi": {
    flag: "🇧🇮", region: "East Africa",
    description: "Government and education resources for Burundi.",
    resources: {
      government: [
        ["Burundi Government", "Official government information.", "https://www.presidence.gov.bi/"]
      ],
      education: [
        ["University of Burundi", "Public university information.", "https://www.ub.edu.bi/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Cabo Verde": {
    flag: "🇨🇻", region: "West Africa",
    description: "Government and public service information for Cabo Verde.",
    resources: {
      government: [
        ["Cabo Verde Government", "Official government portal.", "https://www.governo.cv/"]
      ],
      education: [
        ["University of Cabo Verde", "University information.", "https://www.unicv.edu.cv/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Cameroon": {
    flag: "🇨🇲", region: "Central Africa",
    description: "Government, education and public resources for Cameroon.",
    resources: {
      government: [
        ["Cameroon Government", "Official government portal.", "https://www.spm.gov.cm/"]
      ],
      education: [
        ["University of Yaoundé I", "University information.", "https://www.uy1.uninet.cm/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Camair-Co", "Cameroon airline information.", "https://www.camair-co.cm/"]
      ]
    }
  },

  "Central African Republic": {
    flag: "🇨🇫", region: "Central Africa",
    description: "Government and international resources for the Central African Republic.",
    resources: {
      government: [
        ["Central African Republic Government", "Official government information.", "https://www.presidence.cf/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      education: [
        ["UNESCO", "International education information.", "https://www.unesco.org/"]
      ]
    }
  },

  "Chad": {
    flag: "🇹🇩", region: "Central Africa",
    description: "Government and education resources for Chad.",
    resources: {
      government: [
        ["Chad Government", "Official government portal.", "https://www.gouvernement.td/"]
      ],
      education: [
        ["UNESCO", "International education resources.", "https://www.unesco.org/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Comoros": {
    flag: "🇰🇲", region: "East Africa",
    description: "Government and public information for Comoros.",
    resources: {
      government: [
        ["Comoros Government", "Government information.", "https://www.gouvernement.km/"]
      ],
      education: [
        ["UNESCO", "International education resources.", "https://www.unesco.org/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Democratic Republic of the Congo": {
    flag: "🇨🇩", region: "Central Africa",
    description: "Government and education resources for DR Congo.",
    resources: {
      government: [
        ["DR Congo Government", "Official government portal.", "https://www.primature.gouv.cd/"]
      ],
      education: [
        ["University of Kinshasa", "Public university information.", "https://www.unikin.ac.cd/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Republic of the Congo": {
    flag: "🇨🇬", region: "Central Africa",
    description: "Government and education resources for Republic of the Congo.",
    resources: {
      government: [
        ["Congo Government", "Official government information.", "https://www.gouvernement.cg/"]
      ],
      education: [
        ["UNESCO", "International education resources.", "https://www.unesco.org/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Côte d'Ivoire": {
    flag: "🇨🇮", region: "West Africa",
    description: "Government, education and employment resources for Côte d'Ivoire.",
    resources: {
      government: [
        ["Côte d'Ivoire Government", "Official government portal.", "https://www.gouv.ci/"]
      ],
      jobs: [
        ["AGEPE", "Employment and professional integration information.", "https://www.agepe.ci/"]
      ],
      education: [
        ["University of Félix Houphouët-Boigny", "University information.", "https://www.univ-fhb.edu.ci/"]
      ]
    }
  },

  "Djibouti": {
    flag: "🇩🇯", region: "East Africa",
    description: "Government and education resources for Djibouti.",
    resources: {
      government: [
        ["Djibouti Government", "Official government portal.", "https://www.presidence.dj/"]
      ],
      education: [
        ["University of Djibouti", "University information.", "https://www.univ.edu.dj/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Egypt": {
    flag: "🇪🇬", region: "North Africa",
    description: "Government, education, employment and travel resources for Egypt.",
    resources: {
      government: [
        ["Egypt Government Services", "Official government services portal.", "https://www.egypt.gov.eg/"],
        ["Egypt Presidency", "Presidential and government information.", "https://www.presidency.eg/"]
      ],
      jobs: [
        ["Egypt Ministry of Labour", "Labour and employment information.", "https://www.manpower.gov.eg/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://moe.gov.eg/"],
        ["Study in Egypt", "Higher education and international student information.", "https://study-in-egypt.gov.eg/"],
        ["Cairo University", "University information.", "https://cu.edu.eg/"]
      ],
      travel: [
        ["EgyptAir", "National airline and flight information.", "https://www.egyptair.com/"]
      ]
    }
  },

  "Equatorial Guinea": {
    flag: "🇬🇶", region: "Central Africa",
    description: "Government and international information for Equatorial Guinea.",
    resources: {
      government: [
        ["Equatorial Guinea Government", "Government information.", "https://www.guineaecuatorialpress.com/"]
      ],
      education: [
        ["UNESCO", "International education resources.", "https://www.unesco.org/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Eritrea": {
    flag: "🇪🇷", region: "East Africa",
    description: "Government and international education resources for Eritrea.",
    resources: {
      government: [
        ["Eritrea Ministry of Information", "Official national information.", "https://shabait.com/"]
      ],
      education: [
        ["UNESCO", "International education resources.", "https://www.unesco.org/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Eswatini": {
    flag: "🇸🇿", region: "Southern Africa",
    description: "Government and education resources for Eswatini.",
    resources: {
      government: [
        ["Eswatini Government", "Official government portal.", "https://www.gov.sz/"]
      ],
      education: [
        ["University of Eswatini", "University information.", "https://www.uneswa.ac.sz/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Ethiopia": {
    flag: "🇪🇹", region: "East Africa",
    description: "Government, education and employment resources for Ethiopia.",
    resources: {
      government: [
        ["Ethiopia Government", "Official government portal.", "https://www.ethiopia.gov.et/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://moe.gov.et/"],
        ["Addis Ababa University", "University information.", "https://www.aau.edu.et/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Ethiopian Airlines", "National airline and flight information.", "https://www.ethiopianairlines.com/"]
      ]
    }
  },

  "Gabon": {
    flag: "🇬🇦", region: "Central Africa",
    description: "Government and education resources for Gabon.",
    resources: {
      government: [
        ["Gabon Government", "Official government information.", "https://www.gouvernement.ga/"]
      ],
      education: [
        ["Omar Bongo University", "University information.", "https://www.ubog.edu.ga/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Gambia": {
    flag: "🇬🇲", region: "West Africa",
    description: "Government, education and employment resources for The Gambia.",
    resources: {
      government: [
        ["Gambia Government", "Official government portal.", "https://www.gov.gm/"]
      ],
      education: [
        ["University of The Gambia", "University information.", "https://www.utg.edu.gm/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Ghana": {
    flag: "🇬🇭", region: "West Africa",
    description: "Government, jobs, education and travel resources for Ghana.",
    resources: {
      government: [
        ["Ghana Government", "Official government portal.", "https://www.gov.gh/"],
        ["Ghana Revenue Authority", "Tax and revenue services.", "https://gra.gov.gh/"]
      ],
      jobs: [
        ["Public Services Commission", "Public service recruitment information.", "https://psc.gov.gh/"]
      ],
      education: [
        ["Ghana Education Service", "Education information.", "https://ges.gov.gh/"],
        ["University of Ghana", "University information.", "https://www.ug.edu.gh/"],
        ["University of Cape Coast", "University information.", "https://ucc.edu.gh/"]
      ],
      travel: [
        ["Ghana Airports", "Airport information.", "https://www.gacl.com.gh/"]
      ]
    }
  },

  "Guinea": {
    flag: "🇬🇳", region: "West Africa",
    description: "Government and education resources for Guinea.",
    resources: {
      government: [
        ["Guinea Government", "Official government information.", "https://www.gouvernement.gov.gn/"]
      ],
      education: [
        ["University of Gamal Abdel Nasser", "University information.", "https://www.uganc.edu.gn/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Guinea-Bissau": {
    flag: "🇬🇼", region: "West Africa",
    description: "Government and international resources for Guinea-Bissau.",
    resources: {
      government: [
        ["Guinea-Bissau Government", "Government information.", "https://www.gov.gw/"]
      ],
      education: [
        ["UNESCO", "International education resources.", "https://www.unesco.org/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Kenya": {
    flag: "🇰🇪", region: "East Africa",
    description: "Government, employment, education and travel resources for Kenya.",
    resources: {
      government: [
        ["eCitizen Kenya", "Government digital services.", "https://www.ecitizen.go.ke/"],
        ["Kenya Government", "Official government portal.", "https://www.mygov.go.ke/"],
        ["Kenya Revenue Authority", "Tax services.", "https://www.kra.go.ke/"]
      ],
      jobs: [
        ["Public Service Commission", "Government recruitment.", "https://www.publicservice.go.ke/"],
        ["BrighterMonday Kenya", "Private-sector job listings.", "https://www.brightermonday.co.ke/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://www.education.go.ke/"],
        ["University of Nairobi", "University information.", "https://www.uonbi.ac.ke/"],
        ["KUCCPS", "University and college placement.", "https://www.kuccps.net/"]
      ],
      travel: [
        ["Kenya Airways", "National airline information.", "https://www.kenya-airways.com/"]
      ]
    }
  },

  "Lesotho": {
    flag: "🇱🇸", region: "Southern Africa",
    description: "Government and education resources for Lesotho.",
    resources: {
      government: [
        ["Lesotho Government", "Official government portal.", "https://www.gov.ls/"]
      ],
      education: [
        ["National University of Lesotho", "University information.", "https://www.nul.ls/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Liberia": {
    flag: "🇱🇷", region: "West Africa",
    description: "Government and education resources for Liberia.",
    resources: {
      government: [
        ["Liberia Government", "Official government portal.", "https://www.emansion.gov.lr/"]
      ],
      education: [
        ["University of Liberia", "University information.", "https://ul.edu.lr/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Libya": {
    flag: "🇱🇾", region: "North Africa",
    description: "Government and education resources for Libya.",
    resources: {
      government: [
        ["Libya Government", "Government information.", "https://www.pm.gov.ly/"]
      ],
      education: [
        ["University of Tripoli", "University information.", "https://uot.edu.ly/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Madagascar": {
    flag: "🇲🇬", region: "East Africa",
    description: "Government and education resources for Madagascar.",
    resources: {
      government: [
        ["Madagascar Government", "Official government information.", "https://www.presidence.gov.mg/"]
      ],
      education: [
        ["University of Antananarivo", "University information.", "https://www.univ-antananarivo.mg/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Malawi": {
    flag: "🇲🇼", region: "Southern Africa",
    description: "Government, education and employment resources for Malawi.",
    resources: {
      government: [
        ["Malawi Government", "Official government portal.", "https://www.malawi.gov.mw/"]
      ],
      education: [
        ["University of Malawi", "University information.", "https://www.unima.ac.mw/"],
        ["National Council for Higher Education", "Higher education information.", "https://www.nche.ac.mw/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Mali": {
    flag: "🇲🇱", region: "West Africa",
    description: "Government and education resources for Mali.",
    resources: {
      government: [
        ["Mali Government", "Official government information.", "https://www.gouvernement.ml/"]
      ],
      education: [
        ["University of Sciences, Techniques and Technologies of Bamako", "University information.", "https://www.usttb.edu.ml/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Mauritania": {
    flag: "🇲🇷", region: "West Africa",
    description: "Government and education resources for Mauritania.",
    resources: {
      government: [
        ["Mauritania Government", "Official government portal.", "https://www.gov.mr/"]
      ],
      education: [
        ["University of Nouakchott", "University information.", "https://www.univ-nkc.mr/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Mauritius": {
    flag: "🇲🇺", region: "East Africa",
    description: "Government, jobs and education resources for Mauritius.",
    resources: {
      government: [
        ["Mauritius Government", "Official government portal.", "https://govmu.org/"],
        ["Mauritius Revenue Authority", "Tax and customs services.", "https://www.mra.mu/"]
      ],
      jobs: [
        ["Public Service Commission", "Public service recruitment.", "https://psc.govmu.org/"]
      ],
      education: [
        ["University of Mauritius", "University information.", "https://www.uom.ac.mu/"],
        ["Higher Education Commission", "Higher education information.", "https://www.hec.mu/"]
      ],
      travel: [
        ["Air Mauritius", "National airline information.", "https://www.airmauritius.com/"]
      ]
    }
  },

  "Morocco": {
    flag: "🇲🇦", region: "North Africa",
    description: "Government, education, employment and travel resources for Morocco.",
    resources: {
      government: [
        ["Morocco Government", "Official government portal.", "https://www.maroc.ma/"],
        ["National Social Security Fund", "Social security information.", "https://www.cnss.ma/"]
      ],
      jobs: [
        ["ANAPEC", "National employment agency.", "https://www.anapec.org/"]
      ],
      education: [
        ["Ministry of Higher Education", "Higher education information.", "https://www.enssup.gov.ma/"],
        ["Cadi Ayyad University", "University information.", "https://www.uca.ma/"]
      ],
      travel: [
        ["Royal Air Maroc", "National airline information.", "https://www.royalairmaroc.com/"],
        ["ONCF", "National railway information.", "https://www.oncf.ma/"]
      ]
    }
  },

  "Mozambique": {
    flag: "🇲🇿", region: "Southern Africa",
    description: "Government and education resources for Mozambique.",
    resources: {
      government: [
        ["Mozambique Government", "Official government portal.", "https://www.portaldogoverno.gov.mz/"]
      ],
      education: [
        ["Eduardo Mondlane University", "University information.", "https://www.uem.mz/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["LAM Mozambique Airlines", "National airline information.", "https://www.lam.co.mz/"]
      ]
    }
  },

  "Namibia": {
    flag: "🇳🇦", region: "Southern Africa",
    description: "Government, education and employment resources for Namibia.",
    resources: {
      government: [
        ["Namibia Government", "Official government portal.", "https://www.gov.na/"]
      ],
      jobs: [
        ["Public Service Commission", "Government employment information.", "https://www.psc.gov.na/"]
      ],
      education: [
        ["University of Namibia", "University information.", "https://www.unam.edu.na/"],
        ["Namibia University of Science and Technology", "Higher education information.", "https://www.nust.na/"]
      ],
      travel: [
        ["Air Namibia", "Airline information; check current operating status.", "https://www.airnamibia.com.na/"]
      ]
    }
  },

  "Niger": {
    flag: "🇳🇪", region: "West Africa",
    description: "Government and international education resources for Niger.",
    resources: {
      government: [
        ["Niger Government", "Government information.", "https://www.gouv.ne/"]
      ],
      education: [
        ["UNESCO", "International education resources.", "https://www.unesco.org/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Nigeria": {
    flag: "🇳🇬", region: "West Africa",
    description: "Government, jobs, education and travel resources for Nigeria.",
    resources: {
      government: [
        ["Nigeria Government", "Official government portal.", "https://www.gov.ng/"],
        ["Federal Inland Revenue Service", "Tax services and information.", "https://www.firs.gov.ng/"],
        ["NIMC", "National identity management information.", "https://nimc.gov.ng/"]
      ],
      jobs: [
        ["Federal Civil Service Commission", "Federal government recruitment.", "https://fedcivilservice.gov.ng/"],
        ["Nigerian Job Portal", "Public employment information.", "https://www.njfp.ng/"]
      ],
      education: [
        ["JAMB", "University entrance examination information.", "https://www.jamb.gov.ng/"],
        ["WAEC", "West African examination information.", "https://www.waec.org/"],
        ["National Universities Commission", "University regulation and information.", "https://www.nuc.edu.ng/"],
        ["University of Lagos", "University information.", "https://unilag.edu.ng/"]
      ],
      travel: [
        ["Air Peace", "Nigerian airline information.", "https://flyairpeace.com/"],
        ["Nigerian Railway", "Railway information.", "https://nrc.gov.ng/"]
      ]
    }
  },

  "Rwanda": {
    flag: "🇷🇼", region: "East Africa",
    description: "Government, employment and education resources for Rwanda.",
    resources: {
      government: [
        ["Irembo", "Rwanda online government services.", "https://irembo.gov.rw/"],
        ["Rwanda Government", "Official government portal.", "https://www.gov.rw/"]
      ],
      jobs: [
        ["Rwanda Public Service", "Public service information.", "https://www.mifotra.gov.rw/"]
      ],
      education: [
        ["University of Rwanda", "University information.", "https://ur.ac.rw/"],
        ["Rwanda Education Board", "Education and examination information.", "https://www.reb.gov.rw/"]
      ],
      travel: [
        ["RwandAir", "National airline information.", "https://www.rwandair.com/"]
      ]
    }
  },

  "São Tomé and Príncipe": {
    flag: "🇸🇹", region: "Central Africa",
    description: "Government and international resources for São Tomé and Príncipe.",
    resources: {
      government: [
        ["São Tomé and Príncipe Government", "Government information.", "https://www.gov.st/"]
      ],
      education: [
        ["UNESCO", "International education resources.", "https://www.unesco.org/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Senegal": {
    flag: "🇸🇳", region: "West Africa",
    description: "Government, employment and education resources for Senegal.",
    resources: {
      government: [
        ["Senegal Government", "Official government portal.", "https://www.sec.gouv.sn/"],
        ["Service Public", "Public service information.", "https://www.servicepublic.gouv.sn/"]
      ],
      jobs: [
        ["ANPEJ", "Youth employment and entrepreneurship information.", "https://anpej.sn/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://www.education.gouv.sn/"],
        ["Cheikh Anta Diop University", "University information.", "https://www.ucad.sn/"]
      ],
      travel: [
        ["Air Sénégal", "National airline information.", "https://flyairsenegal.com/"]
      ]
    }
  },

  "Seychelles": {
    flag: "🇸🇨", region: "East Africa",
    description: "Government, education and travel resources for Seychelles.",
    resources: {
      government: [
        ["Seychelles Government", "Official government portal.", "https://www.gov.sc/"]
      ],
      education: [
        ["University of Seychelles", "University information.", "https://unisey.ac.sc/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Air Seychelles", "National airline information.", "https://www.airseychelles.com/"]
      ]
    }
  },

  "Sierra Leone": {
    flag: "🇸🇱", region: "West Africa",
    description: "Government and education resources for Sierra Leone.",
    resources: {
      government: [
        ["Sierra Leone Government", "Official government portal.", "https://www.gov.sl/"]
      ],
      education: [
        ["University of Sierra Leone", "University information.", "https://usl.edu.sl/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Somalia": {
    flag: "🇸🇴", region: "East Africa",
    description: "Government and education resources for Somalia.",
    resources: {
      government: [
        ["Somalia Government", "Federal government information.", "https://www.gov.so/"]
      ],
      education: [
        ["Somali National University", "University information.", "https://snu.edu.so/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "South Africa": {
    flag: "🇿🇦", region: "Southern Africa",
    description: "Government, jobs, education, banking and travel resources for South Africa.",
    resources: {
      government: [
        ["South African Government", "Official government portal.", "https://www.gov.za/"],
        ["SARS", "Tax and revenue services.", "https://www.sars.gov.za/"],
        ["Home Affairs", "Identity, passport and immigration services.", "https://www.dha.gov.za/"]
      ],
      jobs: [
        ["Department of Employment and Labour", "Employment services and labour information.", "https://www.labour.gov.za/"],
        ["Public Service Vacancy Circular", "Government vacancy information.", "https://www.dpsa.gov.za/"]
      ],
      education: [
        ["Department of Basic Education", "School education information.", "https://www.education.gov.za/"],
        ["University of Cape Town", "University information.", "https://www.uct.ac.za/"],
        ["University of Pretoria", "University information.", "https://www.up.ac.za/"],
        ["NSFAS", "Student financial aid information.", "https://www.nsfas.org.za/"]
      ],
      banking: [
        ["South African Reserve Bank", "Central bank information.", "https://www.resbank.co.za/"]
      ],
      travel: [
        ["South African Airways", "Airline information.", "https://www.flysaa.com/"],
        ["PRASA", "Passenger rail information.", "https://www.prasa.com/"]
      ]
    }
  },

  "South Sudan": {
    flag: "🇸🇸", region: "East Africa",
    description: "Government and international resources for South Sudan.",
    resources: {
      government: [
        ["South Sudan Government", "Official government information.", "https://www.goss-online.org/"]
      ],
      education: [
        ["UNESCO", "International education resources.", "https://www.unesco.org/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Sudan": {
    flag: "🇸🇩", region: "North Africa",
    description: "Government and international resources for Sudan.",
    resources: {
      government: [
        ["Sudan Government", "Government information.", "https://www.sudan.gov.sd/"]
      ],
      education: [
        ["UNESCO", "International education resources.", "https://www.unesco.org/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Tanzania": {
    flag: "🇹🇿", region: "East Africa",
    description: "Government, education and employment resources for Tanzania.",
    resources: {
      government: [
        ["Tanzania Government", "Official government portal.", "https://www.tanzania.go.tz/"],
        ["Tanzania Revenue Authority", "Tax services.", "https://www.tra.go.tz/"]
      ],
      jobs: [
        ["Public Service Recruitment Secretariat", "Public-sector recruitment.", "https://www.ajira.go.tz/"]
      ],
      education: [
        ["Tanzania Commission for Universities", "University accreditation and information.", "https://www.tcu.go.tz/"],
        ["University of Dar es Salaam", "University information.", "https://www.udsm.ac.tz/"]
      ],
      travel: [
        ["Air Tanzania", "National airline information.", "https://www.airtanzania.co.tz/"]
      ]
    }
  },

  "Togo": {
    flag: "🇹🇬", region: "West Africa",
    description: "Government and education resources for Togo.",
    resources: {
      government: [
        ["Togo Government", "Official government portal.", "https://www.republicoftogo.com/"]
      ],
      education: [
        ["University of Lomé", "University information.", "https://www.univ-lome.tg/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ]
    }
  },

  "Tunisia": {
    flag: "🇹🇳", region: "North Africa",
    description: "Government, employment, education and travel resources for Tunisia.",
    resources: {
      government: [
        ["Tunisia Government", "Official government portal.", "https://www.tunisie.gov.tn/"],
        ["Ministry of Finance", "Tax and finance information.", "https://www.finances.gov.tn/"]
      ],
      jobs: [
        ["ANETI", "National employment and self-employment agency.", "https://www.emploi.nat.tn/"]
      ],
      education: [
        ["Ministry of Higher Education", "Higher education information.", "https://www.mes.tn/"],
        ["University of Tunis", "University information.", "https://www.utunis.rnu.tn/"]
      ],
      travel: [
        ["Tunisair", "National airline information.", "https://www.tunisair.com/"]
      ]
    }
  },

  "Uganda": {
    flag: "🇺🇬", region: "East Africa",
    description: "Government, education and employment resources for Uganda.",
    resources: {
      government: [
        ["Uganda Government", "Official government portal.", "https://www.gov.ug/"],
        ["Uganda Revenue Authority", "Tax and customs services.", "https://www.ura.go.ug/"]
      ],
      jobs: [
        ["Public Service Commission", "Government recruitment information.", "https://psc.go.ug/"]
      ],
      education: [
        ["National Council for Higher Education", "Higher education information.", "https://unche.or.ug/"],
        ["Makerere University", "University information.", "https://www.mak.ac.ug/"]
      ],
      travel: [
        ["Uganda Airlines", "National airline information.", "https://www.ugandairlines.com/"]
      ]
    }
  },

  "Zambia": {
    flag: "🇿🇲", region: "Southern Africa",
    description: "Government, education and employment resources for Zambia.",
    resources: {
      government: [
        ["Zambia Government", "Official government portal.", "https://www.zambia.gov.zm/"],
        ["Zambia Revenue Authority", "Tax services.", "https://www.zra.org.zm/"]
      ],
      jobs: [
        ["Public Service Commission", "Government employment information.", "https://www.psc.gov.zm/"]
      ],
      education: [
        ["University of Zambia", "University information.", "https://www.unza.zm/"],
        ["Higher Education Authority", "Higher education regulation.", "https://hea.org.zm/"]
      ],
      travel: [
        ["Proflight Zambia", "Domestic and regional flights.", "https://proflight-zambia.com/"]
      ]
    }
  },

  "Zimbabwe": {
    flag: "🇿🇼", region: "Southern Africa",
    description: "Government, education and employment resources for Zimbabwe.",
    resources: {
      government: [
        ["Zimbabwe Government", "Official government portal.", "https://www.zim.gov.zw/"],
        ["Zimbabwe Revenue Authority", "Tax and customs information.", "https://www.zimra.co.zw/"]
      ],
      jobs: [
        ["Public Service Commission", "Public-sector employment information.", "https://www.psc.gov.zw/"]
      ],
      education: [
        ["University of Zimbabwe", "University information.", "https://www.uz.ac.zw/"],
        ["Zimbabwe School Examinations Council", "National examination information.", "https://www.zimsec.co.zw/"]
      ],
      travel: [
        ["Air Zimbabwe", "National airline information.", "https://www.airzimbabwe.aero/"]
      ]
    }
  }

});

/* ---------- PART 4 END ---------- */

/* ---------- PART 5: AMERICAS ---------- */

Object.assign(window.VYRO_COUNTRIES, {

  "Antigua and Barbuda": {
    flag: "🇦🇬", region: "Caribbean",
    description: "Government, education and travel resources for Antigua and Barbuda.",
    resources: {
      government: [
        ["Antigua and Barbuda Government", "Official government information.", "https://ab.gov.ag/"]
      ],
      education: [
        ["University of the West Indies", "Regional university and study information.", "https://www.uwi.edu/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Caribbean Airlines", "Regional airline information.", "https://www.caribbean-airlines.com/"]
      ]
    }
  },

  "Argentina": {
    flag: "🇦🇷", region: "South America",
    description: "Government, jobs, education and travel resources for Argentina.",
    resources: {
      government: [
        ["Argentina Government", "Official national government portal.", "https://www.argentina.gob.ar/"],
        ["AFIP", "Tax and public revenue information.", "https://www.afip.gob.ar/"]
      ],
      jobs: [
        ["Argentina Employment Portal", "Employment and job-search information.", "https://www.argentina.gob.ar/trabajo"]
      ],
      education: [
        ["Ministry of Education", "National education information.", "https://www.argentina.gob.ar/educacion"],
        ["University of Buenos Aires", "University courses and admissions.", "https://www.uba.ar/"]
      ],
      travel: [
        ["Aerolineas Argentinas", "National airline information.", "https://www.aerolineas.com.ar/"]
      ]
    }
  },

  "Bahamas": {
    flag: "🇧🇸", region: "Caribbean",
    description: "Government and education resources for The Bahamas.",
    resources: {
      government: [
        ["Bahamas Government", "Official government portal.", "https://www.bahamas.gov.bs/"]
      ],
      education: [
        ["University of The Bahamas", "University information and admissions.", "https://www.ub.edu.bs/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Bahamasair", "National airline information.", "https://www.bahamasair.com/"]
      ]
    }
  },

  "Barbados": {
    flag: "🇧🇧", region: "Caribbean",
    description: "Government, education and travel resources for Barbados.",
    resources: {
      government: [
        ["Barbados Government", "Official government portal.", "https://www.gov.bb/"]
      ],
      jobs: [
        ["Barbados Employment", "Government employment information.", "https://labour.gov.bb/"]
      ],
      education: [
        ["University of the West Indies - Cave Hill", "University information.", "https://www.cavehill.uwi.edu/"]
      ],
      travel: [
        ["Grantley Adams Airport", "Airport and travel information.", "https://gaia.bb/"]
      ]
    }
  },

  "Belize": {
    flag: "🇧🇿", region: "Central America",
    description: "Government, education and travel resources for Belize.",
    resources: {
      government: [
        ["Belize Government", "Official government portal.", "https://www.gov.bz/"]
      ],
      education: [
        ["University of Belize", "University information.", "https://www.ub.edu.bz/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Belize Tourism Board", "Official tourism information.", "https://www.travelbelize.org/"]
      ]
    }
  },

  "Bolivia": {
    flag: "🇧🇴", region: "South America",
    description: "Government and education resources for Bolivia.",
    resources: {
      government: [
        ["Bolivia Government", "Official government information.", "https://www.bolivia.gob.bo/"]
      ],
      education: [
        ["Ministry of Education", "National education information.", "https://www.minedu.gob.bo/"],
        ["Universidad Mayor de San Andrés", "Public university information.", "https://www.umsa.bo/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["BoA", "Bolivian national airline information.", "https://www.boa.bo/"]
      ]
    }
  },

  "Brazil": {
    flag: "🇧🇷", region: "South America",
    description: "Government, jobs, education, banking and travel resources for Brazil.",
    resources: {
      government: [
        ["Brazil Government", "Official federal government portal.", "https://www.gov.br/"],
        ["Federal Revenue Service", "Tax and customs services.", "https://www.gov.br/receitafederal/"],
        ["Meu INSS", "Social security services.", "https://meu.inss.gov.br/"]
      ],
      jobs: [
        ["Emprega Brasil", "Government employment services.", "https://empregabrasil.mte.gov.br/"],
        ["Ministry of Labour", "Labour and employment information.", "https://www.gov.br/trabalho-e-emprego/"]
      ],
      education: [
        ["Ministry of Education", "National education information.", "https://www.gov.br/mec/"],
        ["CAPES", "Higher education and research support.", "https://www.gov.br/capes/"],
        ["University of São Paulo", "University information.", "https://www5.usp.br/"]
      ],
      banking: [
        ["Central Bank of Brazil", "Central banking and financial information.", "https://www.bcb.gov.br/"]
      ],
      travel: [
        ["GOL Airlines", "Brazilian airline information.", "https://www.voegol.com.br/"],
        ["LATAM Brazil", "Flight booking and travel information.", "https://www.latamairlines.com/"]
      ]
    }
  },

  "Canada": {
    flag: "🇨🇦", region: "North America",
    description: "Government, jobs, education, banking and travel resources for Canada.",
    resources: {
      government: [
        ["Government of Canada", "Federal government services and information.", "https://www.canada.ca/"],
        ["Canada Revenue Agency", "Tax and benefits information.", "https://www.canada.ca/en/revenue-agency.html"],
        ["Service Canada", "Public services and benefit information.", "https://www.canada.ca/en/employment-social-development/corporate/portfolio/service-canada.html"]
      ],
      jobs: [
        ["Job Bank Canada", "Official Canadian job-search service.", "https://www.jobbank.gc.ca/"],
        ["Federal Government Jobs", "Government employment opportunities.", "https://www.canada.ca/en/services/jobs/opportunities/government.html"]
      ],
      education: [
        ["Universities Canada", "Canadian university directory.", "https://univcan.ca/"],
        ["Study in Canada", "Official international student information.", "https://www.educanada.ca/"],
        ["University of Toronto", "University information.", "https://www.utoronto.ca/"],
        ["University of British Columbia", "University courses and admissions.", "https://www.ubc.ca/"]
      ],
      banking: [
        ["Bank of Canada", "Central bank and financial information.", "https://www.bankofcanada.ca/"],
        ["Financial Consumer Agency", "Financial consumer information.", "https://www.canada.ca/en/financial-consumer-agency.html"]
      ],
      travel: [
        ["VIA Rail", "Canadian passenger railway.", "https://www.viarail.ca/"],
        ["Air Canada", "National airline information.", "https://www.aircanada.com/"]
      ]
    }
  },

  "Chile": {
    flag: "🇨🇱", region: "South America",
    description: "Government, education and travel resources for Chile.",
    resources: {
      government: [
        ["Chile Government", "Official government portal.", "https://www.gob.cl/"],
        ["ChileAtiende", "Public services and citizen information.", "https://www.chileatiende.gob.cl/"]
      ],
      jobs: [
        ["SENCE", "Employment training and job support.", "https://www.sence.cl/"],
        ["National Employment Exchange", "Job-search services.", "https://www.bne.cl/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://www.mineduc.cl/"],
        ["University of Chile", "University information.", "https://uchile.cl/"]
      ],
      travel: [
        ["LATAM Airlines", "Regional and international flights.", "https://www.latamairlines.com/"]
      ]
    }
  },

  "Colombia": {
    flag: "🇨🇴", region: "South America",
    description: "Government, jobs, education and travel resources for Colombia.",
    resources: {
      government: [
        ["Colombia Government", "Official government portal.", "https://www.gov.co/"],
        ["DIAN", "Tax and customs services.", "https://www.dian.gov.co/"]
      ],
      jobs: [
        ["Servicio Público de Empleo", "Public employment service.", "https://www.serviciodeempleo.gov.co/"],
        ["SENA", "Vocational training and employment support.", "https://www.sena.edu.co/"]
      ],
      education: [
        ["Ministry of Education", "National education information.", "https://www.mineducacion.gov.co/"],
        ["National University of Colombia", "University information.", "https://unal.edu.co/"]
      ],
      travel: [
        ["Avianca", "Colombian airline information.", "https://www.avianca.com/"]
      ]
    }
  },

  "Costa Rica": {
    flag: "🇨🇷", region: "Central America",
    description: "Government, education and travel resources for Costa Rica.",
    resources: {
      government: [
        ["Costa Rica Government", "Official government portal.", "https://www.presidencia.go.cr/"],
        ["National Digital Government", "Digital public services and information.", "https://www.gob.go.cr/"]
      ],
      jobs: [
        ["Ministry of Labour", "Employment and labour information.", "https://www.mtss.go.cr/"]
      ],
      education: [
        ["Ministry of Public Education", "Education information.", "https://www.mep.go.cr/"],
        ["University of Costa Rica", "University information.", "https://www.ucr.ac.cr/"]
      ],
      travel: [
        ["Visit Costa Rica", "Official tourism information.", "https://www.visitcostarica.com/"]
      ]
    }
  },

  "Cuba": {
    flag: "🇨🇺", region: "Caribbean",
    description: "Government and education information for Cuba.",
    resources: {
      government: [
        ["Cuba Government", "Official government information.", "https://www.cubagob.cu/"]
      ],
      education: [
        ["Ministry of Higher Education", "Higher education information.", "https://www.mes.gob.cu/"],
        ["University of Havana", "University information.", "https://www.uh.cu/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Cuban Aviation", "Airline and travel information.", "https://www.cubana.cu/"]
      ]
    }
  },

  "Dominica": {
    flag: "🇩🇲", region: "Caribbean",
    description: "Government and education resources for Dominica.",
    resources: {
      government: [
        ["Dominica Government", "Official government portal.", "https://dominica.gov.dm/"]
      ],
      education: [
        ["Dominica State College", "College information.", "https://dsc.edu.dm/"],
        ["University of the West Indies", "Regional university information.", "https://www.uwi.edu/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Discover Dominica", "Tourism information.", "https://discoverdominica.com/"]
      ]
    }
  },

  "Dominican Republic": {
    flag: "🇩🇴", region: "Caribbean",
    description: "Government, education and travel resources for the Dominican Republic.",
    resources: {
      government: [
        ["Dominican Republic Government", "Official government portal.", "https://www.gob.do/"]
      ],
      jobs: [
        ["Ministry of Labour", "Employment and labour information.", "https://mt.gob.do/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://www.ministeriodeeducacion.gob.do/"],
        ["Autonomous University of Santo Domingo", "Public university information.", "https://uasd.edu.do/"]
      ],
      travel: [
        ["Arajet", "Dominican airline information.", "https://www.arajet.com/"]
      ]
    }
  },

  "Ecuador": {
    flag: "🇪🇨", region: "South America",
    description: "Government, education and travel resources for Ecuador.",
    resources: {
      government: [
        ["Ecuador Government", "Official government portal.", "https://www.gob.ec/"],
        ["SRI", "Tax and revenue services.", "https://www.sri.gob.ec/"]
      ],
      jobs: [
        ["Ministry of Labour", "Employment and labour services.", "https://www.trabajo.gob.ec/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://educacion.gob.ec/"],
        ["University of Ecuador", "Higher education information.", "https://www.educacionsuperior.gob.ec/"]
      ],
      travel: [
        ["LATAM Airlines", "Flight and travel information.", "https://www.latamairlines.com/"]
      ]
    }
  },

  "El Salvador": {
    flag: "🇸🇻", region: "Central America",
    description: "Government, education and travel resources for El Salvador.",
    resources: {
      government: [
        ["El Salvador Government", "Official government portal.", "https://www.gob.sv/"]
      ],
      jobs: [
        ["Ministry of Labour", "Employment information.", "https://www.mtps.gob.sv/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://www.mined.gob.sv/"],
        ["University of El Salvador", "Public university information.", "https://www.ues.edu.sv/"]
      ],
      travel: [
        ["El Salvador Tourism", "Official tourism information.", "https://elsalvador.travel/"]
      ]
    }
  },

  "Grenada": {
    flag: "🇬🇩", region: "Caribbean",
    description: "Government and education resources for Grenada.",
    resources: {
      government: [
        ["Grenada Government", "Official government portal.", "https://www.gov.gd/"]
      ],
      education: [
        ["T.A. Marryshow Community College", "College information.", "https://www.tamcc.edu.gd/"],
        ["St. George's University", "University information.", "https://www.sgu.edu/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Grenada Tourism Authority", "Official tourism information.", "https://www.puregrenada.com/"]
      ]
    }
  },

  "Guatemala": {
    flag: "🇬🇹", region: "Central America",
    description: "Government, education and travel resources for Guatemala.",
    resources: {
      government: [
        ["Guatemala Government", "Official government portal.", "https://www.gob.gt/"],
        ["SAT Guatemala", "Tax administration services.", "https://portal.sat.gob.gt/"]
      ],
      jobs: [
        ["Ministry of Labour", "Employment and labour information.", "https://www.mintrabajo.gob.gt/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://www.mineduc.gob.gt/"],
        ["University of San Carlos", "Public university information.", "https://www.usac.edu.gt/"]
      ],
      travel: [
        ["Guatemala Tourism", "Official tourism information.", "https://inguat.gob.gt/"]
      ]
    }
  },

  "Guyana": {
    flag: "🇬🇾", region: "South America",
    description: "Government, education and travel resources for Guyana.",
    resources: {
      government: [
        ["Guyana Government", "Official government portal.", "https://www.gov.gy/"],
        ["Guyana Revenue Authority", "Tax and customs information.", "https://www.gra.gov.gy/"]
      ],
      jobs: [
        ["Public Service Commission", "Public-sector employment information.", "https://psc.gov.gy/"]
      ],
      education: [
        ["University of Guyana", "University information.", "https://www.uog.edu.gy/"],
        ["Ministry of Education", "Education information.", "https://education.gov.gy/"]
      ],
      travel: [
        ["Guyana Tourism Authority", "Tourism information.", "https://www.guyanatourism.com/"]
      ]
    }
  },

  "Haiti": {
    flag: "🇭🇹", region: "Caribbean",
    description: "Government and education resources for Haiti.",
    resources: {
      government: [
        ["Haiti Government", "Official government information.", "https://www.gouv.ht/"]
      ],
      education: [
        ["Ministry of National Education", "Education information.", "https://menfp.gouv.ht/"],
        ["State University of Haiti", "University information.", "https://ueh.edu.ht/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Caribbean Airlines", "Regional airline information.", "https://www.caribbean-airlines.com/"]
      ]
    }
  },

  "Honduras": {
    flag: "🇭🇳", region: "Central America",
    description: "Government, education and travel resources for Honduras.",
    resources: {
      government: [
        ["Honduras Government", "Official government portal.", "https://www.gob.hn/"]
      ],
      jobs: [
        ["Ministry of Labour", "Employment and labour information.", "https://www.trabajo.gob.hn/"]
      ],
      education: [
        ["National Autonomous University of Honduras", "Public university information.", "https://www.unah.edu.hn/"],
        ["Ministry of Education", "Education information.", "https://www.se.gob.hn/"]
      ],
      travel: [
        ["Honduras Tourism", "Tourism information.", "https://www.iht.hn/"]
      ]
    }
  },

  "Jamaica": {
    flag: "🇯🇲", region: "Caribbean",
    description: "Government, jobs, education and travel resources for Jamaica.",
    resources: {
      government: [
        ["Jamaica Government", "Official government portal.", "https://www.gov.jm/"],
        ["Tax Administration Jamaica", "Tax services and information.", "https://www.jamaicatax.gov.jm/"]
      ],
      jobs: [
        ["Public Service Commission", "Public service employment information.", "https://www.cps.gov.jm/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://moey.gov.jm/"],
        ["University of the West Indies - Mona", "University information.", "https://www.mona.uwi.edu/"]
      ],
      travel: [
        ["Jamaica Tourist Board", "Official tourism information.", "https://www.visitjamaica.com/"],
        ["Caribbean Airlines", "Regional airline information.", "https://www.caribbean-airlines.com/"]
      ]
    }
  },

  "Mexico": {
    flag: "🇲🇽", region: "North America",
    description: "Government, employment, education and travel resources for Mexico.",
    resources: {
      government: [
        ["Mexico Government", "Official federal government portal.", "https://www.gob.mx/"],
        ["SAT Mexico", "Tax administration services.", "https://www.sat.gob.mx/"],
        ["IMSS", "Social security and healthcare information.", "https://www.imss.gob.mx/"]
      ],
      jobs: [
        ["Servicio Nacional de Empleo", "National employment service.", "https://www.empleo.gob.mx/"],
        ["STPS", "Labour and employment information.", "https://www.gob.mx/stps"]
      ],
      education: [
        ["SEP", "Ministry of Public Education.", "https://www.gob.mx/sep"],
        ["UNAM", "National Autonomous University of Mexico.", "https://www.unam.mx/"],
        ["IPN", "National Polytechnic Institute.", "https://www.ipn.mx/"]
      ],
      banking: [
        ["Bank of Mexico", "Central bank information.", "https://www.banxico.org.mx/"]
      ],
      travel: [
        ["Aeromexico", "National airline information.", "https://www.aeromexico.com/"],
        ["Mexico Tourism", "Official tourism information.", "https://www.visitmexico.com/"]
      ]
    }
  },

  "Nicaragua": {
    flag: "🇳🇮", region: "Central America",
    description: "Government and education resources for Nicaragua.",
    resources: {
      government: [
        ["Nicaragua Government", "Official government information.", "https://www.el19digital.com/"]
      ],
      education: [
        ["National Autonomous University of Nicaragua", "University information.", "https://www.unan.edu.ni/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Nicaragua Tourism", "Tourism information.", "https://www.visitnicaragua.com/"]
      ]
    }
  },

  "Panama": {
    flag: "🇵🇦", region: "Central America",
    description: "Government, education and travel resources for Panama.",
    resources: {
      government: [
        ["Panama Government", "Official government portal.", "https://www.panama.gob.pa/"],
        ["Panama Revenue Service", "Tax and revenue information.", "https://dgi.mef.gob.pa/"]
      ],
      jobs: [
        ["Ministry of Labour", "Employment and labour information.", "https://www.mitradel.gob.pa/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://www.meduca.gob.pa/"],
        ["University of Panama", "Public university information.", "https://www.up.ac.pa/"]
      ],
      travel: [
        ["Panama Tourism", "Official tourism information.", "https://www.tourismpanama.com/"],
        ["Copa Airlines", "Panamanian airline information.", "https://www.copaair.com/"]
      ]
    }
  },

  "Paraguay": {
    flag: "🇵🇾", region: "South America",
    description: "Government, education and travel resources for Paraguay.",
    resources: {
      government: [
        ["Paraguay Government", "Official government portal.", "https://www.paraguay.gov.py/"],
        ["DNIT", "Tax and customs information.", "https://www.dnit.gov.py/"]
      ],
      jobs: [
        ["Ministry of Labour", "Employment and labour services.", "https://www.mtess.gov.py/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://www.mec.gov.py/"],
        ["National University of Asunción", "University information.", "https://www.una.py/"]
      ],
      travel: [
        ["Paranair", "Paraguayan airline information.", "https://www.paranair.com/"]
      ]
    }
  },

  "Peru": {
    flag: "🇵🇪", region: "South America",
    description: "Government, employment, education and travel resources for Peru.",
    resources: {
      government: [
        ["Peru Government", "Official government portal.", "https://www.gob.pe/"],
        ["SUNAT", "Tax and customs services.", "https://www.sunat.gob.pe/"]
      ],
      jobs: [
        ["Ministry of Labour", "Employment and labour information.", "https://www.gob.pe/mtpe"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://www.gob.pe/minedu"],
        ["SUNEDU", "University licensing and higher education information.", "https://www.sunedu.gob.pe/"],
        ["National University of San Marcos", "University information.", "https://www.unmsm.edu.pe/"]
      ],
      travel: [
        ["LATAM Airlines", "Regional and international flights.", "https://www.latamairlines.com/"],
        ["Peru Travel", "Official tourism information.", "https://www.peru.travel/"]
      ]
    }
  },

  "Saint Kitts and Nevis": {
    flag: "🇰🇳", region: "Caribbean",
    description: "Government and education resources for Saint Kitts and Nevis.",
    resources: {
      government: [
        ["Saint Kitts and Nevis Government", "Official government portal.", "https://www.gov.kn/"]
      ],
      education: [
        ["University of the West Indies", "Regional university information.", "https://www.uwi.edu/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Caribbean Airlines", "Regional airline information.", "https://www.caribbean-airlines.com/"]
      ]
    }
  },

  "Saint Lucia": {
    flag: "🇱🇨", region: "Caribbean",
    description: "Government, education and travel resources for Saint Lucia.",
    resources: {
      government: [
        ["Saint Lucia Government", "Official government portal.", "https://www.govt.lc/"]
      ],
      education: [
        ["Sir Arthur Lewis Community College", "College information.", "https://www.salcc.edu.lc/"],
        ["University of the West Indies", "Regional university information.", "https://www.uwi.edu/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Saint Lucia Tourism", "Official tourism information.", "https://www.stlucia.org/"]
      ]
    }
  },

  "Saint Vincent and the Grenadines": {
    flag: "🇻🇨", region: "Caribbean",
    description: "Government and education resources for Saint Vincent and the Grenadines.",
    resources: {
      government: [
        ["Saint Vincent Government", "Official government portal.", "https://www.gov.vc/"]
      ],
      education: [
        ["St. Vincent and the Grenadines Community College", "College information.", "https://svgcc.vc/"],
        ["University of the West Indies", "Regional university information.", "https://www.uwi.edu/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["SVG Tourism", "Tourism information.", "https://discoversvg.com/"]
      ]
    }
  },

  "Suriname": {
    flag: "🇸🇷", region: "South America",
    description: "Government and education resources for Suriname.",
    resources: {
      government: [
        ["Suriname Government", "Official government portal.", "https://www.gov.sr/"]
      ],
      education: [
        ["Anton de Kom University", "University information.", "https://www.uvs.edu/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Suriname Tourism", "Tourism information.", "https://www.suriname.travel/"]
      ]
    }
  },

  "Trinidad and Tobago": {
    flag: "🇹🇹", region: "Caribbean",
    description: "Government, education, employment and travel resources for Trinidad and Tobago.",
    resources: {
      government: [
        ["Trinidad and Tobago Government", "Official government portal.", "https://www.gov.tt/"],
        ["Board of Inland Revenue", "Tax information and services.", "https://www.ird.gov.tt/"]
      ],
      jobs: [
        ["Ministry of Labour", "Employment and labour information.", "https://labour.gov.tt/"]
      ],
      education: [
        ["Ministry of Education", "Education information.", "https://www.moe.gov.tt/"],
        ["University of the West Indies - St. Augustine", "University information.", "https://sta.uwi.edu/"]
      ],
      travel: [
        ["Caribbean Airlines", "National and regional airline information.", "https://www.caribbean-airlines.com/"]
      ]
    }
  },

  "United States": {
    flag: "🇺🇸", region: "North America",
    description: "Government, jobs, education, finance and travel resources for the United States.",
    resources: {
      government: [
        ["USA.gov", "Official US government services and information.", "https://www.usa.gov/"],
        ["IRS", "Federal tax information and services.", "https://www.irs.gov/"],
        ["Social Security Administration", "Social security and benefit information.", "https://www.ssa.gov/"],
        ["USCIS", "Immigration and citizenship information.", "https://www.uscis.gov/"],
        ["Department of State", "Passports and international travel information.", "https://www.state.gov/"]
      ],
      jobs: [
        ["USAJOBS", "Official federal government job portal.", "https://www.usajobs.gov/"],
        ["CareerOneStop", "Career exploration and employment resources.", "https://www.careeronestop.org/"],
        ["Department of Labor", "Employment and labour information.", "https://www.dol.gov/"]
      ],
      education: [
        ["US Department of Education", "Federal education information.", "https://www.ed.gov/"],
        ["Federal Student Aid", "Student aid and financial support information.", "https://studentaid.gov/"],
        ["College Board", "College planning and exam information.", "https://www.collegeboard.org/"],
        ["MIT", "University courses and admissions.", "https://www.mit.edu/"],
        ["Harvard University", "University information.", "https://www.harvard.edu/"],
        ["Stanford University", "University information.", "https://www.stanford.edu/"]
      ],
      banking: [
        ["Federal Reserve", "US central banking information.", "https://www.federalreserve.gov/"],
        ["Consumer Financial Protection Bureau", "Financial consumer guidance.", "https://www.consumerfinance.gov/"]
      ],
      healthcare: [
        ["HealthCare.gov", "Official health insurance marketplace information.", "https://www.healthcare.gov/"],
        ["CDC", "Public health information.", "https://www.cdc.gov/"],
        ["Medicare", "Government health coverage information.", "https://www.medicare.gov/"]
      ],
      travel: [
        ["Amtrak", "Passenger rail services.", "https://www.amtrak.com/"],
        ["TSA", "Airport security and travel guidance.", "https://www.tsa.gov/"],
        ["United Airlines", "Airline and flight information.", "https://www.united.com/"]
      ]
    }
  },

  "Uruguay": {
    flag: "🇺🇾", region: "South America",
    description: "Government, education and travel resources for Uruguay.",
    resources: {
      government: [
        ["Uruguay Government", "Official government portal.", "https://www.gub.uy/"],
        ["DGI", "Tax administration services.", "https://www.dgi.gub.uy/"]
      ],
      jobs: [
        ["National Employment Directorate", "Employment and labour information.", "https://www.gub.uy/ministerio-trabajo-seguridad-social/"]
      ],
      education: [
        ["Ministry of Education and Culture", "Education information.", "https://www.gub.uy/ministerio-educacion-cultura/"],
        ["University of the Republic", "Public university information.", "https://udelar.edu.uy/"]
      ],
      travel: [
        ["Uruguay Tourism", "Official tourism information.", "https://www.uruguaynatural.com/"]
      ]
    }
  },

  "Venezuela": {
    flag: "🇻🇪", region: "South America",
    description: "Government, education and travel information for Venezuela.",
    resources: {
      government: [
        ["Venezuela Government", "Official government information.", "https://www.gob.ve/"]
      ],
      education: [
        ["Ministry of University Education", "Higher education information.", "https://www.mppe.gob.ve/"],
        ["Central University of Venezuela", "University information.", "https://www.ucv.ve/"]
      ],
      jobs: [
        ["International Jobs", "International job search platform.", "https://www.linkedin.com/jobs/"]
      ],
      travel: [
        ["Conviasa", "Venezuelan airline information.", "https://www.conviasa.aero/"]
      ]
    }
  }

});

/* ---------- PART 5 END ---------- */

/* ---------- PART 6: GLOBAL RESOURCES + FINAL ---------- */

Object.assign(window.VYRO_COUNTRIES, {

  "International Resources": {
    flag: "🌐",
    region: "International",
    description: "Global resources for learning, careers, technology and travel.",
    resources: {
      jobs: [
        ["LinkedIn Jobs", "International professional job search.", "https://www.linkedin.com/jobs/"],
        ["Indeed", "International job search platform.", "https://www.indeed.com/"],
        ["Remote OK", "Remote work listings.", "https://remoteok.com/"],
        ["Wellfound", "Startup jobs and career discovery.", "https://wellfound.com/"]
      ],
      education: [
        ["Khan Academy", "Free educational lessons.", "https://www.khanacademy.org/"],
        ["Coursera", "Online courses from institutions.", "https://www.coursera.org/"],
        ["edX", "Online courses and learning programs.", "https://www.edx.org/"],
        ["MIT OpenCourseWare", "Open university course materials.", "https://ocw.mit.edu/"],
        ["OpenLearn", "Free learning resources.", "https://www.open.edu/openlearn/"]
      ],
      technology: [
        ["GitHub", "Software development and open-source projects.", "https://github.com/"],
        ["MDN Web Docs", "Web development documentation.", "https://developer.mozilla.org/"],
        ["W3Schools", "Programming and web development tutorials.", "https://www.w3schools.com/"],
        ["freeCodeCamp", "Free coding lessons and projects.", "https://www.freecodecamp.org/"],
        ["Google Developers", "Developer tools and documentation.", "https://developers.google.com/"]
      ],
      freelancing: [
        ["Fiverr", "Freelance services marketplace.", "https://www.fiverr.com/"],
        ["Upwork", "Freelance project marketplace.", "https://www.upwork.com/"],
        ["Freelancer", "Freelance projects and services.", "https://www.freelancer.com/"],
        ["Behance", "Creative portfolio and design community.", "https://www.behance.net/"]
      ],
      travel: [
        ["Skyscanner", "Compare flight options.", "https://www.skyscanner.net/"],
        ["Booking.com", "Discover accommodation options.", "https://www.booking.com/"],
        ["Tripadvisor", "Travel information and reviews.", "https://www.tripadvisor.com/"]
      ]
    }
  }

});
javascript
/* =========================================
   VYRO DATABASE COMPLETION
   BATCH 1 — AFGHANISTAN
========================================= */

(function () {
  const af = window.VYRO_COUNTRIES["Afghanistan"];

  if (!af) {
    console.error("VYRO: Afghanistan entry not found.");
    return;
  }

  af.resources = af.resources || {};

  // SHOPPING
  af.resources.shopping = [
    [
      "Sawdagar",
      "Afghanistan online shopping marketplace connecting local suppliers, retailers and customers.",
      "https://sawdagar.com/"
    ],
    [
      "Sale.af",
      "Afghanistan e-commerce marketplace for electronics, home appliances, books, clothing and other products.",
      "https://sale.af/"
    ]
  ];

  // FOOD
  af.resources.food = [
    [
      "Zhmary",
      "Food and grocery delivery platform serving multiple Afghan cities.",
      "https://www.zhmary.com/"
    ],
    [
      "Loqma",
      "Online restaurant discovery and food ordering platform in Afghanistan.",
      "https://www.loqma.af/en"
    ],
    [
      "Mizban",
      "Food ordering platform for restaurant discovery, delivery and pickup in supported Afghan cities.",
      "https://dev.mizbanapp.com/en/faq"
    ]
  ];

  // PROPERTY
  af.resources.property = [
    [
      "Home.af",
      "Afghanistan property platform for houses, apartments, land and commercial properties.",
      "https://home.af/"
    ],
    [
      "Afghanabad",
      "Property listings for buying and renting houses, apartments, land and shops in Afghanistan.",
      "https://www.afghanabad.com/en/"
    ],
    [
      "Asoda",
      "Real estate marketplace for buying, selling and renting properties across Afghanistan.",
      "https://asoda.app/en"
    ]
  ];

  // TRANSPORT
  af.resources.transport = [
    [
      "Ministry of Transport and Civil Aviation",
      "Official transport and civil aviation information, regulation and passenger transport resources.",
      "https://mot.gov.af/en"
    ],
    [
      "Ministry of Public Works",
      "Government information about roads, highways, bridges and transport infrastructure.",
      "https://mopw.gov.af/"
    ],
    [
      "Afghanistan Rail Network",
      "Information about Afghanistan's national railway network and regional rail connectivity.",
      "https://recca.mfa.gov.af/afghanistan-rail-network/"
    ]
  ];

  console.log("VYRO: Afghanistan missing categories updated.");
})();

/* ---------- PART 6 END ---------- */
