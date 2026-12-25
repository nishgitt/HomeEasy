export const INITIAL_PROVIDERS = [
  {
    id: 1,
    name: "Rajesh Kumar",
    phone: "+91 94401 22334",
    category: "Electrician",
    tradeTitle: "Licensed Senior Electrician",
    skills: "Wiring, MCB Tripping, Inverter Setup, LED Installations",
    experienceYears: 8,
    startingPrice: 199,
    rating: 4.9,
    reviewCount: 142,
    locality: "MVP Colony",
    city: "Visakhapatnam",
    avatarUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=80",
    bio: "Government-certified wireman with 8+ years experience. Specializes in electrical fault repairs.",
    servicesOffered: [
      { id: "s1", name: "Switchboard / Socket Repair", price: 199, time: "30 mins" },
      { id: "s2", name: "Ceiling Fan Installation", price: 249, time: "40 mins" },
      { id: "s3", name: "MCB Tripping Fix", price: 399, time: "45 mins" },
      { id: "s4", name: "Inverter Wiring Setup", price: 599, time: "60 mins" }
    ]
  },
  {
    id: 2,
    name: "Siva Prasad",
    phone: "+91 94402 33445",
    category: "Plumber",
    tradeTitle: "Master Plumbing Specialist",
    skills: "Leak Arrest, Pipeline Installation, Drainage Unclogging",
    experienceYears: 7,
    startingPrice: 179,
    rating: 4.85,
    reviewCount: 168,
    locality: "Benz Circle",
    city: "Vijayawada",
    avatarUrl: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=500&auto=format&fit=crop&q=80",
    bio: "Professional plumbing technician equipped with pressure testing tools and genuine brass spares.",
    servicesOffered: [
      { id: "s5", name: "Tap / Shower Leakage Repair", price: 179, time: "30 mins" },
      { id: "s6", name: "Flush Tank Overhaul", price: 299, time: "45 mins" },
      { id: "s7", name: "Drain Blockage Unclogging", price: 349, time: "45 mins" },
      { id: "s8", name: "Water Heater Installation", price: 499, time: "60 mins" }
    ]
  },
  {
    id: 3,
    name: "Murali Krishna",
    phone: "+91 94403 44556",
    category: "Carpenter",
    tradeTitle: "Custom Woodwork & Furniture Specialist",
    skills: "Door Locks, Modular Hinges, Custom Shelving, Wardrobe Repair",
    experienceYears: 9,
    startingPrice: 249,
    rating: 4.92,
    reviewCount: 119,
    locality: "Brodipet",
    city: "Guntur",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80",
    bio: "Craftsman specializing in bespoke furniture, door locks, and modular fittings.",
    servicesOffered: [
      { id: "s9", name: "Door Lock Replacement", price: 299, time: "30 mins" },
      { id: "s10", name: "Kitchen Hinge Alignment", price: 349, time: "45 mins" },
      { id: "s11", name: "Custom Shelf Mount", price: 249, time: "30 mins" }
    ]
  },
  {
    id: 4,
    name: "Venkat Rao",
    phone: "+91 94404 55667",
    category: "AC & Appliance Repair",
    tradeTitle: "Certified HVAC & Appliance Tech",
    skills: "AC Foam Jet Service, Gas Refill, PCB Diagnosis",
    experienceYears: 8,
    startingPrice: 399,
    rating: 4.88,
    reviewCount: 204,
    locality: "Madhurawada",
    city: "Visakhapatnam",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80",
    bio: "Certified technician for Daikin, LG, Voltas, and inverter cooling units.",
    servicesOffered: [
      { id: "s12", name: "AC Deep Foam Jet Cleaning", price: 449, time: "45 mins" },
      { id: "s13", name: "AC Gas Leak Diagnosis", price: 1199, time: "60 mins" },
      { id: "s14", name: "Washing Machine Repair", price: 399, time: "45 mins" }
    ]
  },
  {
    id: 5,
    name: "Lakshmi Devi",
    phone: "+91 94405 66778",
    category: "Home Cleaning",
    tradeTitle: "Sanitization & Deep Cleaning Supervisor",
    skills: "Kitchen Degreasing, Bathroom Acid Scrub, Sofa Cleaning",
    experienceYears: 6,
    startingPrice: 499,
    rating: 4.96,
    reviewCount: 230,
    locality: "Governorpet",
    city: "Vijayawada",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80",
    bio: "Supervisor for residential cleaning using certified eco-friendly solutions.",
    servicesOffered: [
      { id: "s15", name: "Intensive Bathroom Descaling", price: 499, time: "60 mins" },
      { id: "s16", name: "Kitchen Degreasing Wash", price: 599, time: "90 mins" },
      { id: "s17", name: "Fabric Sofa Shampooing", price: 699, time: "75 mins" },
      { id: "s18", name: "Full Home Deep Sanitization", price: 1499, time: "180 mins" }
    ]
  },
  {
    id: 6,
    name: "Ravi Teja",
    phone: "+91 94406 77889",
    category: "Painter",
    tradeTitle: "Wall Care & Paint Specialist",
    skills: "Waterproofing, Dampness Treatment, Texture Design",
    experienceYears: 6,
    startingPrice: 399,
    rating: 4.78,
    reviewCount: 94,
    locality: "Alipiri",
    city: "Tirupati",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80",
    bio: "Wall care specialist specializing in damp proofing and clean wall finishes.",
    servicesOffered: [
      { id: "s19", name: "Wall Crack Moisture Patch", price: 499, time: "60 mins" },
      { id: "s20", name: "Single Room Accent Painting", price: 1299, time: "120 mins" }
    ]
  }
];

export const INITIAL_BOOKINGS = [
  {
    id: "HE-88412",
    customerName: "Nishanth",
    customerPhone: "+91 94401 22334",
    customerAddress: "Flat 402, Sai Balaji Enclave, MVP Colony, Visakhapatnam, AP",
    providerName: "Rajesh Kumar",
    serviceTitle: "Switchboard & Wiring Check",
    scheduledDate: "Tomorrow, 10:00 AM",
    timeSlot: "10:00 AM - 12:00 PM",
    status: "CONFIRMED",
    totalAmount: 248
  }
];

function getStoredData(key, defaultValue) {
  try {
    const data = localStorage.getItem(`home_easy_${key}`);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
}

function setStoredData(key, value) {
  try {
    localStorage.setItem(`home_easy_${key}`, JSON.stringify(value));
  } catch (e) {}
}

export const api = {
  getProviders(category = "all", locality = "all") {
    let list = getStoredData("providers", INITIAL_PROVIDERS);
    if (category && category !== "all") {
      list = list.filter(p => p.category.toLowerCase().includes(category.toLowerCase()));
    }
    if (locality && locality !== "all") {
      list = list.filter(p => p.locality.toLowerCase().includes(locality.toLowerCase()) || p.city.toLowerCase().includes(locality.toLowerCase()));
    }
    return Promise.resolve(list);
  },

  getBookings() {
    return Promise.resolve(getStoredData("bookings", INITIAL_BOOKINGS));
  },

  addBooking(newBooking) {
    const current = getStoredData("bookings", INITIAL_BOOKINGS);
    const updated = [newBooking, ...current];
    setStoredData("bookings", updated);
    return Promise.resolve(updated);
  }
};
