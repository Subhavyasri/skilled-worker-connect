// Mock database for Skilled Worker Connect

export const CATEGORIES = [
  { id: 'plumber', name: 'Plumber', icon: 'Droplet', teluguTerms: ['ప్లంబర్', 'నల్లా', 'పైపులు', 'వాటర్ లీకేజ్', 'లీక్', 'ట్యాప్'] },
  { id: 'electrician', name: 'Electrician', icon: 'Zap', teluguTerms: ['ఎలక్ట్రీషియన్', 'కరెంట్', 'ఫ్యాన్', 'బోర్డు', 'లైట్', 'షాక్'] },
  { id: 'mechanic', name: 'Mechanic', icon: 'Wrench', teluguTerms: ['మెకానిక్', 'బండి', 'కారు', 'బైక్', 'రిపేర్', 'ఇంజిన్'] },
  { id: 'carpenter', name: 'Carpenter', icon: 'Hammer', teluguTerms: ['కార్పెంటర్', 'చెక్క', 'మంచం', 'తలుపు', 'కుర్చీ', 'మేజా'] },
  { id: 'furniture_repair', name: 'Furniture Repair', icon: 'Layers', teluguTerms: ['ఫర్నిచర్', 'సోఫా', 'కప్బోర్డు', 'అలమరా'] },
  { id: 'painter', name: 'Painter', icon: 'Paintbrush', teluguTerms: ['పెయింటర్', 'రంగులు', 'గోడలు', 'సున్నం', 'ఇల్లు రంగు'] },
  { id: 'cleaner', name: 'Cleaner', icon: 'Sparkles', teluguTerms: ['క్లీనర్', 'శుభ్రం', 'ఇల్లు క్లీనింగ్', 'కడగడం', 'జాడింపు'] },
  { id: 'construction', name: 'Construction Worker', icon: 'HardHat', teluguTerms: ['మేస్త్రీ', 'ఇటుకలు', 'సిమెంట్', 'కట్టడం', 'పనివాడు', 'కూలి'] },
  { id: 'hotel_worker', name: 'Hotel Worker', icon: 'Coffee', teluguTerms: ['హోటల్', 'సర్వర్', 'వంటమనిషి', 'మాస్టర్', 'ప్లేట్లు'] },
  { id: 'hostel_worker', name: 'Hostel Worker', icon: 'Home', teluguTerms: ['హాస్టల్', 'వార్డెన్', 'రూమ్', 'మెస్'] },
  { id: 'household_service', name: 'Household Service', icon: 'UserCheck', teluguTerms: ['పనిమనిషి', 'గిన్నెలు', 'బట్టలు', 'వంట', 'సహాయకుడు'] }
];

export const LOCATIONS = [
  'Madhapur',
  'Gachibowli',
  'Kukatpally',
  'Jubilee Hills',
  'Banjara Hills',
  'Ameerpet',
  'Dilshuknagar',
  'Secunderabad',
  'Begumpet',
  'Miyapur'
];

