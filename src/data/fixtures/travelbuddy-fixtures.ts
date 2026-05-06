import type {
  AdminUser,
  Destination,
  DestinationTag,
  ProfileQuestion,
  TravelerProfile,
  TravelSuggestion
} from "@/schemas/travel";

export const adminUsers: AdminUser[] = [
  {
    id: "admin-elena",
    name: "Elena Park",
    email: "elena@travelbuddy.example",
    role: "admin",
    team: "Destination operations"
  }
];

export const destinationTags: DestinationTag[] = [
  {
    id: "tag-culture",
    name: "Culture",
    category: "interest",
    description: "Museums, heritage streets, architecture, and local traditions.",
    colorIntent: "primary",
    active: true,
    usageCount: 0
  },
  {
    id: "tag-food",
    name: "Food",
    category: "interest",
    description: "Markets, tasting routes, cooking classes, and local dining.",
    colorIntent: "accent",
    active: true,
    usageCount: 0
  },
  {
    id: "tag-beach",
    name: "Beach",
    category: "climate",
    description: "Coastline, swimming, surf, and warm shore days.",
    colorIntent: "info",
    active: true,
    usageCount: 0
  },
  {
    id: "tag-family-friendly",
    name: "Family friendly",
    category: "audience",
    description: "Easy logistics, safe pacing, and activities across ages.",
    colorIntent: "success",
    active: true,
    usageCount: 0
  },
  {
    id: "tag-boutique-stays",
    name: "Boutique stays",
    category: "accommodation",
    description: "Characterful hotels, design-led guesthouses, and small properties.",
    colorIntent: "secondary",
    active: true,
    usageCount: 0
  },
  {
    id: "tag-warm-weather",
    name: "Warm weather",
    category: "climate",
    description: "Reliable sun, light packing, and outdoor days.",
    colorIntent: "warning",
    active: true,
    usageCount: 0
  },
  {
    id: "tag-nature",
    name: "Nature",
    category: "interest",
    description: "Rainforest, trails, wildlife, gardens, and national parks.",
    colorIntent: "success",
    active: true,
    usageCount: 0
  },
  {
    id: "tag-romantic",
    name: "Romantic",
    category: "audience",
    description: "Couples-friendly routes, intimate stays, and scenic evenings.",
    colorIntent: "accent",
    active: true,
    usageCount: 0
  },
  {
    id: "tag-accessible-paths",
    name: "Accessible paths",
    category: "accessibility",
    description: "Lower-friction transit, step-light routes, and adaptable touring.",
    colorIntent: "info",
    active: true,
    usageCount: 0
  },
  {
    id: "tag-balanced-pace",
    name: "Balanced pace",
    category: "pace",
    description: "A measured mix of planned highlights and open time.",
    colorIntent: "muted",
    active: true,
    usageCount: 0
  },
  {
    id: "tag-spring",
    name: "Spring",
    category: "season",
    description: "Strong fit for March, April, or May departures.",
    colorIntent: "success",
    active: true,
    usageCount: 0
  },
  {
    id: "tag-adventure",
    name: "Adventure",
    category: "travel-style",
    description: "Active days, guided excursions, and high-energy activities.",
    colorIntent: "primary",
    active: true,
    usageCount: 0
  }
];

