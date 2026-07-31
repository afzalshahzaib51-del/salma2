export const companyInfo = {
  name: "Al Muheet Al Safi Technical Services",
  shortName: "Al Muheet Al Safi",
  phone: "+971 50 123 4567",
  phoneDisplay: "050 123 4567",
  whatsapp: "+971501234567",
  email: "info@almuheetalsafi.com",
  address: "Dubai, United Arab Emirates",
  url: "https://almuheetalsafi.com",
  logo: "https://almuheetalsafi.com/logo.png",
  foundingYear: 2014,
  rating: 4.9,
  reviewCount: 2847,
  hours: "24/7",
} as const;

export const emirates = [
  { id: "dubai", name: "Dubai", nameAr: "دبي", population: "3.5M" },
  { id: "abu-dhabi", name: "Abu Dhabi", nameAr: "أبوظبي", population: "1.5M" },
  { id: "sharjah", name: "Sharjah", nameAr: "الشارقة", population: "1.8M" },
  { id: "ajman", name: "Ajman", nameAr: "عجمان", population: "540K" },
  { id: "ras-al-khaimah", name: "Ras Al Khaimah", nameAr: "رأس الخيمة", population: "416K" },
  { id: "fujairah", name: "Fujairah", nameAr: "الفجيرة", population: "256K" },
  { id: "umm-al-quwain", name: "Umm Al Quwain", nameAr: "أم القيوين", population: "72K" },
] as const;

export type EmirateId = (typeof emirates)[number]["id"];

export const emirateAreas: Record<EmirateId, string[]> = {
  dubai: [
    "Downtown Dubai", "Dubai Marina", "Jumeirah", "Business Bay", "Deira", "Bur Dubai",
    "Al Barsha", "JLT", "Palm Jumeirah", "Dubai Silicon Oasis", "Arabian Ranches", "Mirdif",
    "International City", "Dubai Investment Park", "Al Quoz", "Dubai Sports City", "Motor City",
    "Jumeirah Village Circle", "Jumeirah Village Triangle", "Dubai Production City", "Al Furjan",
    "Discovery Gardens", "The Greens", "Tecom", "Karama", "Satwa", "Rashidiya", "Nad Al Sheba",
    "Al Warqa", "Mankhool", "Oud Metha", "Umm Hurair", "Al Safa", "Al Wasl", "City Walk",
    "Bluewaters", "Dubai Hills", "Mohammed Bin Rashid City", "Damac Hills", "Akoya", "Town Square",
    "Dubai South", "Expo City", "Al Khail Heights", "Meydan", "Nad Al Hamar", "Warsan", "Wadi Al Safa",
    "Other (Please Specify)",
  ],
  "abu-dhabi": [
    "Corniche", "Al Reem Island", "Saadiyat Island", "Yas Island", "Al Raha Beach", "Khalifa City",
    "Mohammed Bin Zayed City", "Al Khalidiyah", "Al Bateen", "Al Mushrif", "Al Nahyan", "Al Karamah",
    "Al Rowdah", "Al Zaab", "Al Manhal", "Al Maqtaa", "Al Wahda", "Tourist Club Area", "Mussafah",
    "Shakhbout City", "Al Shamkha", "Al Ain City", "Baniyas", "Al Mafraq", "Madinat Zayed",
    "Other (Please Specify)",
  ],
  sharjah: [
    "Al Nahda", "Al Khan", "Al Qasimia", "Al Taawun", "Al Majaz", "Al Mamzar", "Muwaileh",
    "Al Juraina", "Al Yarmook", "Al Sabkha", "Al Rolla", "Al Nabba", "Al Qulayaa", "Al Saja",
    "Industrial Area", "University City", "Al Dhaid", "Khor Fakkan", "Kalba", "Dibba Al Hisn",
    "Other (Please Specify)",
  ],
  ajman: [
    "Al Nuaimiya", "Al Rashidiya", "Al Jurf", "Al Hamidiya", "Al Mowaihat", "Al Yasmeen",
    "Al Zahra", "Al Rawda", "Al Jerf", "Emirates City", "Al Hamriya", "Al Manama", "Masfout",
    "Other (Please Specify)",
  ],
  "ras-al-khaimah": [
    "Al Nakheel", "Al Hamra Village", "Al Marjan Island", "Mina Al Arab", "Al Dhait",
    "Al Qusaidat", "Al Qurm", "Dafan Al Khor", "Julphar", "Seih Al Burairat", "Al Rams",
    "Sha\'am", "Masafi",
    "Other (Please Specify)",
  ],
  fujairah: [
    "Al Fujairah City", "Dibba Al Fujairah", "Al Badiyah", "Al Hayl", "Al Taween", "Madhab",
    "Sakamkam", "Al Faseel", "Al Hail", "Al Aqah", "Mirbah", "Khor Fakkan",
    "Other (Please Specify)",
  ],
  "umm-al-quwain": [
    "Al Raas", "Al Darb", "Al Salamah", "Al Rashidiya", "Al Khor", "Al Humrah", "Al Sooor",
    "Al Ramlah", "UAQ Free Trade Zone", "Al Dour", "Falaj Al Mualla",
    "Other (Please Specify)",
  ],
};

