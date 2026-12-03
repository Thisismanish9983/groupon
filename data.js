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

  marketplaces: [
    { name: 'Amazon', short: 'a', color: '#FF9900', textColor: '#111827', tagline: 'Prime, Tech & Home' },
    { name: 'Walmart', short: 'W', color: '#0071CE', textColor: '#FFFFFF', tagline: 'Grocery & Rollbacks' },
    { name: 'Target', short: 'T', color: '#CC0000', textColor: '#FFFFFF', tagline: 'Style, Decor & Tech' },
    { name: 'Best Buy', short: 'BB', color: '#0046BE', textColor: '#FFE000', tagline: 'Laptops & Gaming' },
    { name: 'Costco', short: 'C', color: '#E31837', textColor: '#FFFFFF', tagline: 'Bulk & Travel' },
    { name: 'eBay', short: 'e', color: '#3665F3', textColor: '#FFFFFF', tagline: 'Refurb & Sneakers' },
    { name: 'The Home Depot', short: 'HD', color: '#F96302', textColor: '#FFFFFF', tagline: 'Tools & Garden' },
    { name: 'Sephora', short: 'S', color: '#18181B', textColor: '#FFFFFF', tagline: 'Beauty & Fragrance' },
    { name: 'Nike', short: 'N', color: '#111111', textColor: '#FFFFFF', tagline: 'Running & Gear' },
    { name: 'DoorDash', short: 'DD', color: '#FF3008', textColor: '#FFFFFF', tagline: 'Food Delivery' },
    { name: 'Expedia', short: 'Ex', color: '#00355F', textColor: '#FFCB05', tagline: 'Flights & Stays' },
    { name: 'Wayfair', short: 'Wf', color: '#7B1FA2', textColor: '#FFFFFF', tagline: 'Furniture & Rugs' },
    { name: 'Apple Store', short: 'Ap', color: '#1D1D1F', textColor: '#FFFFFF', tagline: 'Digital & Apps' },
    { name: 'Starbucks', short: 'Sb', color: '#00704A', textColor: '#FFFFFF', tagline: 'Coffee & Bakery' },
    { name: 'Ulta Beauty', short: 'U', color: '#E55B3C', textColor: '#FFFFFF', tagline: 'Skincare & Salon' },
    { name: 'Chewy', short: 'Ch', color: '#1C49C2', textColor: '#FFFFFF', tagline: 'Pet Essentials' }
  ],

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
    },
    ...(() => {
      const catImages = {
        'Goods': 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80',
        'Food & Drink': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
        'Beauty & Spas': 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
        'Things to Do': 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80',
        'Auto & Home': 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80',
        'Health & Fitness': 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80',
        'Getaways': 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        'Gifts': 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=80'
      };

      // 105 USA Marketplace Coupons (Amazon, Walmart, Target, Best Buy, Costco, eBay, etc.)
      const usaCoupons = [
        // Amazon (16 coupons)
        ['Amazon', 'Goods', 'Amazon Electronics & Smart Tech Coupon: $50 Credit Toward Echo, Fire TV & Accessories', 50, 34, 'Coupon Code'],
        ['Amazon', 'Goods', 'Amazon Prime Home & Kitchen Essentials Voucher: Save 40% on Cookware & Storage', 60, 36, 'Prime Deal'],
        ['Amazon', 'Gifts', 'Amazon Digital E-Gift Card Bonus Bundle: $100 Value + $15 Bonus Credit', 115, 92, 'Gift Ready'],
        ['Amazon', 'Goods', 'Amazon Kindle Unlimited & E-Books 6-Month Subscription Coupon', 72, 35, 'Bestseller'],
        ['Amazon', 'Beauty & Spas', 'Amazon Luxury Beauty & Skincare Box Coupon: Serums, Cleansers & SPF Picks', 80, 42, 'Top Rated'],
        ['Amazon', 'Auto & Home', 'Amazon Basics Smart Home Plugs, LED Bulbs & Security Cam Starter Coupon', 75, 44, 'Verified'],
        ['Amazon', 'Health & Fitness', 'Amazon Sports Nutrition, Whey Protein & Supplements Savings Voucher', 55, 32, 'Popular'],
        ['Amazon', 'Food & Drink', 'Amazon Fresh & Whole Foods Grocery Delivery $40 Off $80 Order Coupon', 80, 40, 'Grocery'],
        ['Amazon', 'Goods', 'Amazon Fashion Essentials: Denim, Sneakers & Outerwear Storewide Coupon', 70, 39, 'Trending'],
        ['Amazon', 'Goods', 'Amazon Audible Premium Plus 4-Month Audiobook Membership Coupon', 60, 24, 'Under $25'],
        ['Amazon', 'Things to Do', 'Amazon Prime Video Cinema Night & New Release Rentals 5-Movie Pass', 30, 16, 'Under $25'],
        ['Amazon', 'Auto & Home', 'Amazon Garage & Car Care Detailing Kit Voucher (Microfiber, Wax & Vac)', 65, 35, 'Verified'],
        ['Amazon', 'Goods', 'Amazon Pet Supplies & Treats Monthly Box Coupon (Dogs & Cats)', 45, 25, 'Under $25'],
        ['Amazon', 'Goods', 'Amazon Office & Ergonomic Desk Setup Savings Pass (Stands, Hubs & Keyboards)', 90, 52, 'Work Setup'],
        ['Amazon', 'Gifts', 'Amazon Baby Registry & Newborn Essentials $50 Welcome Credit Coupon', 50, 29, 'Gift Ready'],
        ['Amazon', 'Health & Fitness', 'Amazon Home Gym Dumbbells, Resistance Bands & Yoga Mat Bundle Coupon', 85, 48, 'Fitness'],

        // Walmart (9 coupons)
        ['Walmart', 'Goods', 'Walmart+ Annual Membership + Express Delivery & Fuel Savings Coupon', 98, 49, 'Flash Deal'],
        ['Walmart', 'Food & Drink', 'Walmart Grocery Pickup & Delivery: $35 Off Your Next $75 Order Coupon', 75, 40, 'Grocery'],
        ['Walmart', 'Goods', 'Walmart 4K Smart TV, Soundbar & Streaming Stick Electronics Coupon', 120, 74, 'Electronics'],
        ['Walmart', 'Auto & Home', 'Walmart Auto Care Center Oil Change, Wipers & Tire Balance Voucher', 70, 38, 'Auto Care'],
        ['Walmart', 'Beauty & Spas', 'Walmart Clean Beauty, Haircare & Fragrance Favorites Gift Set Coupon', 50, 26, 'Beauty'],
        ['Walmart', 'Goods', 'Walmart Patio, Grill & Outdoor Backyard Furniture Savings Pass', 150, 89, 'Outdoor'],
        ['Walmart', 'Gifts', 'Walmart Toyland & Family Board Game Night $40 Voucher', 40, 22, 'Under $25'],
        ['Walmart', 'Health & Fitness', 'Walmart Wellness & Vitamin Essentials $30 Store Credit Coupon', 30, 17, 'Under $25'],
        ['Walmart', 'Auto & Home', 'Walmart Mainstays Bedding, Bath Towels & Storage Organization Coupon', 60, 33, 'Home'],

        // Target (9 coupons)
        ['Target', 'Goods', 'Target Circle Week Home Decor, Threshold Rugs & Lamp Savings Voucher', 80, 46, 'Trending'],
        ['Target', 'Beauty & Spas', 'Target Ulta Beauty Counter Skincare & Makeup $50 Shopping Pass', 50, 32, 'Beauty'],
        ['Target', 'Food & Drink', 'Target Good & Gather Organic Pantry & Coffee Roasts $35 Voucher', 35, 21, 'Under $25'],
        ['Target', 'Goods', 'Target Apparel & Athleisure Storewide Coupon (All in Motion & Goodfellow)', 65, 38, 'Fashion'],
        ['Target', 'Gifts', 'Target Instant Digital E-Gift Card + $10 Bonus Reward Coupon', 60, 44, 'Gift Ready'],
        ['Target', 'Auto & Home', 'Target Kitchen Appliances: Air Fryer, Blender & Espresso Savings Pass', 110, 68, 'Kitchen'],
        ['Target', 'Health & Fitness', 'Target Hydration Tumblers, Yoga Gear & Wellness Tracker Coupon', 55, 31, 'Wellness'],
        ['Target', 'Things to Do', 'Target Family Movie Night, Popcorn & Board Games Bundle Coupon', 45, 24, 'Under $25'],
        ['Target', 'Goods', 'Target Tech & Apple Accessories 30% Off Store Coupon', 70, 49, 'Tech'],

        // Best Buy (8 coupons)
        ['Best Buy', 'Goods', 'Best Buy Laptops, Tablets & Work-From-Home Monitors $100 Savings Pass', 250, 159, 'Flash Deal'],
        ['Best Buy', 'Goods', 'Best Buy Wireless Earbuds, Bluetooth Speakers & Audio Coupon', 95, 54, 'Audio'],
        ['Best Buy', 'Things to Do', 'Best Buy PS5, Xbox & Nintendo Switch Video Games & Controller Coupon', 70, 44, 'Gaming'],
        ['Best Buy', 'Auto & Home', 'Best Buy Smart Thermostat, Ring Doorbell & Mesh Wi-Fi Coupon', 140, 89, 'Smart Home'],
        ['Best Buy', 'Goods', 'Best Buy Small Kitchen Appliances: Ninja, Keurig & Breville Voucher', 120, 72, 'Kitchen'],
        ['Best Buy', 'Gifts', 'Best Buy Digital Tech Lover E-Gift Credit ($50 Value)', 50, 37, 'Gift Ready'],
        ['Best Buy', 'Auto & Home', 'Best Buy Geek Squad PC Tune-Up, Backup & Antivirus Setup Coupon', 99, 49, 'Service'],
        ['Best Buy', 'Goods', 'Best Buy DSLR Camera Lenses, Tripods & Creator Ring Light Coupon', 110, 64, 'Creator'],

        // Costco (6 coupons)
        ['Costco', 'Goods', 'Costco Gold Star Membership + $40 Digital Shop Card Welcome Coupon', 105, 65, 'Bestseller'],
        ['Costco', 'Food & Drink', 'Costco Kirkland Signature Gourmet Pantry & Coffee Bulk Box Coupon', 80, 48, 'Bulk Save'],
        ['Costco', 'Getaways', 'Costco Travel Resort & Cruise Credit: $150 Toward Next Vacation Package', 150, 89, 'Travel'],
        ['Costco', 'Auto & Home', 'Costco Tire Center Michelin & Bridgestone Installation Savings Coupon', 140, 79, 'Auto'],
        ['Costco', 'Health & Fitness', 'Costco Optical Prescription Frames & Contact Lens $75 Credit', 75, 42, 'Optical'],
        ['Costco', 'Goods', 'Costco Executive Member Home Appliances & Mattress Savings Voucher', 200, 119, 'Home'],

        // eBay (6 coupons)
        ['eBay', 'Goods', 'eBay Certified Refurbished Tech, Phones & Headphones $60 Voucher', 120, 69, 'Refurbished'],
        ['eBay', 'Goods', 'eBay Sneakers & Streetwear Authenticity-Guaranteed $50 Off Coupon', 100, 58, 'Verified'],
        ['eBay', 'Auto & Home', 'eBay Motors OEM Auto Parts, Brakes & Accessories Savings Pass', 85, 49, 'Auto Parts'],
        ['eBay', 'Gifts', 'eBay Vintage Collectibles, Trading Cards & Watches $40 Credit', 40, 24, 'Under $25'],
        ['eBay', 'Auto & Home', 'eBay Refurbished Dyson Vacuums & Power Tools Storewide Coupon', 130, 78, 'Home'],
        ['eBay', 'Goods', 'eBay Designer Handbags & Pre-Loved Luxury Accessories Coupon', 160, 99, 'Luxury'],

        // Home Improvement & Furniture: Home Depot, Lowe's, Wayfair, IKEA (10 coupons)
        ['The Home Depot', 'Auto & Home', 'The Home Depot Milwaukee & Ryobi Cordless Power Tools $75 Coupon', 150, 94, 'Tools'],
        ['The Home Depot', 'Auto & Home', 'The Home Depot Garden Center Plants, Soil & Outdoor Lighting Voucher', 60, 34, 'Garden'],
        ['The Home Depot', 'Auto & Home', 'The Home Depot Interior Paint, Primer & Supplies $45 Savings Pass', 75, 42, 'DIY'],
        ['Lowes', 'Auto & Home', 'Lowe\'s Kitchen Faucets, Vanity & Bathroom Upgrade $80 Coupon', 160, 96, 'Home'],
        ['Lowes', 'Auto & Home', 'Lowe\'s Kobalt Tool Chest & Garage Storage Organization Voucher', 110, 64, 'Garage'],
        ['Lowes', 'Auto & Home', 'Lowe\'s Seasonal Patio Fire Pit & Grill Accessories Savings Coupon', 90, 52, 'Patio'],
        ['Wayfair', 'Auto & Home', 'Wayfair Living Room Accent Chairs, Rugs & Lighting $100 Voucher', 200, 118, 'Trending'],
        ['Wayfair', 'Auto & Home', 'Wayfair Memory Foam Mattress & Bedding Refresh Coupon', 180, 105, 'Bedroom'],
        ['IKEA', 'Auto & Home', 'IKEA Modular Shelving, Desk & Scandinavian Home Decor $50 Credit', 50, 33, 'Home'],
        ['Williams Sonoma', 'Food & Drink', 'Williams Sonoma Cookware, Bakeware & Artisanal Pantry $60 Coupon', 100, 62, 'Culinary'],

        // Beauty & Fashion: Sephora, Ulta, Bath & Body Works, Nike, Adidas, Macy's, Nordstrom, Kohl's, Gap, Old Navy (15 coupons)
        ['Sephora', 'Beauty & Spas', 'Sephora Rouge Beauty Favorites: Skincare, Serum & Lip Kit Voucher', 65, 39, 'Bestseller'],
        ['Sephora', 'Gifts', 'Sephora Luxury Fragrance Discovery Sampler + Full-Size Bottle Coupon', 85, 54, 'Gift Ready'],
        ['Ulta Beauty', 'Beauty & Spas', 'Ulta Beauty Salon Blowout, Haircare & Prestige Makeup $50 Credit', 50, 31, 'Popular'],
        ['Ulta Beauty', 'Beauty & Spas', 'Ulta Beauty Korean Skincare & Hyaluronic Hydration Bundle Coupon', 60, 35, 'Skincare'],
        ['Bath & Body Works', 'Beauty & Spas', 'Bath & Body Works 3-Wick Candles, Body Mist & Lotion 4-Pack Coupon', 68, 34, '50% Off'],
        ['Nike', 'Health & Fitness', 'Nike Running Shoes, Dri-FIT Training Gear & Accessories $50 Voucher', 100, 64, 'Trending'],
        ['Nike', 'Goods', 'Nike Sportswear Hoodies, Joggers & Everyday Sneakers Savings Pass', 120, 76, 'Apparel'],
        ['Adidas', 'Health & Fitness', 'Adidas Ultraboost Sneakers & Gym Apparel 40% Off Online Coupon', 110, 66, 'Athletic'],
        ['Adidas', 'Goods', 'Adidas Originals Track Jackets, Backpacks & Slides Bundle Coupon', 80, 44, 'Streetwear'],
        ['Macys', 'Goods', 'Macy\'s Designer Handbags, Watches & Bedding Storewide $60 Coupon', 120, 69, 'Department'],
        ['Macys', 'Beauty & Spas', 'Macy\'s Estee Lauder, Clinique & Lancome Beauty Gift Set Coupon', 90, 52, 'Beauty'],
        ['Nordstrom', 'Goods', 'Nordstrom Wardrobe Essentials, Cashmere & Footwear $75 Credit', 130, 82, 'Premium'],
        ['Kohls', 'Goods', 'Kohl\'s Family Apparel, Home Towels & Ninja Kitchen $50 Savings Pass', 85, 46, 'Value'],
        ['Gap', 'Goods', 'Gap 100% Organic Cotton Denim, Tees & Sweaters 45% Off Coupon', 75, 41, 'Apparel'],
        ['Old Navy', 'Goods', 'Old Navy Family Activewear & Everyday Basics $35 Voucher', 35, 19, 'Under $25'],

        // Food & Grocery Delivery: Starbucks, DoorDash, Uber Eats, Grubhub, Instacart, Chipotle, Panera (10 coupons)
        ['Starbucks', 'Food & Drink', 'Starbucks Morning Espresso, Cold Brew & Bakery $25 Digital Card', 25, 18, 'Under $25'],
        ['DoorDash', 'Food & Drink', 'DoorDash DashPass 3-Month Membership + $25 Restaurant Delivery Credit', 55, 29, 'Popular'],
        ['DoorDash', 'Food & Drink', 'DoorDash Late-Night Cravings & Local Bistro $30 Delivery Voucher', 30, 19, 'Under $25'],
        ['Uber Eats', 'Food & Drink', 'Uber Eats Uber One Pass + $35 Food & Grocery Delivery Coupon', 65, 36, 'Delivery'],
        ['Grubhub', 'Food & Drink', 'Grubhub+ Free Delivery Pass & $25 Local Takeout Credit', 40, 22, 'Under $25'],
        ['Instacart', 'Food & Drink', 'Instacart+ Same-Day Grocery Delivery from Costco, Sprouts & Aldi ($40 Credit)', 60, 34, 'Grocery'],
        ['Chipotle', 'Food & Drink', 'Chipotle Two Entree Bowls, Chips & Guac Digital Meal Voucher', 34, 21, 'Under $25'],
        ['Panera Bread', 'Food & Drink', 'Panera Bread Unlimited Sip Club 3 Months + Bakery & Soup Credit', 52, 27, 'Cafe'],
        ['Whole Foods Market', 'Food & Drink', 'Whole Foods Organic Produce, Hot Bar & Artisanal Cheese $40 Credit', 40, 26, 'Organic'],
        ['HelloFresh', 'Food & Drink', 'HelloFresh 6 Chef-Prepared Meal Kit Servings with Free Shipping Coupon', 78, 32, 'Meal Kit'],

        // Travel & Experiences: Expedia, Hotels.com, Booking.com, Airbnb, AMC Theatres, Ticketmaster (8 coupons)
        ['Expedia', 'Getaways', 'Expedia Hotel + Flight Bundle $125 Instant Savings Travel Coupon', 250, 145, 'Travel'],
        ['Hotels.com', 'Getaways', 'Hotels.com Boutique City Stay & Weekend Resort $100 Booking Credit', 180, 108, 'Getaway'],
        ['Booking.com', 'Getaways', 'Booking.com Genius Partner Resorts & Bed-and-Breakfast $90 Coupon', 160, 96, 'Flexible'],
        ['Airbnb', 'Getaways', 'Airbnb Cabin, Beach House & Unique Stays $100 Experience Credit', 150, 99, 'Trending'],
        ['AMC Theatres', 'Things to Do', 'AMC Theatres 2 Black Movie Tickets + Large Popcorn & Drinks Combo', 48, 26, 'Date Night'],
        ['Ticketmaster', 'Things to Do', 'Ticketmaster Live Concerts, Comedy & Sports Events $50 Ticket Credit', 75, 49, 'Live Events'],
        ['Regal Cinemas', 'Things to Do', 'Regal Cinemas 2 Premiere Movie Passes + $15 Concessions Voucher', 44, 23, 'Under $25'],
        ['Topgolf', 'Things to Do', 'Topgolf 2-Hour Climate-Controlled Bay Gameplay & Appetizers Pass', 95, 54, 'Group Fun'],

        // Pet, Pharmacy, Fitness, Tech & Gaming: Chewy, Petco, CVS, Walgreens, GameStop, REI, Dick's, Apple, Samsung, Dell, AutoZone, O'Reilly (12 coupons)
        ['Chewy', 'Goods', 'Chewy Autoship Pet Food, Toys & Vet Pharmacy $40 Savings Coupon', 65, 36, 'Pet Care'],
        ['Petco', 'Auto & Home', 'Petco Full-Service Dog Grooming Bath, Brush & Nail Trim Voucher', 70, 39, 'Grooming'],
        ['CVS Pharmacy', 'Health & Fitness', 'CVS CarePass Wellness, Skincare & OTC Health $30 Store Coupon', 30, 17, 'Under $25'],
        ['Walgreens', 'Beauty & Spas', 'Walgreens Photo Prints, Canvas & Beauty Essentials $35 Coupon', 35, 19, 'Under $25'],
        ['GameStop', 'Things to Do', 'GameStop Pro Membership + $30 Pre-Owned Games & Collectibles Credit', 55, 29, 'Gaming'],
        ['REI', 'Health & Fitness', 'REI Co-op Camping Tents, Hiking Boots & Trail Gear $60 Coupon', 120, 74, 'Outdoors'],
        ['Dicks Sporting Goods', 'Health & Fitness', 'Dick\'s Sporting Goods Golf, Fitness & Team Sports $50 Voucher', 90, 54, 'Sports'],
        ['Apple Store', 'Gifts', 'Apple App Store, iCloud+ & Apple Music $50 Digital Credit Bundle', 50, 39, 'Digital'],
        ['Samsung', 'Goods', 'Samsung Galaxy Buds, Watch Bands & Fast Chargers $60 Coupon', 110, 65, 'Electronics'],
        ['Dell', 'Goods', 'Dell UltraSharp Monitors, XPS Laptops & Docks $120 Savings Pass', 280, 169, 'Work Tech'],
        ['AutoZone', 'Auto & Home', 'AutoZone Duralast Batteries, Brake Pads & Floor Mats $45 Coupon', 80, 46, 'Auto Parts'],
        ['OReilly Auto Parts', 'Auto & Home', 'O\'Reilly Auto Parts Synthetic Oil, Filters & Car Battery $40 Coupon', 70, 39, 'Auto Care'],

        // Extra Amazon & USA Marketplace Coupons (76 more -> 205 total)
        ['Amazon', 'Goods', 'Amazon Fire TV Stick 4K Max & Smart Remote Streaming Bundle Coupon', 60, 33, 'Flash Deal'],
        ['Amazon', 'Goods', 'Amazon Echo Dot & Smart Home Voice Starter Pack Coupon', 75, 42, 'Smart Tech'],
        ['Amazon', 'Auto & Home', 'Amazon Ring Video Doorbell & Indoor Security Camera Coupon', 120, 74, 'Home Security'],
        ['Amazon', 'Goods', 'Amazon Eero Mesh Wi-Fi 6 Router Dual-Pack Savings Coupon', 170, 109, 'Networking'],
        ['Amazon', 'Food & Drink', 'Amazon Subscribe & Save Coffee Pods, Snacks & Pantry $45 Credit', 45, 27, 'Pantry'],
        ['Amazon', 'Gifts', 'Amazon Wedding & Housewarming Registry $75 Completion Credit Coupon', 75, 49, 'Gift Ready'],
        ['Walmart', 'Goods', 'Walmart Dyson, Shark & Bissell Cordless Vacuum Savings Pass', 160, 99, 'Home Clean'],
        ['Walmart', 'Food & Drink', 'Walmart Neighborhood Market Fresh Produce & Meal Prep $30 Voucher', 30, 18, 'Under $25'],
        ['Target', 'Goods', 'Target Hearth & Hand Magnolia Kitchen & Tableware $45 Coupon', 70, 44, 'Home'],
        ['Target', 'Gifts', 'Target Baby & Nursery Gear, Strollers & Essentials $60 Coupon', 100, 62, 'Family'],
        ['Best Buy', 'Goods', 'Best Buy Apple iPad, AirPods & MacBook Accessories $80 Coupon', 150, 98, 'Apple Tech'],
        ['Best Buy', 'Goods', 'Best Buy 4K OLED & QLED TV Soundbar Upgrade $120 Savings Pass', 240, 149, 'Home Theater'],
        ['Costco', 'Food & Drink', 'Costco Bakery, Rotisserie & Party Platters Catering $50 Voucher', 50, 34, 'Party'],
        ['Costco', 'Goods', 'Costco AppleCare, Laptops & Bose Audio Member Savings Coupon', 180, 114, 'Tech'],
        ['eBay', 'Goods', 'eBay Brand Outlet Power Tools, Watches & Cameras $55 Coupon', 110, 64, 'Outlet'],
        ['eBay', 'Goods', 'eBay Gaming Consoles, GPUs & Mechanical Keyboards $75 Coupon', 150, 89, 'PC Gaming'],
        ['Etsy', 'Gifts', 'Etsy Handmade Personalized Jewelry, Art & Custom Home Gifts $35 Coupon', 50, 29, 'Handmade'],
        ['Etsy', 'Auto & Home', 'Etsy Vintage Rugs, Ceramics & Custom Wood Decor $45 Voucher', 75, 44, 'Artisan'],
        ['Temu USA', 'Goods', 'Temu USA Home Gadgets, Organizers & LED Decor $30 Mega Bundle Coupon', 60, 22, 'Under $25'],
        ['Shein USA', 'Goods', 'Shein USA Seasonal Dresses, Tops & Accessories $40 Style Pass', 65, 29, 'Fashion'],
        ['Newegg', 'Goods', 'Newegg PC Components, SSD Storage & RTX Graphics $100 Savings Coupon', 220, 139, 'PC Build'],
        ['BH Photo', 'Goods', 'B&H Photo Video Mirrorless Cameras, Mics & Studio Lighting $90 Coupon', 180, 112, 'Pro Gear'],
        ['Microsoft Store', 'Goods', 'Microsoft 365 Family 1-Year Subscription & Xbox Game Pass Coupon', 110, 64, 'Software'],
        ['PlayStation Store', 'Things to Do', 'PlayStation Store $50 Wallet Credit + PS Plus Essential Pass', 65, 47, 'Gaming'],
        ['Nintendo eShop', 'Things to Do', 'Nintendo eShop $50 Digital Game Credit + Switch Online Pass', 60, 44, 'Gaming'],
        ['Lululemon', 'Health & Fitness', 'Lululemon Align Leggings, Yoga Mats & Studio Bags $50 Credit', 110, 74, 'Athleisure'],
        ['Patagonia', 'Health & Fitness', 'Patagonia Fleece Pullovers, Backpacks & Trail Outerwear $60 Coupon', 130, 84, 'Outdoors'],
        ['Zappos', 'Goods', 'Zappos Running Sneakers, Boots & Comfort Footwear $45 Coupon', 90, 54, 'Footwear'],
        ['Foot Locker', 'Goods', 'Foot Locker Jordan, New Balance & Basketball Sneakers $50 Credit', 100, 64, 'Sneakers'],
        ['JD Sports', 'Goods', 'JD Sports Streetwear Hoodies, Track Pants & Kicks $40 Coupon', 80, 49, 'Streetwear'],
        ['Zara', 'Goods', 'Zara Tailored Blazers, Denim & Seasonal Wardrobe $50 Voucher', 90, 56, 'Fashion'],
        ['HM', 'Goods', 'H&M Conscious Basics, Knitwear & Kids Apparel $35 Coupon', 60, 32, 'Value'],
        ['Urban Outfitters', 'Goods', 'Urban Outfitters Vinyl Records, Bedding & Vintage Tees $40 Credit', 70, 42, 'Lifestyle'],
        ['Anthropologie', 'Gifts', 'Anthropologie Capri Blue Candles, Glassware & Home Gifts $45 Coupon', 75, 46, 'Gift Ready'],
        ['Pottery Barn', 'Auto & Home', 'Pottery Barn Organic Linen Bedding & Throw Pillows $80 Coupon', 160, 99, 'Home'],
        ['West Elm', 'Auto & Home', 'West Elm Mid-Century Accent Tables, Lighting & Rugs $90 Coupon', 180, 112, 'Design'],
        ['Crate and Barrel', 'Auto & Home', 'Crate & Barrel Dinnerware, Barware & Kitchen Tools $65 Coupon', 120, 74, 'Kitchen'],
        ['Bed Bath and Beyond', 'Auto & Home', 'Bed Bath & Beyond Bath Towels, Coffee Makers & Storage $50 Coupon', 90, 49, 'Home'],
        ['Sams Club', 'Goods', 'Sam\'s Club Annual Membership + $35 Instant Scan & Go Credit', 85, 45, 'Membership'],
        ['Saks Fifth Avenue', 'Beauty & Spas', 'Saks Fifth Avenue Designer Fragrances & Luxury Skincare $75 Credit', 150, 96, 'Luxury'],
        ['Bloomingdales', 'Goods', 'Bloomingdale\'s Loyallist Designer Apparel & Handbags $80 Coupon', 160, 102, 'Designer'],
        ['Victorias Secret', 'Beauty & Spas', 'Victoria\'s Secret Sleepwear, Fragrance & Loungewear $40 Coupon', 75, 42, 'Lounge'],
        ['Michaels', 'Things to Do', 'Michaels Arts, Crafts, Framing & Cricut Supplies $35 Coupon', 60, 31, 'Crafts'],
        ['Staples', 'Goods', 'Staples Office Chairs, Printers & Ink Cartridges $50 Savings Pass', 100, 58, 'Office'],
        ['Office Depot', 'Goods', 'Office Depot Standing Desk Converters & Paper Supplies $40 Coupon', 80, 44, 'Office'],
        ['Barnes and Noble', 'Gifts', 'Barnes & Noble Hardcover Bestsellers, Manga & Cafe $30 Voucher', 30, 19, 'Under $25'],
        ['PetSmart', 'Auto & Home', 'PetSmart Pet Salon Grooming, Toys & Treats $40 Savings Coupon', 65, 36, 'Pet Care'],
        ['Ace Hardware', 'Auto & Home', 'Ace Hardware Weber Grill Tools, Paint & Yard Care $35 Coupon', 60, 34, 'Hardware'],
        ['Kroger', 'Food & Drink', 'Kroger Boost Grocery Delivery + $30 Fresh Produce Order Coupon', 60, 34, 'Grocery'],
        ['Trader Joes', 'Food & Drink', 'Trader Joe\'s Gourmet Snacks, Wine & Frozen Favorites $35 Basket Credit', 35, 24, 'Under $25'],
        ['Chick-fil-A', 'Food & Drink', 'Chick-fil-A Chicken Sandwich Meals, Waffle Fries & Shakes $25 Pass', 25, 18, 'Under $25'],
        ['Dominos', 'Food & Drink', 'Domino\'s 2 Large 2-Topping Pizzas, Breadsticks & 2-Liter Combo Coupon', 42, 22, 'Under $25'],
        ['Pizza Hut', 'Food & Drink', 'Pizza Hut Big Dinner Box with 2 Medium Pizzas, Wings & Pasta', 38, 21, 'Under $25'],
        ['Dunkin', 'Food & Drink', 'Dunkin\' Iced Coffee, Cold Brew & Dozen Donuts Morning $20 Pass', 20, 13, 'Under $25'],
        ['Subway', 'Food & Drink', 'Subway 2 Footlong Subs, Chips & Fountain Drinks Meal Voucher', 28, 16, 'Under $25'],
        ['Shake Shack', 'Food & Drink', 'Shake Shack Double ShackBurgers, Crinkle Fries & Shakes for Two', 36, 22, 'Under $25'],
        ['Sweetgreen', 'Food & Drink', 'Sweetgreen Harvest Bowls & Craft Salads 2-Meal Digital Pass', 34, 21, 'Under $25'],
        ['Lyft', 'Things to Do', 'Lyft City Rides & Airport Transfers $30 Ride Credit Voucher', 30, 21, 'Under $25'],
        ['Uber', 'Things to Do', 'Uber Rides & Uber Eats Combined $40 City Mobility Credit', 40, 28, 'Mobility'],
        ['Priceline', 'Getaways', 'Priceline Express Deals Hotel & Rental Car $110 Travel Coupon', 200, 118, 'Travel'],
        ['Kayak', 'Getaways', 'Kayak Weekend Flights & Boutique Stays $85 Booking Credit', 160, 94, 'Travel'],
        ['Tripadvisor', 'Things to Do', 'Tripadvisor Skip-the-Line City Walking & Food Tours $45 Credit', 80, 46, 'Tours'],
        ['StubHub', 'Things to Do', 'StubHub NBA, NFL, MLB & Live Music Tickets $60 Event Credit', 100, 66, 'Tickets'],
        ['Vivid Seats', 'Things to Do', 'Vivid Seats Concert & Comedy Tour Seating $50 Instant Voucher', 85, 54, 'Live Show'],
        ['Fandango', 'Things to Do', 'Fandango IMAX & Dolby Cinema 2-Ticket Movie Night Pass', 42, 24, 'Under $25'],
        ['Peloton', 'Health & Fitness', 'Peloton App+ 3-Month Strength, Cycling & Tread Membership Coupon', 72, 39, 'Fitness'],
        ['ClassPass', 'Health & Fitness', 'ClassPass 45 Credits for Pilates, Boxing, Cycling & Spa Studios', 89, 44, 'Studio Pass'],
        ['Equinox', 'Health & Fitness', 'Equinox 3-Day All-Access Club & Group Fitness Guest Pass', 150, 79, 'Luxury Gym'],
        ['24 Hour Fitness', 'Health & Fitness', '24 Hour Fitness 1-Month All-Club Gym & Pool Membership Pass', 65, 29, 'Gym'],
        ['Audible', 'Gifts', 'Audible 3 Months of Best-Selling Audiobooks & Originals Gift Pass', 45, 22, 'Under $25'],
        ['Spotify', 'Gifts', 'Spotify Premium Individual 3-Month Music & Podcasts Digital Card', 36, 24, 'Under $25'],
        ['Netflix', 'Gifts', 'Netflix Standard Ad-Free Streaming $30 Digital Gift Credit', 30, 24, 'Under $25'],
        ['Disney Plus', 'Things to Do', 'Disney+ & Hulu Duo Bundle 3-Month Streaming Entertainment Pass', 50, 31, 'Streaming'],
        ['NordVPN', 'Goods', 'NordVPN Plus 1-Year Privacy & Threat Protection Subscription Coupon', 99, 39, 'Cyber Deal'],
        ['Adobe', 'Goods', 'Adobe Creative Cloud Photography Plan (Lightroom + Photoshop) 6 Months', 120, 69, 'Creator'],
        ['Sephora', 'Beauty & Spas', 'Sephora Clean Haircare & Dyson Airwrap Styling Travel Kit Coupon', 75, 48, 'Haircare'],
        ['Amazon', 'Goods', 'Amazon Kindle Paperwhite Cover, Charger & Reading Light Bundle Coupon', 58, 33, 'Reading']
      ];

      return usaCoupons.map(([merchant, category, title, orig, sale, badge], i) => {
        const idNum = 201 + i;
        const slug = merchant.toLowerCase().replace(/[^a-z0-9]+/g, '');
        const bought = 1200 + ((i * 317) % 14000);
        const reviews = 220 + ((i * 89) % 2400);
        const rating = Number((4.6 + ((i % 4) * 0.1)).toFixed(1));
        const collection =
          category === 'Getaways'
            ? 'escapes'
            : category === 'Beauty & Spas'
            ? 'self-care'
            : category === 'Things to Do'
            ? 'family-fun'
            : category === 'Food & Drink'
            ? 'date-night'
            : '';

        return {
          id: `dp-${idNum}`,
          title,
          merchant,
          neighborhood: 'Online USA',
          distanceMiles: 0.5,
          category,
          collection,
          badge,
          badgeType: badge === 'Flash Deal' ? 'flash' : sale <= 25 || badge === 'Gift Ready' ? 'green' : 'plum',
          isFlash: badge === 'Flash Deal',
          isTrending: i < 8,
          rating: Math.min(4.9, rating),
          reviewCount: reviews,
          boughtCount: bought,
          boughtLabel: `${Math.floor(bought / 100) * 100}+ bought`,
          promoEligible: true,
          image: catImages[category] || catImages['Goods'],
          highlights: [
            `Verified ${merchant} USA digital coupon redeemable at ${slug}.com and eligible US locations`,
            `Instant voucher code delivery inside My Vouchers right after checkout`,
            `Stackable savings with DealPulse member promo codes on eligible orders`
          ],
          finePrint: `Valid across the United States at ${merchant}. Redeem online via voucher code at checkout or present digital barcode in-store where accepted. 3-day unredeemed refund guarantee.`,
          options: [
            {
              label: `${merchant} Standard Savings Pass`,
              sublabel: `Instant USA coupon code • $${orig} value`,
              originalPrice: orig,
              salePrice: sale
            },
            {
              label: `${merchant} Double Value Bundle`,
              sublabel: `2x stackable savings pass • $${orig * 2} value`,
              originalPrice: orig * 2,
              salePrice: Math.max(sale + 5, Math.round(sale * 1.85))
            }
          ]
        };
      });
    })()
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

    const isOnlineUsa = deal.neighborhood === 'Online USA';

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

    const fallbackReviews = isOnlineUsa
      ? [
          {
            author: 'Hannah W.',
            date: '2 days ago',
            rating: 5,
            text: `Applied my ${deal.merchant} coupon code right at checkout and the discount worked immediately. Saved big on my order.`
          },
          {
            author: 'Chris B.',
            date: '6 days ago',
            rating: 5,
            text: `Instant voucher delivery for ${deal.merchant} USA—worked smoothly online with fast shipping.`
          }
        ]
      : [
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
      address: isOnlineUsa
        ? `${deal.merchant} USA — Online & Nationwide Participating Stores`
        : addressMap[deal.id] || `${deal.neighborhood}, ${cityLabel}`,
      hours: isOnlineUsa
        ? '24/7 Instant Online Code Redemption'
        : hoursByCat[deal.category] || 'Daily: 9:00 AM – 8:00 PM',
      overview: isOnlineUsa
        ? `Unlock verified savings at ${deal.merchant} across the United States. Receive your digital coupon immediately in My Vouchers and redeem online or at participating US locations with DealPulse's 3-day guarantee.`
        : `Enjoy a curated ${deal.category.toLowerCase()} experience at ${deal.merchant} in ${deal.neighborhood}. Every voucher includes verified local pricing, instant mobile confirmation, and flexible 3-day cancellation protection.`,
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