export const destinations: Destination[] = [
  {
    id: "dest-lisbon",
    name: "Lisbon",
    country: "Portugal",
    region: "Western Europe",
    summary: "Sunny, walkable city with food, viewpoints, tilework, and easy day trips.",
    description:
      "Lisbon works well for travelers who want a polished first European city with serious food, a relaxed pace, boutique hotels, and short train rides to beaches or palaces.",
    priceTier: "moderate",
    climate: "mild coastal",
    bestMonths: ["April", "May", "September", "October"],
    averageDailyBudget: 180,
    idealTripLengthDays: 7,
    imageLabel: "lisbon",
    status: "published",
    tagIds: ["tag-culture", "tag-food", "tag-boutique-stays", "tag-balanced-pace", "tag-accessible-paths"],
    highlights: [
      {
        id: "hl-lisbon-alfama",
        title: "Alfama walking route",
        description: "A step-light version of the old-quarter viewpoints with tram backup options.",
        day: 2,
        durationHours: 4
      },
      {
        id: "hl-lisbon-food",
        title: "Pastelaria tasting morning",
        description: "Three neighborhood bakeries, one market stop, and a local coffee briefing.",
        day: 3,
        durationHours: 3
      },
      {
        id: "hl-lisbon-sintra",
        title: "Sintra day trip",
        description: "Palaces, garden paths, and a driver-supported return before dinner.",
        day: 5,
        durationHours: 8
      }
    ],
    idealTraveler: "Couples or solo travelers who want walkable culture, food, and boutique stays without premium pricing.",
    sampleItinerary: [
      "Arrive and settle near Chiado.",
      "Walk Alfama with viewpoint stops.",
      "Taste pastries and seafood in local markets.",
      "Take a Sintra day trip with garden time.",
      "Use the final day for Belem and riverfront dining."
    ],
    adminNotes: "High-performing match for culture and food travelers from large origin cities.",
    createdAt: "2026-03-02T10:00:00.000Z",
    updatedAt: "2026-04-12T11:00:00.000Z"
  },
  {
    id: "dest-costa-rica-family",
    name: "Costa Rica Family Nature Route",
    country: "Costa Rica",
    region: "Central America",
    summary: "Rainforest, beaches, wildlife, and comfortable family-friendly logistics.",
    description:
      "A reliable warm-weather family route that pairs rainforest lodges, low-stress transfers, wildlife guides, and beach days with flexible daily pacing.",
    priceTier: "flexible",
    climate: "warm tropical",
    bestMonths: ["December", "January", "February", "March"],
    averageDailyBudget: 240,
    idealTripLengthDays: 10,
    imageLabel: "costa-rica",
    status: "published",
    tagIds: ["tag-beach", "tag-family-friendly", "tag-warm-weather", "tag-nature", "tag-adventure"],
    highlights: [
      {
        id: "hl-cr-arenal",
        title: "Arenal rainforest lodge",
        description: "Volcano views, hot springs, and family-ready guide options.",
        day: 2,
        durationHours: 5
      },
      {
        id: "hl-cr-manuel",
        title: "Manuel Antonio beach day",
        description: "Calm beach time with optional wildlife trail support.",
        day: 6,
        durationHours: 6
      },
      {
        id: "hl-cr-night",
        title: "Wildlife night walk",
        description: "Guided outing with frogs, insects, and nocturnal forest sounds.",
        day: 4,
        durationHours: 2
      }
    ],
    idealTraveler: "Families or small groups who want nature, wildlife, and warm beaches with straightforward transfers.",
    sampleItinerary: [
      "Land in San Jose and transfer to Arenal.",
      "Split days between rainforest walks and hot springs.",
      "Move to the Pacific coast for beach and wildlife.",
      "Add one guided activity, then leave free time for rest."
    ],
    adminNotes: "Strong coverage for family, warm-weather, and nature demand.",
    createdAt: "2026-03-04T10:00:00.000Z",
    updatedAt: "2026-04-08T11:00:00.000Z"
  },
  {
    id: "dest-kyoto-slow-culture",
    name: "Kyoto Slow Culture Week",
    country: "Japan",
    region: "East Asia",
    summary: "Temples, gardens, tea houses, quiet neighborhoods, and refined food experiences.",
    description:
      "Kyoto is best for travelers who value slow mornings, deep craft, temples, gardens, and excellent food. The route keeps logistics light and reserves popular sights at better hours.",
    priceTier: "premium",
    climate: "seasonal",
    bestMonths: ["March", "April", "November"],
    averageDailyBudget: 260,
    idealTripLengthDays: 8,
    imageLabel: "kyoto",
    status: "draft",
    tagIds: ["tag-culture", "tag-food", "tag-boutique-stays", "tag-balanced-pace", "tag-spring"],
    highlights: [
      {
        id: "hl-kyoto-walk",
        title: "Northern Higashiyama walk",
        description: "A garden-heavy path with cafe breaks and transit options.",
        day: 2,
        durationHours: 5
      },
      {
        id: "hl-kyoto-tea",
        title: "Tea ceremony booking",
        description: "Private session focused on etiquette, ceramics, and seasonal sweets.",
        day: 3,
        durationHours: 2
      },
      {
        id: "hl-kyoto-market",
        title: "Nishiki Market tasting route",
        description: "Curated food stops timed before the midday peak.",
        day: 4,
        durationHours: 3
      }
    ],
    idealTraveler: "Culture-first travelers with premium budgets who want slower days and careful food planning.",
    sampleItinerary: [
      "Arrive by rail and stay near a calm transit line.",
      "Visit northern temples early.",
      "Book a tea ceremony and garden afternoon.",
      "Reserve one day for Arashiyama at a slower pace."
    ],
    adminNotes: "Draft needs one more accessibility tag review before publishing.",
    createdAt: "2026-03-11T10:00:00.000Z",
    updatedAt: "2026-04-18T11:00:00.000Z"
  },
  {
    id: "dest-marrakech",
    name: "Marrakech Design & Markets",
    country: "Morocco",
    region: "North Africa",
    summary: "Riads, craft markets, rooftop dinners, gardens, and compact cultural touring.",
    description:
      "Marrakech offers a sensory culture route with strong design hotels, private market guidance, garden time, and optional desert-edge excursions.",
    priceTier: "moderate",
    climate: "warm dry",
    bestMonths: ["March", "April", "October", "November"],
    averageDailyBudget: 170,
    idealTripLengthDays: 6,
    imageLabel: "marrakech",
    status: "published",
    tagIds: ["tag-culture", "tag-food", "tag-boutique-stays", "tag-warm-weather", "tag-romantic"],
    highlights: [
      {
        id: "hl-marrakech-medina",
        title: "Private medina craft route",
        description: "A guided market path focused on ceramics, textiles, and low-pressure shopping.",
        day: 2,
        durationHours: 4
      },
      {
        id: "hl-marrakech-garden",
        title: "Majorelle and design afternoon",
        description: "Garden visit paired with nearby museum and cafe reservations.",
        day: 3,
        durationHours: 4
      },
      {
        id: "hl-marrakech-rooftop",
        title: "Rooftop dinner circuit",
        description: "Two reservations that show both classic and modern Moroccan cooking.",
        day: 4,
        durationHours: 3
      }
    ],
    idealTraveler: "Design-minded travelers who want culture, food, and boutique riads in a compact trip.",
    sampleItinerary: [
      "Check into a quiet riad inside the medina.",
      "Explore craft markets with a private guide.",
      "Pair gardens with rooftop dinners.",
      "Add an Atlas foothills day if the pace feels right."
    ],
    adminNotes: "Good answer to moderate-budget culture demand outside Europe.",
    createdAt: "2026-03-16T10:00:00.000Z",
    updatedAt: "2026-04-16T11:00:00.000Z"
  },
  {
    id: "dest-vancouver-island",
    name: "Vancouver Island Wild Coast",
    country: "Canada",
    region: "North America",
    summary: "Coastal lodges, forests, wildlife watching, cold-water beaches, and calm road-trip days.",
    description:
      "A nature-heavy route for travelers who prefer cool air, forest walks, whale watching, and scenic drives with downtime built in.",
    priceTier: "flexible",
    climate: "cool coastal",
    bestMonths: ["June", "July", "August", "September"],
    averageDailyBudget: 230,
    idealTripLengthDays: 9,
    imageLabel: "vancouver-island",
    status: "published",
    tagIds: ["tag-nature", "tag-adventure", "tag-balanced-pace", "tag-accessible-paths", "tag-family-friendly"],
    highlights: [
      {
        id: "hl-vi-tofino",
        title: "Tofino coastal lodge",
        description: "Oceanfront base for beach walks, cafes, and guided wildlife viewing.",
        day: 3,
        durationHours: 5
      },
      {
        id: "hl-vi-forest",
        title: "Old-growth forest walk",
        description: "Accessible boardwalk sections with optional longer trails.",
        day: 4,
        durationHours: 3
      },
      {
        id: "hl-vi-whales",
        title: "Whale watching window",
        description: "Flexible day held for weather and marine conditions.",
        day: 6,
        durationHours: 4
      }
    ],
    idealTraveler: "Nature travelers, families, and couples who want wildlife and quiet landscapes over nightlife.",
    sampleItinerary: [
      "Start in Victoria and recover from travel.",
      "Drive slowly toward Tofino with forest stops.",
      "Hold flexible days for whale watching and beach walks.",
      "Return by scenic route with one final lodge night."
    ],
    adminNotes: "Useful for accessibility-fit explanations because of boardwalk options.",
    createdAt: "2026-03-20T10:00:00.000Z",
    updatedAt: "2026-04-22T11:00:00.000Z"
  },
  {
    id: "dest-sicily",
    name: "Sicily Food Coast",
    country: "Italy",
    region: "Southern Europe",
    summary: "Markets, coastal towns, ancient sites, cooking days, and warm shoulder-season travel.",
    description:
      "Sicily gives food-led travelers a sunny route with markets, small hotels, beach time, and ancient sites without requiring a packed daily schedule.",
    priceTier: "moderate",
    climate: "warm mediterranean",
    bestMonths: ["May", "June", "September", "October"],
    averageDailyBudget: 190,
    idealTripLengthDays: 8,
    imageLabel: "sicily",
    status: "published",
    tagIds: ["tag-culture", "tag-food", "tag-beach", "tag-warm-weather", "tag-balanced-pace"],
    highlights: [
      {
        id: "hl-sicily-palermo",
        title: "Palermo market morning",
        description: "Guided tastings through Ballaro and Capo with light historical context.",
        day: 2,
        durationHours: 4
      },
      {
        id: "hl-sicily-coast",
        title: "Cefalu coastal day",
        description: "Beach time, cathedral visit, and early dinner by the water.",
        day: 5,
        durationHours: 7
      },
      {
        id: "hl-sicily-cooking",
        title: "Farm cooking class",
        description: "Hands-on lunch using citrus, pistachios, and market produce.",
        day: 6,
        durationHours: 5
      }
    ],
    idealTraveler: "Food and culture travelers who want warmth, markets, and a relaxed coastal rhythm.",
    sampleItinerary: [
      "Arrive in Palermo and stay near the old center.",
      "Taste markets before a quieter museum afternoon.",
      "Move along the coast for beach and ruins.",
      "End with a cooking day and flexible final morning."
    ],
    adminNotes: "Strong bridge between food, warm climate, and moderate budget.",
    createdAt: "2026-03-26T10:00:00.000Z",
    updatedAt: "2026-04-24T11:00:00.000Z"
  }
];

