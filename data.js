// DealPulse Catalog, Categories, Cities, and Fallback Artwork

window.DEALPULSE_DATA = {
  cities: [
    'Chicago, IL',
    'New York, NY',
    'Los Angeles, CA',
    'Austin, TX',
    'Seattle, WA',
    'Miami, FL',
    'San Francisco, CA',
    'Dallas, TX'
  ],

  promoCodes: {
    PULSE20: { type: 'percent', value: 20, minSubtotal: 0, label: '20% off local deals' },
    SAVE10: { type: 'flat', value: 10, minSubtotal: 50, label: '$10 off orders $50+' }
  },

  categories: [
    {
      id: 'All',
      label: 'All Deals',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'
    },
    {
      id: 'Things to Do',
      label: 'Things to Do',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>'
    },
    {
      id: 'Beauty & Spas',
      label: 'Beauty & Spas',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c4.5-3.2 7-7 7-11a7 7 0 0 0-14 0c0 4 2.5 7.8 7 11Z"/><path d="M12 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>'
    },
    {
      id: 'Food & Drink',
      label: 'Food & Drink',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>'
    },
    {
      id: 'Health & Fitness',
      label: 'Health & Fitness',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/></svg>'
    },
    {
      id: 'Auto & Home',
      label: 'Auto & Home',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>'
    },
    {
      id: 'Getaways',
      label: 'Getaways',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>'
    },
    {
      id: 'Goods',
      label: 'Goods',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'
    },
    {
      id: 'Gifts',
      label: 'Gifts',
      icon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>'
    }
  ],

  deals: [
    {
      id: 'dp-101',
      title: '60-Minute Swedish or Deep-Tissue Massage with Aromatherapy & Hot Towels',
      merchant: 'Serenity Oak Spa',
      neighborhood: 'River North',
      distanceMiles: 1.2,
      category: 'Beauty & Spas',
      collection: 'self-care',
      badge: 'Flash Deal',
      badgeType: 'flash',
      isFlash: true,
      isTrending: true,
      rating: 4.9,
      reviewCount: 1840,
      boughtCount: 6400,
      boughtLabel: '6,400+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Licensed massage therapists tailored to muscle tension areas',
        'Includes eucalyptus steam towels and essential oil upgrade',
        'Access to quiet tea lounge before and after treatment'
      ],
      finePrint: 'Valid Mon–Sun by appointment. 24-hour cancellation notice required. New and returning clients welcome.',
      options: [
        { label: '60-Min Massage for One', sublabel: 'Swedish or Deep-Tissue + Aromatherapy', originalPrice: 130, salePrice: 54 },
        { label: '60-Min Couples Massage', sublabel: 'Private suite + herbal tea service', originalPrice: 260, salePrice: 109 },
        { label: '90-Min Deluxe Spa Ritual', sublabel: 'Massage + Hydrating Mini Facial', originalPrice: 195, salePrice: 82 }
      ]
    },
    {
      id: 'dp-102',
      title: 'Wood-Fired Neapolitan Pizza, Craft Cocktails & Tiramisu Tasting for Two',
      merchant: 'Osteria Vela',
      neighborhood: 'West Loop',
      distanceMiles: 1.8,
      category: 'Food & Drink',
      collection: 'date-night',
      badge: 'Bestseller',
      badgeType: 'green',
      isFlash: true,
      isTrending: true,
      rating: 4.8,
      reviewCount: 920,
      boughtCount: 4100,
      boughtLabel: '4,100+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Two artisan sourdough wood-fired pizzas of choice',
        'Shared burrata antipasti + two house spritzes or wine',
        'Homemade espresso mascarpone tiramisu to share'
      ],
      finePrint: 'Valid for dine-in Sun–Thu; $8 weekend surcharge Fri–Sat. Limit 2 per table.',
      options: [
        { label: 'Dinner & Drinks for Two', sublabel: '2 pizzas + starter + 2 drinks + dessert', originalPrice: 92, salePrice: 46 },
        { label: 'Group Feast for Four', sublabel: '4 pizzas + 2 starters + 4 drinks', originalPrice: 178, salePrice: 86 }
      ]
    },
    {
      id: 'dp-103',
      title: 'Private 60-Minute Immersive Escape Room Adventure for Up to 6 Players',
      merchant: 'CipherVault Escape Co.',
      neighborhood: 'Downtown',
      distanceMiles: 0.9,
      category: 'Things to Do',
      collection: 'family-fun',
      badge: 'Flash Deal',
      badgeType: 'flash',
      isFlash: true,
      isTrending: true,
      rating: 4.9,
      reviewCount: 1510,
      boughtCount: 5200,
      boughtLabel: '5,200+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Guaranteed private game—never paired with strangers',
        'Choose from 4 theatrical rooms: Midnight Express, Vault 19, Cyber Lab, Pharaoh Tomb',
        'Live game master hints and complimentary group photo'
      ],
      finePrint: 'Reservation required online using voucher code. Valid all week including evenings.',
      options: [
        { label: 'Private Game for 2 Players', sublabel: 'Any themed room', originalPrice: 76, salePrice: 39 },
        { label: 'Private Game for 4 Players', sublabel: 'Any themed room', originalPrice: 144, salePrice: 69 },
        { label: 'Private Game for 6 Players', sublabel: 'Best group value', originalPrice: 210, salePrice: 96 }
      ]
    },
    {
      id: 'dp-104',
      title: 'Full Synthetic Oil Change, Tire Rotation & 28-Point Safety Inspection',
      merchant: 'Apex Precision Auto',
      neighborhood: 'Midtown',
      distanceMiles: 2.6,
      category: 'Auto & Home',
      collection: '',
      badge: 'Flash Deal',
      badgeType: 'flash',
      isFlash: true,
      isTrending: false,
      rating: 4.7,
      reviewCount: 680,
      boughtCount: 2900,
      boughtLabel: '2,900+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Up to 5 quarts of full-synthetic motor oil + OEM filter',
        '4-tire rotation, brake pad check & fluid top-off',
        'Complimentary Wi-Fi lounge and same-day service'
      ],
      finePrint: 'Valid for most passenger sedans and SUVs. Disposal fee $4 payable at shop.',
      options: [
        { label: 'Conventional Oil + Inspection', sublabel: 'Up to 5 quarts + tire rotation', originalPrice: 65, salePrice: 29 },
        { label: 'Full Synthetic + Inspection', sublabel: 'Up to 5 quarts + rotation + fluids', originalPrice: 98, salePrice: 44 }
      ]
    },
    {
      id: 'dp-105',
      title: 'Skyline Sunset Cruise with Live Jazz & Open-Air Upper Deck Seating',
      merchant: 'HarborLine Cruises',
      neighborhood: 'Navy Pier',
      distanceMiles: 2.1,
      category: 'Things to Do',
      collection: 'date-night',
      badge: 'Trending',
      badgeType: 'plum',
      isFlash: false,
      isTrending: true,
      rating: 4.8,
      reviewCount: 2150,
      boughtCount: 9300,
      boughtLabel: '9,300+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
      highlights: [
        '90-minute twilight cruise past iconic skyline landmarks',
        'Live acoustic jazz trio on the panoramic promenade deck',
        'Full-service cash bar and small bites available onboard'
      ],
      finePrint: 'Board 30 minutes prior to departure. Rain or shine enclosed cabin available.',
      options: [
        { label: 'Cruise Admission for One', sublabel: '90-min twilight sailing', originalPrice: 48, salePrice: 24 },
        { label: 'Cruise for Two + Welcome Drinks', sublabel: 'Includes 2 house cocktails or prosecco', originalPrice: 120, salePrice: 59 }
      ]
    },
    {
      id: 'dp-106',
      title: 'HydraGlow Facial with LED Light Therapy & Ultrasonic Extractions',
      merchant: 'Lumina Skin Studio',
      neighborhood: 'Gold Coast',
      distanceMiles: 1.5,
      category: 'Beauty & Spas',
      collection: 'self-care',
      badge: 'Top Rated',
      badgeType: 'green',
      isFlash: false,
      isTrending: true,
      rating: 4.9,
      reviewCount: 740,
      boughtCount: 2100,
      boughtLabel: '2,100+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Medical-grade vortex exfoliation and hyaluronic infusion',
        '20-minute red/blue LED phototherapy session',
        'Zero downtime—skin looks visibly brighter immediately'
      ],
      finePrint: 'Limit 1 per person, may buy 1 additional as gift. Consultation included.',
      options: [
        { label: 'Single HydraGlow Facial (50 min)', sublabel: 'Includes LED therapy', originalPrice: 165, salePrice: 69 },
        { label: 'Two-Session Glow Package', sublabel: 'Valid over 6 months', originalPrice: 330, salePrice: 129 }
      ]
    },
    {
      id: 'dp-107',
      title: '2-Night Boutique Lakefront Resort Stay with Breakfast & $50 Spa Credit',
      merchant: 'The Birchwood Inn & Spa',
      neighborhood: 'Lake Geneva',
      distanceMiles: 48.0,
      category: 'Getaways',
      collection: 'escapes',
      badge: 'Getaway Deal',
      badgeType: 'plum',
      isFlash: false,
      isTrending: true,
      rating: 4.8,
      reviewCount: 530,
      boughtCount: 1450,
      boughtLabel: '1,450+ bought',
      promoEligible: false,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
      highlights: [
        '2 nights in a King Lake-View Suite with fireplace',
        'Daily gourmet breakfast for two + $50 spa credit',
        'Complimentary kayak rentals and heated indoor pool access'
      ],
      finePrint: 'Travel valid through next 6 months. Flexible free cancellation up to 7 days before check-in.',
      options: [
        { label: '2-Night Weekday Stay (Sun–Thu)', sublabel: 'King Suite + Breakfast + $50 Credit', originalPrice: 460, salePrice: 229 },
        { label: '2-Night Weekend Stay (Fri–Sun)', sublabel: 'King Suite + Breakfast + $50 Credit', originalPrice: 540, salePrice: 289 }
      ]
    },
    {
      id: 'dp-108',
      title: '1-Month Unlimited Reformer Pilates & Yoga Studio Pass (All Levels)',
      merchant: 'PulseCore Movement',
      neighborhood: 'Lincoln Park',
      distanceMiles: 2.3,
      category: 'Health & Fitness',
      collection: 'self-care',
      badge: 'New',
      badgeType: 'green',
      isFlash: false,
      isTrending: false,
      rating: 4.8,
      reviewCount: 410,
      boughtCount: 1700,
      boughtLabel: '1,700+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Unlimited studio classes for 30 consecutive days',
        'Small-group reformer Pilates, hot vinyasa, and sculpt',
        'Complimentary mat rental and eucalyptus cold towels'
      ],
      finePrint: 'New studio members only. 30-day clock begins on date of first booked class.',
      options: [
        { label: '5-Class Starter Pack', sublabel: 'Valid 60 days from activation', originalPrice: 145, salePrice: 45 },
        { label: '30-Day Unlimited Pass', sublabel: 'All Pilates & Yoga classes', originalPrice: 220, salePrice: 79 }
      ]
    },
    {
      id: 'dp-109',
      title: 'All-Day Aquarium & 4D Theater Admission with Skip-the-Line Entry',
      merchant: 'Oceanarium Discovery',
      neighborhood: 'Museum Campus',
      distanceMiles: 2.4,
      category: 'Things to Do',
      collection: 'family-fun',
      badge: 'Family Pick',
      badgeType: 'green',
      isFlash: false,
      isTrending: true,
      rating: 4.7,
      reviewCount: 3100,
      boughtCount: 12000,
      boughtLabel: '12,000+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Access to 32,000 marine animals & reef shark tunnel',
        'Includes one 4D ocean theater screening',
        'Digital mobile entry—scan straight at the gate'
      ],
      finePrint: 'Valid daily 9 AM–5 PM. Children under 3 enter free.',
      options: [
        { label: '1 Adult All-Access Ticket', sublabel: 'General admission + 4D movie', originalPrice: 44, salePrice: 27 },
        { label: 'Family 4-Pack (2 Adults + 2 Kids)', sublabel: 'Best family savings', originalPrice: 156, salePrice: 92 }
      ]
    },
    {
      id: 'dp-110',
      title: '2 Hours of Boutique Bowling, Arcade Credits & Loaded Nachos for Up to 4',
      merchant: 'Strike & Barrel Lounge',
      neighborhood: 'Fulton Market',
      distanceMiles: 1.6,
      category: 'Things to Do',
      collection: 'family-fun',
      badge: 'Bestseller',
      badgeType: 'plum',
      isFlash: false,
      isTrending: false,
      rating: 4.6,
      reviewCount: 890,
      boughtCount: 3800,
      boughtLabel: '3,800+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Private lane rental + shoe rentals for up to 4 guests',
        '$20 retro arcade game card included',
        'Platter of brisket nachos or truffle fries'
      ],
      finePrint: 'Valid Sun–Fri before 9 PM. Reservations recommended.',
      options: [
        { label: '2 Hrs Bowling + Shoes for 2', sublabel: 'Includes $10 arcade credit', originalPrice: 82, salePrice: 39 },
        { label: '2 Hrs Bowling + Nachos for 4', sublabel: 'Includes $20 arcade credit', originalPrice: 158, salePrice: 69 }
      ]
    },
    {
      id: 'dp-111',
      title: 'Artisanal Cold-Brew & Pastry Morning Box or $20 Café Credit',
      merchant: 'Roast & Crumb Bakery',
      neighborhood: 'Wicker Park',
      distanceMiles: 2.9,
      category: 'Food & Drink',
      collection: '',
      badge: 'Under $25',
      badgeType: 'green',
      isFlash: false,
      isTrending: false,
      rating: 4.9,
      reviewCount: 620,
      boughtCount: 4700,
      boughtLabel: '4,700+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Single-origin espresso drinks and nitro cold brew',
        'Fresh-baked almond croissants, kouign-amann & brioche',
        'Redeemable at all 3 neighborhood café counters'
      ],
      finePrint: 'Valid daily for walk-in counter orders. Not valid on third-party delivery.',
      options: [
        { label: '$20 Café Credit Voucher', sublabel: 'Valid on any drinks & pastries', originalPrice: 20, salePrice: 12 },
        { label: 'Weekend Pastry & Coffee Box', sublabel: '4 pastries + 2 specialty lattes', originalPrice: 36, salePrice: 19 }
      ]
    },
    {
      id: 'dp-112',
      title: 'Express Interior & Exterior Hand Car Wash + Ceramic Spray Wax',
      merchant: 'ShineLab Auto Spa',
      neighborhood: 'South Loop',
      distanceMiles: 2.0,
      category: 'Auto & Home',
      collection: '',
      badge: 'Under $25',
      badgeType: 'green',
      isFlash: false,
      isTrending: false,
      rating: 4.7,
      reviewCount: 1120,
      boughtCount: 5800,
      boughtLabel: '5,800+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Touchless microfiber hand wash & tire dressing',
        'Full interior vacuum, dash wipe-down & glass polish',
        '60-day hydrophobic ceramic spray sealant'
      ],
      finePrint: 'SUV/truck surcharge $6 at counter. No appointment required Mon–Fri.',
      options: [
        { label: 'Express Hand Wash + Ceramic', sublabel: 'Sedans & Coupes', originalPrice: 42, salePrice: 21 },
        { label: 'Full Mini-Detail Package', sublabel: 'Deep carpet + leather conditioning', originalPrice: 115, salePrice: 59 }
      ]
    },
    {
      id: 'dp-113',
      title: 'Signature Gel Manicure & Luxury Spa Pedicure with Hot Stone Calf Massage',
      merchant: 'Atelier Nail Bar',
      neighborhood: 'Old Town',
      distanceMiles: 1.9,
      category: 'Beauty & Spas',
      collection: 'self-care',
      badge: 'Popular',
      badgeType: 'plum',
      isFlash: false,
      isTrending: false,
      rating: 4.8,
      reviewCount: 810,
      boughtCount: 3100,
      boughtLabel: '3,100+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Chip-resistant Japanese gel polish in 140+ shades',
        'Sugar scrub exfoliation and warm basalt stone massage',
        'Hospital-grade sterilized tools for every guest'
      ],
      finePrint: 'Existing gel removal available for $10. Valid Tue–Sun.',
      options: [
        { label: 'Gel Manicure Only', sublabel: 'Cuticle care + gel polish', originalPrice: 48, salePrice: 24 },
        { label: 'Gel Mani + Spa Pedi Combo', sublabel: 'Includes hot stone massage', originalPrice: 105, salePrice: 54 }
      ]
    },
    {
      id: 'dp-114',
      title: 'Omakase 12-Course Chef Sushi Tasting & Sake Flight for Two',
      merchant: 'Kurogane Sushi Bar',
      neighborhood: 'River North',
      distanceMiles: 1.1,
      category: 'Food & Drink',
      collection: 'date-night',
      badge: 'Date Night',
      badgeType: 'plum',
      isFlash: false,
      isTrending: true,
      rating: 4.9,
      reviewCount: 490,
      boughtCount: 1850,
      boughtLabel: '1,850+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
      highlights: [
        '12 seasonal nigiri & hand rolls flown in fresh from Toyosu Market',
        'Curated 3-pour Junmai Daiginjo sake tasting per guest',
        'Counter seating available with chef storytelling'
      ],
      finePrint: 'Reservation required 48 hours ahead. 21+ for sake flight.',
      options: [
        { label: '12-Course Omakase for One', sublabel: 'Includes sake flight', originalPrice: 125, salePrice: 69 },
        { label: '12-Course Omakase for Two', sublabel: 'Includes 2 sake flights', originalPrice: 245, salePrice: 129 }
      ]
    },
    {
      id: 'dp-115',
      title: 'Active Noise-Canceling Wireless Over-Ear Headphones (45-Hr Battery)',
      merchant: 'SoundPulse Direct',
      neighborhood: 'Ships Free',
      distanceMiles: 0.5,
      category: 'Goods',
      collection: '',
      badge: 'Free Shipping',
      badgeType: 'green',
      isFlash: false,
      isTrending: false,
      rating: 4.6,
      reviewCount: 1340,
      boughtCount: 7200,
      boughtLabel: '7,200+ bought',
      promoEligible: false,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Hybrid -40dB active noise cancellation with transparency mode',
        'USB-C fast charge: 10 minutes gives 5 hours playback',
        'Memory foam ear cushions & foldable travel hard case'
      ],
      finePrint: 'Ships within 2 business days. 1-year manufacturer warranty included.',
      options: [
        { label: 'Matte Black Edition', sublabel: 'Includes hard case & AUX cable', originalPrice: 149, salePrice: 49 },
        { label: 'Sage Green Edition', sublabel: 'Includes hard case & AUX cable', originalPrice: 149, salePrice: 49 }
      ]
    },
    {
      id: 'dp-116',
      title: '2-Hour Guided Architectural Kayak Tour Along the Riverwalk at Sunset',
      merchant: 'UrbanPaddle Outfitters',
      neighborhood: 'Riverwalk',
      distanceMiles: 1.4,
      category: 'Things to Do',
      collection: 'date-night',
      badge: 'Outdoor',
      badgeType: 'green',
      isFlash: false,
      isTrending: false,
      rating: 4.9,
      reviewCount: 980,
      boughtCount: 3600,
      boughtLabel: '3,600+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1472745942893-4b9f730c7668?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'All kayaks, paddles, dry bags & life vests provided',
        'Beginner-friendly route with expert architectural storytelling',
        'Golden-hour city reflections and skyline photo stops'
      ],
      finePrint: 'Ages 10+ welcome. Free reschedule in case of inclement weather.',
      options: [
        { label: 'Single Kayak Sunset Tour', sublabel: '2-hour guided paddle', originalPrice: 68, salePrice: 36 },
        { label: 'Tandem Kayak for Two', sublabel: '2-hour guided sunset paddle', originalPrice: 136, salePrice: 68 }
      ]
    },
    {
      id: 'dp-117',
      title: '3 Hours of Professional Home Deep Cleaning (Kitchen, Baths & Floors)',
      merchant: 'PureNest Home Care',
      neighborhood: 'Metro Area',
      distanceMiles: 3.0,
      category: 'Auto & Home',
      collection: '',
      badge: 'Home Essential',
      badgeType: 'plum',
      isFlash: false,
      isTrending: false,
      rating: 4.8,
      reviewCount: 540,
      boughtCount: 1950,
      boughtLabel: '1,950+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1581578731548-c6464c695295?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Eco-friendly plant-based cleaning solutions safe for pets',
        'Insured, background-checked 2-cleaner team',
        'Detailed checklist covering appliances, baseboards & bathrooms'
      ],
      finePrint: 'Valid within 15 miles of city center. Supplies included.',
      options: [
        { label: '3 Cleaner-Hours (1-2 Bed)', sublabel: 'Standard deep refresh', originalPrice: 165, salePrice: 79 },
        { label: '6 Cleaner-Hours (3+ Bed)', sublabel: 'Full home deep clean', originalPrice: 310, salePrice: 139 }
      ]
    },
    {
      id: 'dp-118',
      title: 'Coastal Oceanfront Resort Escape with Balcony Room & Late Checkout',
      merchant: 'Marisela Beach Hotel',
      neighborhood: 'Clearwater Coast',
      distanceMiles: 95.0,
      category: 'Getaways',
      collection: 'escapes',
      badge: 'Beach Escape',
      badgeType: 'plum',
      isFlash: false,
      isTrending: false,
      rating: 4.7,
      reviewCount: 770,
      boughtCount: 2200,
      boughtLabel: '2,200+ bought',
      promoEligible: false,
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Private ocean-facing balcony + beach loungers & umbrella',
        '2 PM late checkout and complimentary welcome cocktails',
        'Steps from boardwalk dining and dolphin cruises'
      ],
      finePrint: 'Resort fee $22/night paid at property. Free date modifications.',
      options: [
        { label: '2-Night Oceanfront Stay', sublabel: 'Up to 4 guests', originalPrice: 520, salePrice: 259 },
        { label: '3-Night Extended Escape', sublabel: 'Includes $40 dining credit', originalPrice: 780, salePrice: 369 }
      ]
    },
    {
      id: 'dp-119',
      title: 'Personalized Luxury Spa & Gourmet Chocolate Gift Box (Same-Day E-Gift)',
      merchant: 'DealPulse Gift Concierge',
      neighborhood: 'Instant Delivery',
      distanceMiles: 0.2,
      category: 'Gifts',
      collection: 'date-night',
      badge: 'Gift Ready',
      badgeType: 'green',
      isFlash: false,
      isTrending: false,
      rating: 4.9,
      reviewCount: 410,
      boughtCount: 3400,
      boughtLabel: '3,400+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Flexible experience gift card redeemable across 40+ local spas & bistros',
        'Custom digital greeting message sent instantly or scheduled',
        'Never expires—recipient picks date & venue'
      ],
      finePrint: 'Delivered via voucher code immediately upon checkout.',
      options: [
        { label: '$50 Gift Experience Pass', sublabel: 'Pay $38—worth $50 locally', originalPrice: 50, salePrice: 38 },
        { label: '$100 Ultimate Date Gift Pass', sublabel: 'Pay $74—worth $100 locally', originalPrice: 100, salePrice: 74 }
      ]
    },
    {
      id: 'dp-120',
      title: '2-Hour Axe Throwing & Craft Cider Flight Session with Coach',
      merchant: 'TimberJack Social Club',
      neighborhood: 'Logan Square',
      distanceMiles: 2.8,
      category: 'Things to Do',
      collection: 'family-fun',
      badge: 'Under $25',
      badgeType: 'green',
      isFlash: false,
      isTrending: false,
      rating: 4.8,
      reviewCount: 1040,
      boughtCount: 4900,
      boughtLabel: '4,900+ bought',
      promoEligible: true,
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Dedicated throwing lane with 15-min safety & trick-shot coaching',
        'Interactive projected targets (tic-tac-toe, zombie, bullseye)',
        'Closed-toe shoes required; ages 14+ with guardian'
      ],
      finePrint: 'Valid Tue–Sun. Book your lane online with voucher code.',
      options: [
        { label: '1-Hour Session for One', sublabel: 'Includes coach instruction', originalPrice: 38, salePrice: 19 },
        { label: '2-Hour Session for Two', sublabel: 'Includes 2 craft sodas or ciders', originalPrice: 92, salePrice: 44 }
      ]
    }
  ],

  getMerchantDetails(deal, city) {
    const cityLabel = city || 'Chicago, IL';
    const addressMap = {
      'dp-101': `412 N Franklin St, Suite 300, ${cityLabel}`,
      'dp-102': `845 W Randolph St, ${cityLabel}`,
      'dp-103': `118 S Wabash Ave, Floor 2, ${cityLabel}`,
      'dp-104': `2310 N Clybourn Ave, ${cityLabel}`,
      'dp-105': `600 E Grand Ave, Dock 4, ${cityLabel}`,
      'dp-106': `919 N Michigan Ave, Suite 510, ${cityLabel}`,
      'dp-107': `104 Birchwood Shore Rd, Lake Geneva, WI`,
      'dp-108': `1724 N Halsted St, ${cityLabel}`,
      'dp-109': `1200 S DuSable Lake Shore Dr, ${cityLabel}`,
      'dp-110': `920 W Fulton Market, ${cityLabel}`,
      'dp-111': `1540 N Milwaukee Ave, ${cityLabel}`,
      'dp-112': `1145 S State St, ${cityLabel}`,
      'dp-113': `1422 N Wells St, ${cityLabel}`,
      'dp-114': `512 N Clark St, ${cityLabel}`,
      'dp-115': `Ships directly from Chicago Fulfillment Hub`,
      'dp-116': `244 E Upper Wacker Dr, Boathouse B, ${cityLabel}`,
      'dp-117': `On-site service across ${cityLabel} metro`,
      'dp-118': `880 Mandalay Shore Blvd, Clearwater, FL`,
      'dp-119': `Redeemable across 40+ ${cityLabel} partner venues`,
      'dp-120': `2618 N Milwaukee Ave, ${cityLabel}`
    };

    const hoursByCat = {
      'Beauty & Spas': 'Tue–Sun: 9:30 AM – 8:00 PM',
      'Food & Drink': 'Mon–Sun: 11:30 AM – 10:30 PM',
      'Things to Do': 'Mon–Sun: 10:00 AM – 10:00 PM',
      'Auto & Home': 'Mon–Sat: 8:00 AM – 6:00 PM',
      'Health & Fitness': 'Mon–Sun: 6:00 AM – 8:30 PM',
      'Getaways': 'Check-in: 3:00 PM | Check-out: 11:00 AM',
      'Goods': 'Ships within 2 business days',
      'Gifts': 'Instant digital voucher delivery'
    };

    const reviewsByDeal = {
      'dp-101': [
        { author: 'Priya N.', date: '3 days ago', rating: 5, text: 'Booked the deep-tissue session and left feeling completely renewed. Warm eucalyptus towels and super attentive therapist.' },
        { author: 'Marcus T.', date: '1 week ago', rating: 5, text: 'Easy voucher check-in at reception. The tea lounge beforehand was peaceful and quiet.' }
      ],
      'dp-102': [
        { author: 'Elena G.', date: '2 days ago', rating: 5, text: 'Wood-fired crust had great char and the burrata appetizer was huge. Amazing value for date night.' },
        { author: 'Devon K.', date: '2 weeks ago', rating: 5, text: 'Server redeemed the DealPulse voucher in seconds without any hassle. Tiramisu was fresh and rich.' }
      ],
      'dp-103': [
        { author: 'Samantha R.', date: '4 days ago', rating: 5, text: 'Played Vault 19 with four friends—clever puzzles and immersive set design. Escaped with 4 minutes left!' },
        { author: 'Nikhil P.', date: '1 week ago', rating: 5, text: 'Private room guarantee made all the difference. Game master gave helpful nudges at just the right moments.' }
      ]
    };

    const fallbackReviews = [
      {
        author: 'Rachel M.',
        date: '4 days ago',
        rating: 5,
        text: `Smooth redemption at ${deal.merchant}. Everything matched the voucher description and staff were welcoming.`
      },
      {
        author: 'Daniel S.',
        date: '2 weeks ago',
        rating: 5,
        text: `Great savings in ${deal.neighborhood}—paid half the standard price and would definitely book again.`
      }
    ];

    return {
      address: addressMap[deal.id] || `${deal.neighborhood}, ${cityLabel}`,
      hours: hoursByCat[deal.category] || 'Daily: 9:00 AM – 8:00 PM',
      overview: `Enjoy a curated ${deal.category.toLowerCase()} experience at ${deal.merchant} in ${deal.neighborhood}. Every voucher includes verified local pricing, instant mobile confirmation, and flexible 3-day cancellation protection.`,
      reviews: reviewsByDeal[deal.id] || fallbackReviews
    };
  },

  getFallbackImage(category, title) {
    const palettes = {
      'Beauty & Spas': ['#230F33', '#008A22'],
      'Food & Drink': ['#7C2D12', '#D97706'],
      'Things to Do': ['#1E3A8A', '#008A22'],
      'Auto & Home': ['#1F2937', '#059669'],
      'Health & Fitness': ['#064E3B', '#10B981'],
      'Getaways': ['#0F172A', '#0284C7'],
      'Goods': ['#312E81', '#008A22'],
      'Gifts': ['#581C87', '#DB2777']
    };
    const [c1, c2] = palettes[category] || ['#230F33', '#008A22'];
    const safeCat = String(category || 'DealPulse').replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const safeTitle = String(title || 'Local Deal').slice(0, 34).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <circle cx="680" cy="110" r="140" fill="rgba(255,255,255,0.08)"/>
      <circle cx="130" cy="410" r="110" fill="rgba(255,255,255,0.07)"/>
      <text x="48" y="215" fill="#A3F7B5" font-family="Arial,sans-serif" font-size="24" font-weight="700">${safeCat}</text>
      <text x="48" y="268" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="34" font-weight="800">${safeTitle}</text>
      <text x="48" y="320" fill="rgba(255,255,255,0.8)" font-family="Arial,sans-serif" font-size="20">DealPulse Verified Local Offer</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }
};