export const MOCK_USERS = [
  {
    id: 'user-1',
    email: 'user@example.com',
    name: 'Anil Kumar',
    role: 'user',
    phone: '9876543210',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'worker-1',
    email: 'ramesh@example.com',
    name: 'Ramesh Kumar',
    role: 'worker',
    phone: '9123456780',
    avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'admin-1',
    email: 'admin@example.com',
    name: 'Admin Director',
    role: 'admin',
    phone: '9999999999',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_WORKERS = [
  {
    id: 'worker-1',
    name: 'Ramesh Kumar',
    phone: '9123456780',
    category: 'plumber',
    experience: 8,
    location: 'Madhapur',
    availabilityStatus: 'available',
    profilePhoto: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=400&auto=format&fit=crop&q=80',
    serviceCostRange: { min: 250, max: 600, unit: 'hr' },
    rating: 4.8,
    reviewCount: 12,
    verified: true,
    about: 'Expert plumber specialized in pipeline repairs, leak detection, bathroom fittings installation, and water motor troubleshooting. Available for emergency callouts in Madhapur and surroundings.',
    gallery: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&auto=format&fit=crop&q=80'
    ],
    reviews: [
      { id: 'rev-1', user: 'Srinivas Rao', rating: 5, date: '2026-06-15', text: 'Ramesh resolved a complicated water leakage issue in our kitchen within an hour. Extremely professional!' },
      { id: 'rev-2', user: 'Deepika M', rating: 4.5, date: '2026-06-10', text: 'Prompt arrival. Good behavior and quality materials used. Charges are reasonable.' }
    ]
  },
  {
    id: 'worker-2',
    name: 'Srinivas Murthy',
    phone: '9845210367',
    category: 'electrician',
    experience: 12,
    location: 'Kukatpally',
    availabilityStatus: 'available',
    profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    serviceCostRange: { min: 200, max: 500, unit: 'hr' },
    rating: 4.9,
    reviewCount: 24,
    verified: true,
    about: 'Certified industrial and domestic electrician. Specializing in home wiring, inverter installations, smart switch setup, short circuit troubleshooting, and high voltage stabilizer maintenance.',
    gallery: [
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1558224494-ef3c3b708681?w=400&auto=format&fit=crop&q=80'
    ],
    reviews: [
      { id: 'rev-3', user: 'Harish Reddy', rating: 5, date: '2026-06-20', text: 'Highly experienced. Fixed our main board fuse switch issue quickly and tested all connection points. Super clean work.' },
      { id: 'rev-4', user: 'Kalyani G', rating: 4.8, date: '2026-06-18', text: 'Got our bedroom ceiling fan and LED panels installed. Highly satisfied.' }
    ]
  },
  {
    id: 'worker-3',
    name: 'Satish Yadav',
    phone: '9211054783',
    category: 'mechanic',
    experience: 6,
    location: 'Gachibowli',
    availabilityStatus: 'busy',
    profilePhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    serviceCostRange: { min: 300, max: 1000, unit: 'service' },
    rating: 4.6,
    reviewCount: 18,
    verified: true,
    about: 'Experienced automobile technician. Expert in both 2-wheeler and 4-wheeler roadside breakdowns, engine oil changing, brake servicing, clutch tuning, and electrical fault detection.',
    gallery: [
      'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=400&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&auto=format&fit=crop&q=80'
    ],
    reviews: [
      { id: 'rev-5', user: 'Tarun V', rating: 4.5, date: '2026-06-14', text: 'My car was stranded near ORR Gachibowli due to battery drainage. Satish came in 20 minutes with jump cables and fixed it.' }
    ]
  },
  {
    id: 'worker-4',
    name: 'Suresh Carpenter',
    phone: '9784512036',
    category: 'carpenter',
    experience: 15,
    location: 'Jubilee Hills',
    availabilityStatus: 'available',
    profilePhoto: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
    serviceCostRange: { min: 350, max: 800, unit: 'hr' },
    rating: 4.7,
    reviewCount: 9,
    verified: true,
    about: 'Master carpenter specializing in custom wooden modular kitchens, door frame installations, slide wardrobes, wooden panel repair, and antique polishing. 15+ years of craft excellence.',
    gallery: [
      'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=400&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&auto=format&fit=crop&q=80'
    ],
    reviews: [
      { id: 'rev-6', user: 'Radha Krishna', rating: 5, date: '2026-06-08', text: 'Suresh made a beautiful teakwood door for our main entrance. The carvings and finish are spectacular. Worth every rupee.' }
    ]
  },
  {
    id: 'worker-5',
    name: 'Swapna G',
    phone: '9542036817',
    category: 'cleaner',
    experience: 5,
    location: 'Ameerpet',
    availabilityStatus: 'available',
    profilePhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    serviceCostRange: { min: 400, max: 1200, unit: 'service' },
    rating: 4.8,
    reviewCount: 32,
    verified: true,
    about: 'Professional house cleaner. We specialize in deep kitchen cleaning, bathroom sanitization, sofa dry cleaning, and general dusting. Safe eco-friendly cleaning liquids used.',
    gallery: [
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400&auto=format&fit=crop&q=80'
    ],
    reviews: [
      { id: 'rev-7', user: 'Madhavi Latha', rating: 5, date: '2026-06-19', text: 'Swapna and team did an outstanding job cleaning our double bedroom flat. It literally shines! Very polite team.' }
    ]
  },
  {
    id: 'worker-6',
    name: 'Venkatesh Naik',
    phone: '8974512036',
    category: 'construction',
    experience: 9,
    location: 'Secunderabad',
    availabilityStatus: 'available',
    profilePhoto: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80',
    serviceCostRange: { min: 500, max: 1000, unit: 'service' },
    rating: 4.5,
    reviewCount: 7,
    verified: false, // Under verification
    about: 'Skilled mason and concrete worker. Expert in wall plastering, bricklaying, tile installation, compound wall construction, leakage cementing, and minor civil repair works.',
    gallery: [
      'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=400&auto=format&fit=crop&q=80'
    ],
    reviews: [
      { id: 'rev-8', user: 'Raju G', rating: 4, date: '2026-06-12', text: 'Constructed the boundary wall for our layout. Job was completed in the agreed time frame.' }
    ]
  },
  {
    id: 'worker-7',
    name: 'Laxman Rao',
    phone: '9440362178',
    category: 'painter',
    experience: 7,
    location: 'Banjara Hills',
    availabilityStatus: 'available',
    profilePhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80',
    serviceCostRange: { min: 400, max: 900, unit: 'service' },
    rating: 4.7,
    reviewCount: 15,
    verified: true,
    about: 'Professional interior and exterior house painter. Specialized in texture designs, royal play stencil designs, wall putty coating, waterproofing base coats, and wooden polish coatings.',
    gallery: [
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&auto=format&fit=crop&q=80'
    ],
    reviews: [
      { id: 'rev-9', user: 'Vikram S', rating: 5, date: '2026-06-21', text: 'Laxman did stencil painting in my daughter\'s room. It looks incredible. Very clean job, no paint drops on the floor!' }
    ]
  },
  {
    id: 'worker-8',
    name: 'Prasad Reddy',
    phone: '7789451203',
    category: 'furniture_repair',
    experience: 10,
    location: 'Begumpet',
    availabilityStatus: 'available',
    profilePhoto: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80',
    serviceCostRange: { min: 250, max: 600, unit: 'hr' },
    rating: 4.4,
    reviewCount: 6,
    verified: true,
    about: 'Specialist in sofa cushioning, dining table wood polishing, office chairs hydraulic repairs, wheel replacements, and drawer rail slider installations. Swift repair services right at your doorstep.',
    gallery: [],
    reviews: [
      { id: 'rev-10', user: 'Vamsi Krishna', rating: 4, date: '2026-06-11', text: 'Fixed the hydraulic system of three office chairs in our study room. Fast and effective service.' }
    ]
  }
];

export const MOCK_BOOKINGS = [
  {
    id: 'book-1',
    workerId: 'worker-1',
    workerName: 'Ramesh Kumar',
    workerCategory: 'plumber',
    userId: 'user-1',
    userName: 'Anil Kumar',
    userPhone: '9876543210',
    date: '2026-06-21',
    timeSlot: '10:00 AM - 12:00 PM',
    status: 'completed',
    address: 'Flat 402, Sai Kiran Residency, Madhapur, Hyderabad',
    details: 'Urgent: Kitchen sink pipeline pipe is cracked and water is leaking constantly. Need replacement of PVC pipe.',
    costEstimated: 350,
    reviewed: true
  },
  {
    id: 'book-2',
    workerId: 'worker-2',
    workerName: 'Srinivas Murthy',
    workerCategory: 'electrician',
    userId: 'user-1',
    userName: 'Anil Kumar',
    userPhone: '9876543210',
    date: '2026-06-23',
    timeSlot: '02:00 PM - 04:00 PM',
    status: 'approved',
    address: 'Flat 402, Sai Kiran Residency, Madhapur, Hyderabad',
    details: 'Ceiling fan in guest room is making a humming sound and speed has reduced. Inverter wiring switch also needs checking.',
    costEstimated: 300,
    reviewed: false
  },
  {
    id: 'book-3',
    workerId: 'worker-5',
    workerName: 'Swapna G',
    workerCategory: 'cleaner',
    userId: 'user-1',
    userName: 'Anil Kumar',
    userPhone: '9876543210',
    date: '2026-06-25',
    timeSlot: '09:00 AM - 01:00 PM',
    status: 'requested',
    address: 'Flat 402, Sai Kiran Residency, Madhapur, Hyderabad',
    details: 'Full bathroom deep cleaning and kitchen wall grease cleaning.',
    costEstimated: 850,
    reviewed: false
  }
];