export const travelerProfiles: TravelerProfile[] = [
  {
    id: "traveler-current",
    name: "Avery Lane",
    email: "avery@example.com",
    role: "traveler",
    originCity: "Chicago",
    desiredRegions: ["Western Europe"],
    dateWindow: {
      start: "2026-09-10",
      end: "2026-09-24"
    },
    tripDurationDays: 8,
    partySize: 2,
    budgetTier: "moderate",
    travelStyles: ["culture", "food"],
    interests: ["local markets", "architecture", "boutique hotels"],
    climatePreference: "mild",
    pace: "balanced",
    accommodationStyle: "boutique hotels",
    accessibilityNeeds: "",
    dietaryNotes: "",
    travelConstraints: "",
    flexibilityLevel: "can shift a few days",
    profileCompleteness: 58,
    savedDestinationIds: [],
    updatedAt: "2026-04-30T12:00:00.000Z"
  },
  {
    id: "traveler-maya",
    name: "Maya Costa",
    email: "maya@example.com",
    role: "traveler",
    originCity: "Sao Paulo",
    desiredRegions: ["Western Europe", "Southern Europe"],
    dateWindow: {
      start: "2026-09-04",
      end: "2026-09-18"
    },
    tripDurationDays: 9,
    partySize: 2,
    budgetTier: "moderate",
    travelStyles: ["culture", "food", "walkable cities"],
    interests: ["local markets", "architecture", "boutique hotels"],
    climatePreference: "mild",
    pace: "balanced",
    accommodationStyle: "boutique hotels",
    accessibilityNeeds: "Avoid long stair-heavy days.",
    dietaryNotes: "Pescatarian friendly options.",
    travelConstraints: "Prefers one hotel base when possible.",
    flexibilityLevel: "can shift a few days",
    profileCompleteness: 92,
    savedDestinationIds: ["dest-lisbon"],
    updatedAt: "2026-04-25T09:00:00.000Z"
  },
  {
    id: "traveler-noah",
    name: "Noah Reed",
    email: "noah@example.com",
    role: "traveler",
    originCity: "Austin",
    desiredRegions: ["Central America", "North America"],
    dateWindow: {
      start: "2026-12-20",
      end: "2027-01-05"
    },
    tripDurationDays: 12,
    partySize: 4,
    budgetTier: "flexible",
    travelStyles: ["family", "nature", "easy logistics"],
    interests: ["beaches", "wildlife", "direct flights"],
    climatePreference: "warm",
    pace: "relaxed",
    accommodationStyle: "family resorts",
    accessibilityNeeds: "Kid-friendly pacing and short transfers.",
    dietaryNotes: "Nut allergy for one child.",
    travelConstraints: "School break only.",
    flexibilityLevel: "fixed dates",
    profileCompleteness: 76,
    savedDestinationIds: ["dest-costa-rica-family"],
    updatedAt: "2026-04-27T09:00:00.000Z"
  }
];