export const services = [
  {
    id: "tv-wall-mount-installation",
    title: "TV Wall Mount Installation",
    shortDescription: "Professional TV mounting for all brands & sizes. Secure installation with hidden cable management.",
    description: `Our certified technicians provide premium TV wall mount installation across all 7 Emirates. We handle all television brands including Samsung, LG, Sony, TCL, Hisense, and Philips — from 32\" to 100\" screens. Whether you need a fixed, tilting, or full-motion swivel bracket, we ensure secure mounting on drywall, concrete, brick, or wooden studs. Every installation includes professional cable management, level alignment, and post-service cleanup. Same-day booking available in Dubai, Abu Dhabi, and Sharjah.`,
    icon: "Monitor",
    image: "https://kimi-web-img.moonshot.cn/img/blog.sanus.com/49c36ed625fdde740cc521dbe63b5a12ec0ed1f0.png",
    features: ["All TV brands & sizes (32\"-100\")", "Drywall, concrete & brick mounting", "Hidden cable management", "Tilt, swivel & full-motion brackets", "Same-day service available"],
    priceRange: "AED 149 – 399",
    duration: "45 min – 2 hours",
    keywords: ["TV mounting", "TV installation", "wall bracket", "television setup"],
  },
  {
    id: "satellite-dish-installation",
    title: "Satellite Dish Installation",
    shortDescription: "Expert satellite dish setup for OSN, beIN, and free-to-air channels across the UAE.",
    description: `Get crystal-clear satellite TV with our professional dish installation service. We install, align, and configure satellite dishes for OSN, beIN Sports, Yahsat, and free-to-air channels. Our technicians use professional signal meters to achieve optimal signal strength and ensure weather-resistant mounting on balconies, rooftops, or walls. We also handle multi-room setups, LNB upgrades, and dish relocation across Dubai, Abu Dhabi, Sharjah, and all Emirates.`,
    icon: "Satellite",
    image: "https://kimi-web-img.moonshot.cn/img/images.stockcake.com/d5d10198c526c6c552ec272ed101373c4dd41473.jpg",
    features: ["OSN, beIN & Yahsat setup", "Signal optimization", "Multi-room installations", "Dish relocation & repair", "Weatherproof mounting"],
    priceRange: "AED 199 – 499",
    duration: "1 – 3 hours",
    keywords: ["satellite dish", "OSN installation", "beIN sports", "dish alignment"],
  },
  {
    id: "cctv-installation",
    title: "CCTV Installation",
    shortDescription: "Complete security camera systems for homes, villas, offices, and warehouses.",
    description: `Protect your property with our comprehensive CCTV installation services. We design and install HD, IP, and wireless camera systems tailored to your specific security needs. From single-camera home setups to multi-camera commercial installations, our licensed security technicians ensure complete coverage, remote mobile access setup, and night-vision optimization. We serve residential villas, apartments, offices, retail stores, and industrial warehouses across the entire UAE.`,
    icon: "Camera",
    image: "https://kimi-web-img.moonshot.cn/img/111hitechsecurity.com/a5ab328d83728d69762452ec5626093bc5403ecb.jpg",
    features: ["HD & 4K camera systems", "Remote mobile viewing", "Night vision setup", "Motion detection", "Cloud & NVR storage"],
    priceRange: "AED 499 – 2,999",
    duration: "2 – 6 hours",
    keywords: ["CCTV camera", "security cameras", "surveillance system", "home security"],
  },
  {
    id: "home-maintenance",
    title: "Home Maintenance",
    shortDescription: "Comprehensive home care including repairs, fixes, and seasonal maintenance packages.",
    description: `Keep your home in perfect condition with our comprehensive home maintenance packages. We offer annual maintenance contracts (AMC) and one-time services covering general repairs, door and window fixes, tiling work, gypsum board repairs, and seasonal check-ups. Our multi-skilled handymen are equipped to handle everything from minor fixes to major renovations, serving apartments, villas, and townhouses across all Emirates with scheduled maintenance plans.`,
    icon: "Home",
    image: "https://kimi-web-img.moonshot.cn/img/www.hadafinteriors.com/d536d2d81093dc9c32b05f5f0499cb646c060565.jpg",
    features: ["Annual maintenance contracts", "Door & window repairs", "Tiling & gypsum work", "Seasonal check-ups", "Villa & apartment care"],
    priceRange: "AED 199 – 1,499",
    duration: "Varies by scope",
    keywords: ["home maintenance", "house repair", "annual maintenance contract", "property care"],
  },
  {
    id: "electrical-services",
    title: "Electrical Services",
    shortDescription: "Licensed electricians for repairs, installations, upgrades, and safety inspections.",
    description: `Our DEWA-approved electricians deliver safe, reliable electrical services for residential and commercial properties. We handle everything from simple socket repairs to complete electrical rewiring, panel upgrades, and safety inspections. Services include lighting installation, circuit breaker replacement, fault finding, LED upgrades, and smart home electrical integration. All work complies with UAE electrical standards and comes with a service warranty.`,
    icon: "Zap",
    image: "https://kimi-web-img.moonshot.cn/img/lecoinc.com/601af88d498d982770d68bf12dd6cc0db0a29ae3.jpg",
    features: ["DEWA-approved electricians", "Full rewiring", "Panel upgrades", "LED lighting", "Safety inspections"],
    priceRange: "AED 149 – 999",
    duration: "1 – 4 hours",
    keywords: ["electrician", "electrical repair", "wiring", "lighting installation"],
  },
  {
    id: "plumbing-services",
    title: "Plumbing Services",
    shortDescription: "24/7 emergency plumbing — leaks, clogs, installations, and pipe repairs.",
    description: `From emergency leak repairs to complete bathroom renovations, our licensed plumbers handle all plumbing needs across the UAE. We specialize in leak detection, pipe repair and replacement, water heater installation, drain cleaning, pressure pump installation, and bathroom fixture upgrades. Available 24/7 for emergencies with rapid response times — typically within 60 minutes in Dubai and Abu Dhabi.`,
    icon: "Droplets",
    image: "https://kimi-web-img.moonshot.cn/img/happyplumbing.com/a7275f3583058fbc24ee29a1061f4557c4396ed7.jpeg",
    features: ["24/7 emergency service", "Leak detection & repair", "Water heater install", "Drain cleaning", "Pipe replacement"],
    priceRange: "AED 149 – 799",
    duration: "1 – 3 hours",
    keywords: ["plumber", "plumbing repair", "leak fix", "water heater", "drain cleaning"],
  },
  {
    id: "handyman-services",
    title: "Handyman Services",
    shortDescription: "Your all-in-one fixer for small jobs, repairs, installations, and odd tasks.",
    description: `No job is too small for our professional handymen. From hanging curtains and assembling furniture to fixing doors, installing shelves, and mounting artwork — we handle all those tasks you never get around to doing. Our skilled generalists arrive with fully stocked toolkits and can tackle multiple jobs in a single visit, saving you time and hassle across all UAE Emirates.`,
    icon: "Wrench",
    image: "https://kimi-web-img.moonshot.cn/img/www.unitedffs.com/a841addef98be4b9966ae1cd66722a554931e112.jpg",
    features: ["Furniture assembly", "Curtain & blind hanging", "Shelf installation", "Door & lock fixes", "Art & mirror mounting"],
    priceRange: "AED 99 – 499",
    duration: "1 – 4 hours",
    keywords: ["handyman", "general repairs", "furniture assembly", "odd jobs"],
  },
  {
    id: "painting-services",
    title: "Painting Services",
    shortDescription: "Interior & exterior painting with premium finishes and color consultation.",
    description: `Transform your space with our professional painting services. We offer interior and exterior painting for villas, apartments, offices, and commercial spaces using premium Jotun, Dulux, and Sherwin-Williams paints. Our service includes surface preparation, crack filling, sanding, primer application, and flawless finish coats. We also provide color consultation to help you choose the perfect palette for your UAE home or business.`,
    icon: "Paintbrush",
    image: "https://kimi-web-img.moonshot.cn/img/media.istockphoto.com/156afc8215c0b1b49236635b7f138e2e2eb9b5b0.jpg",
    features: ["Interior & exterior", "Premium paint brands", "Color consultation", "Surface preparation", "Feature walls"],
    priceRange: "AED 499 – 4,999",
    duration: "1 – 5 days",
    keywords: ["painter", "house painting", "interior painting", "wall painting"],
  },
  {
    id: "ac-services",
    title: "AC Services",
    shortDescription: "AC repair, cleaning, gas refill, and installation for all major brands.",
    description: `Stay cool in the UAE heat with our comprehensive air conditioning services. We repair, service, and install all AC brands including Carrier, Daikin, LG, Samsung, and O General. Our services include deep chemical cleaning, gas refilling, compressor repair, duct cleaning, and full system installation. We offer annual AC maintenance contracts to keep your units running efficiently year-round with priority scheduling and discounted rates.`,
    icon: "Wind",
    image: "https://kimi-web-img.moonshot.cn/img/acrepairfixingdubai.com/0e27ed8dc6e83472697cab27630386ba275a7fb3.jpg",
    features: ["All major brands", "Chemical deep cleaning", "Gas refill & repair", "Duct cleaning", "Annual maintenance"],
    priceRange: "AED 149 – 1,499",
    duration: "1 – 4 hours",
    keywords: ["AC repair", "air conditioning service", "AC cleaning", "AC installation"],
  },
  {
    id: "furniture-assembly",
    title: "Furniture Assembly",
    shortDescription: "Expert assembly for IKEA, Home Centre, PAN Emirates, and all flat-pack furniture.",
    description: `Save hours of frustration with our professional furniture assembly service. We assemble all brands including IKEA, Home Centre, PAN Emirates, Marina Home, and custom furniture. From beds and wardrobes to office desks and outdoor furniture, our technicians follow manufacturer instructions precisely, ensure structural stability, and dispose of all packaging materials. Same-day assembly available for urgent needs across Dubai and Abu Dhabi.`,
    icon: "Sofa",
    image: "https://kimi-web-img.moonshot.cn/img/hellohandy.co.uk/aed190179106b1f49126041f0b18d08d7f064794.jpg",
    features: ["IKEA & all brands", "Wardrobes & beds", "Office furniture", "Outdoor sets", "Packaging disposal"],
    priceRange: "AED 99 – 599",
    duration: "1 – 3 hours",
    keywords: ["furniture assembly", "IKEA assembly", "flat pack", "wardrobe assembly"],
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];

export const reviews = [
  { name: "Ahmed Al Mansouri", rating: 5, text: "Mounted my 85\" Samsung perfectly in Downtown Dubai. The technician arrived on time, was extremely professional, and left zero mess. Highly recommend!", location: "Dubai", date: "2024-12-20", verified: true, avatar: "AM" },
  { name: "Sarah Johnson", rating: 5, text: "Best satellite installation service in Abu Dhabi. Crystal clear signal for all my OSN and beIN channels. Great value for money.", location: "Abu Dhabi", date: "2024-12-18", verified: true, avatar: "SJ" },
  { name: "Mohammed Al Zaabi", rating: 5, text: "Had 6 CCTV cameras installed at my villa in Sharjah. The team was knowledgeable, clean, and the app setup was seamless. Feel much safer now.", location: "Sharjah", date: "2024-12-15", verified: true, avatar: "MZ" },
  { name: "Fatima Hassan", rating: 4, text: "Quick plumbing fix for a major leak in Al Barsha. Emergency response was fast and the price was fair. Will use again.", location: "Dubai", date: "2024-12-12", verified: true, avatar: "FH" },
  { name: "Khalid Bin Saeed", rating: 5, text: "Annual home maintenance contract has been a game changer for my Ras Al Khaimah property. Regular check-ups prevent big problems.", location: "Ras Al Khaimah", date: "2024-12-10", verified: true, avatar: "KS" },
  { name: "Layla Al Falasi", rating: 5, text: "AC deep cleaning service was thorough and professional. My Daikin units are blowing ice-cold air again. Booking was super easy via WhatsApp.", location: "Dubai", date: "2024-12-08", verified: true, avatar: "LF" },
  { name: "Omar Al Shamsi", rating: 5, text: "Full villa painting in Abu Dhabi — excellent finish, on time, and within budget. The color consultant really helped us choose the right shades.", location: "Abu Dhabi", date: "2024-12-05", verified: true, avatar: "OS" },
  { name: "Aisha Rahman", rating: 5, text: "Handyman assembled 4 IKEA wardrobes and mounted my curtains in one visit. Efficient, skilled, and very polite. Five stars!", location: "Ajman", date: "2024-12-02", verified: true, avatar: "AR" },
];

export const whyChooseUs = [
  { icon: "Clock", title: "Same-Day Service", description: "Book before 2 PM and get service today across Dubai, Abu Dhabi, and Sharjah." },
  { icon: "Shield", title: "Licensed Technicians", description: "All our technicians are certified, background-checked, and insured for your peace of mind." },
  { icon: "BadgeCheck", title: "Service Warranty", description: "Every job comes with a 30-day workmanship warranty. We stand behind our quality." },
  { icon: "Banknote", title: "Transparent Pricing", description: "Upfront quotes with no hidden fees. Pay only after the job is completed to your satisfaction." },
  { icon: "Headphones", title: "24/7 Support", description: "Round-the-clock customer service and emergency technical support across all Emirates." },
  { icon: "MapPin", title: "UAE-Wide Coverage", description: "We serve all 7 Emirates with localized teams for fast response times everywhere." },
  { icon: "ThumbsUp", title: "4.9★ Rating", description: "Over 2,800 verified Google reviews with a 4.9-star average rating from happy customers." },
  { icon: "Truck", title: "Fast Response", description: "Average response time of 45 minutes for emergencies in Dubai and Abu Dhabi metro areas." },
];

export const faqs = [
  {
    question: "Do you offer same-day service across all Emirates?",
    answer: "Yes, we offer same-day service in Dubai, Abu Dhabi, and Sharjah for bookings made before 2 PM. For Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain, we typically offer next-day service. Emergency call-outs are available 24/7 across all Emirates with priority response.",
    category: "general",
  },
  {
    question: "Are your technicians licensed and insured?",
    answer: "Absolutely. All our technicians hold valid UAE trade licenses, are fully insured, and undergo comprehensive background checks. We are a registered company with the Dubai Department of Economic Development (DED) and comply with all UAE safety regulations.",
    category: "general",
  },
  {
    question: "What is your service warranty policy?",
    answer: "Every service comes with a 30-day workmanship warranty. If any issue arises related to our work within 30 days, we will return and fix it at no additional cost. Product warranties vary by manufacturer and are handled according to their terms.",
    category: "general",
  },
  {
    question: "How much does TV wall mount installation cost in Dubai?",
    answer: "TV wall mount installation in Dubai starts from AED 149 for a standard fixed bracket on a drywall surface. Tilting brackets start at AED 199, and full-motion swivel brackets start at AED 299. Concrete or brick wall drilling may incur a small additional charge. We provide upfront quotes before starting any work.",
    category: "tv-wall-mount-installation",
  },
  {
    question: "Can you mount a TV on any type of wall?",
    answer: "Yes, our technicians are experienced in mounting TVs on drywall, concrete, brick, stone, and wooden stud walls. We use appropriate anchors and brackets for each surface type to ensure a secure, safe installation that can support the TV\'s weight.",
    category: "tv-wall-mount-installation",
  },
  {
    question: "Do you provide the wall mount bracket, or should I buy one?",
    answer: "You can provide your own bracket, or we can supply high-quality universal brackets at competitive prices. We stock fixed, tilting, and full-motion brackets suitable for all TV sizes from 32\" to 100\". All supplied brackets come with a 1-year warranty.",
    category: "tv-wall-mount-installation",
  },
  {
    question: "Which satellite channels can you set up?",
    answer: "We install and configure dishes for OSN, beIN Sports, Yahsat, Nilesat, Hotbird, and all major free-to-air satellites. We can also set up multi-satellite systems and motorised dishes for maximum channel availability.",
    category: "satellite-dish-installation",
  },
  {
    question: "How many CCTV cameras do I need for my villa?",
    answer: "For a typical 3-4 bedroom villa in the UAE, we recommend 4-8 cameras covering main entrances, driveway, garden perimeter, and back areas. We offer free on-site assessments to design a custom camera layout that maximizes coverage while respecting privacy.",
    category: "cctv-installation",
  },
  {
    question: "Can I view my CCTV cameras on my phone?",
    answer: "Yes, all our CCTV installations include mobile app setup for both iOS and Android. You can view live footage, receive motion alerts, and playback recorded video from anywhere in the world with an internet connection.",
    category: "cctv-installation",
  },
  {
    question: "Do you offer annual maintenance contracts?",
    answer: "Yes, we offer comprehensive Annual Maintenance Contracts (AMC) for homes, villas, and commercial properties. AMC packages include scheduled visits, priority booking, discounted rates, and coverage for AC, electrical, plumbing, and general maintenance.",
    category: "home-maintenance",
  },
  {
    question: "Is your electrical work DEWA-approved?",
    answer: "Yes, all our electrical technicians are DEWA-approved and follow UAE electrical safety standards. We provide DEWA-compliant certificates for major electrical works including panel upgrades and villa rewiring.",
    category: "electrical-services",
  },
  {
    question: "Do you handle emergency plumbing at night?",
    answer: "Yes, we offer 24/7 emergency plumbing services across all Emirates. For severe leaks, burst pipes, or sewage backups, our emergency team aims to respond within 60 minutes in Dubai and Abu Dhabi, and 90 minutes in other Emirates.",
    category: "plumbing-services",
  },
  {
    question: "What brands of AC do you service?",
    answer: "We service and repair all major AC brands including Carrier, Daikin, LG, Samsung, O General, Mitsubishi, Panasonic, Gree, and Midea. Our technicians carry common spare parts for faster repairs.",
    category: "ac-services",
  },
  {
    question: "How often should I service my AC in the UAE?",
    answer: "In the UAE climate, we recommend a full AC service every 3-4 months for optimal performance and energy efficiency. Our annual maintenance contracts include 4 scheduled visits per year with filter cleaning, coil cleaning, gas checking, and full system inspection.",
    category: "ac-services",
  },
  {
    question: "Do you assemble furniture from all stores?",
    answer: "Yes, we assemble furniture from IKEA, Home Centre, PAN Emirates, Marina Home, Pottery Barn, West Elm, and all other retailers. We also assemble custom and antique furniture with the same care and precision.",
    category: "furniture-assembly",
  },
];

export const galleryImages = [
  { src: "https://kimi-web-img.moonshot.cn/img/blog.sanus.com/49c36ed625fdde740cc521dbe63b5a12ec0ed1f0.png", alt: "TV wall mount installation Dubai Marina", category: "tv-mounting" },
  { src: "https://kimi-web-img.moonshot.cn/img/images.stockcake.com/d5d10198c526c6c552ec272ed101373c4dd41473.jpg", alt: "Satellite dish installation Abu Dhabi", category: "satellite" },
  { src: "https://kimi-web-img.moonshot.cn/img/111hitechsecurity.com/a5ab328d83728d69762452ec5626093bc5403ecb.jpg", alt: "CCTV camera installation Sharjah villa", category: "cctv" },
  { src: "https://kimi-web-img.moonshot.cn/img/www.hadafinteriors.com/d536d2d81093dc9c32b05f5f0499cb646c060565.jpg", alt: "Home maintenance service Dubai", category: "maintenance" },
  { src: "https://kimi-web-img.moonshot.cn/img/lecoinc.com/601af88d498d982770d68bf12dd6cc0db0a29ae3.jpg", alt: "Electrical panel upgrade Dubai", category: "electrical" },
  { src: "https://kimi-web-img.moonshot.cn/img/happyplumbing.com/a7275f3583058fbc24ee29a1061f4557c4396ed7.jpeg", alt: "Plumbing repair service Abu Dhabi", category: "plumbing" },
  { src: "https://kimi-web-img.moonshot.cn/img/media.istockphoto.com/156afc8215c0b1b49236635b7f138e2e2eb9b5b0.jpg", alt: "Villa painting service Ras Al Khaimah", category: "painting" },
  { src: "https://kimi-web-img.moonshot.cn/img/acrepairfixingdubai.com/0e27ed8dc6e83472697cab27630386ba275a7fb3.jpg", alt: "AC cleaning service Dubai", category: "ac" },
  { src: "https://kimi-web-img.moonshot.cn/img/hellohandy.co.uk/aed190179106b1f49126041f0b18d08d7f064794.jpg", alt: "IKEA furniture assembly Dubai", category: "furniture" },
  { src: "https://kimi-web-img.moonshot.cn/img/www.unitedffs.com/a841addef98be4b9966ae1cd66722a554931e112.jpg", alt: "Handyman services Sharjah", category: "handyman" },
  { src: "https://kimi-web-img.moonshot.cn/img/www.dubaismarthome.ae/1dd066b2115c01555b6c5602cddca4e59084eaf0", alt: "Office CCTV installation Dubai", category: "cctv" },
  { src: "https://kimi-web-img.moonshot.cn/img/blog.sanus.com/88e31a3f939f18135835055e83ac30fc552573b2.jpg", alt: "Living room TV mounting Jumeirah", category: "tv-mounting" },
];

export const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "50K+", label: "Jobs Completed" },
  { value: "7", label: "Emirates Covered" },
  { value: "4.9", label: "Google Rating" },
];

// Schema.org structured data
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: companyInfo.name,
  url: companyInfo.url,
  logo: companyInfo.logo,
  sameAs: [
    "https://www.facebook.com/almuheetalsafi",
    "https://www.instagram.com/almuheetalsafi",
    "https://www.linkedin.com/company/almuheetalsafi",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: companyInfo.phone,
    contactType: "customer service",
    areaServed: "AE",
    availableLanguage: ["English", "Arabic"],
  },
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: companyInfo.name,
  image: companyInfo.logo,
  url: companyInfo.url,
  telephone: companyInfo.phone,
  email: companyInfo.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "25.2048",
    longitude: "55.2708",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: companyInfo.rating,
    reviewCount: companyInfo.reviewCount,
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: companyInfo.name,
  url: companyInfo.url,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${companyInfo.url}/search?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export function generateServiceSchema(service: (typeof services)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    provider: {
      "@type": "LocalBusiness",
      name: companyInfo.name,
      telephone: companyInfo.phone,
    },
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "AED",
      price: service.priceRange.replace(/[^0-9]/g, "").slice(0, 3),
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${companyInfo.url}${item.url}`,
    })),
  };
}

export function generateFAQSchema(faqList: typeof faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqList.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