export const travelSuggestions: TravelSuggestion[] = [
  {
    id: "suggestion-maya-lisbon",
    travelerProfileId: "traveler-maya",
    destinationId: "dest-lisbon",
    rank: 1,
    matchScore: 94,
    matchReasons: [
      "Lisbon overlaps with Maya's culture, food, and walkable city preferences.",
      "The moderate daily budget lines up with her desired spend.",
      "September is one of Lisbon's strongest shoulder-season windows."
    ],
    budgetFit: "Strong fit for a moderate daily spend.",
    seasonFit: "Best months include September.",
    styleFit: "Culture, food, boutique stays, and balanced pace.",
    accessibilityFit: "Several routes can avoid long stair-heavy segments.",
    recommendedTripLengthDays: 7,
    generatedAt: "2026-04-27T12:00:00.000Z"
  },
  {
    id: "suggestion-noah-costa-rica",
    travelerProfileId: "traveler-noah",
    destinationId: "dest-costa-rica-family",
    rank: 1,
    matchScore: 91,
    matchReasons: [
      "The route is built for families that want nature and beaches.",
      "Noah's December dates land inside the strongest warm-weather window.",
      "Flexible budget and lodge logistics match the destination profile."
    ],
    budgetFit: "Strong fit for a flexible family budget.",
    seasonFit: "December through March is the best travel window.",
    styleFit: "Family, nature, warm weather, and easy logistics.",
    accessibilityFit: "Transfers and activity pacing can be adapted for children.",
    recommendedTripLengthDays: 10,
    generatedAt: "2026-04-27T12:00:00.000Z"
  }
];

export const profileQuestions: ProfileQuestion[] = [
  {
    id: "question-origin",
    section: "Trip basics",
    label: "Where are you starting from?",
    helperText: "Origin helps estimate realistic routing and pace.",
    field: "originCity"
  },
  {
    id: "question-dates",
    section: "Trip basics",
    label: "What date window are you considering?",
    helperText: "TravelBuddy compares your dates with each destination's strongest months.",
    field: "dateWindow"
  },
  {
    id: "question-budget",
    section: "Budget and comfort",
    label: "What budget tier feels right?",
    helperText: "Budget fit is part of the match score, not an upsell.",
    field: "budgetTier"
  },
  {
    id: "question-styles",
    section: "Travel personality",
    label: "Which trip styles sound like you?",
    helperText: "Choose a few styles so recommendations stay explainable.",
    field: "travelStyles"
  },
  {
    id: "question-practical",
    section: "Practical needs",
    label: "Any accessibility, dietary, or schedule notes?",
    helperText: "These notes help flag routes that need extra planning care.",
    field: "accessibilityNeeds"
  }
];
