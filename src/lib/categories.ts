/**
 * Grant category taxonomy system.
 * Maps keywords, CFDA numbers, and agency names to standard categories.
 */

export interface Category {
  id: string;
  name: string;
  description: string;
  keywords: string[];
  icon: string;
}

/**
 * Standard grant categories used across all sources.
 */
export const GRANT_CATEGORIES: Category[] = [
  {
    id: "education",
    name: "Education",
    description: "K-12, higher education, STEM, literacy, vocational training",
    keywords: ["education", "school", "student", "teacher", "stem", "literacy", "college", "university", "training", "curriculum", "academic"],
    icon: "📚",
  },
  {
    id: "infrastructure",
    name: "Infrastructure",
    description: "Transportation, roads, bridges, water, broadband, energy",
    keywords: ["infrastructure", "transportation", "road", "bridge", "water", "sewer", "broadband", "energy", "utility", "construction", "highway"],
    icon: "🏗️",
  },
  {
    id: "public-safety",
    name: "Public Safety",
    description: "Fire, police, emergency services, disaster preparedness",
    keywords: ["public safety", "fire", "police", "emergency", "disaster", "first responder", "law enforcement", "safety", "rescue", "911", "homeland security"],
    icon: "🚒",
  },
  {
    id: "health",
    name: "Health & Human Services",
    description: "Public health, mental health, social services, food assistance",
    keywords: ["health", "medical", "hospital", "mental health", "social service", "food", "nutrition", "medicaid", "medicare", "substance abuse", "senior", "disability"],
    icon: "🏥",
  },
  {
    id: "arts-culture",
    name: "Arts & Culture",
    description: "Museums, libraries, arts programs, historic preservation",
    keywords: ["art", "culture", "museum", "library", "historic", "preservation", "music", "theater", "dance", "heritage", "creative"],
    icon: "🎨",
  },
  {
    id: "technology",
    name: "Technology & Innovation",
    description: "IT, cybersecurity, AI, digital equity, smart cities",
    keywords: ["technology", "IT", "cybersecurity", "digital", "software", "data", "innovation", "smart city", "broadband", "AI", "automation", "computer"],
    icon: "💻",
  },
  {
    id: "environment",
    name: "Environment & Conservation",
    description: "Climate, conservation, parks, clean energy, environmental justice",
    keywords: ["environment", "climate", "conservation", "park", "wildlife", "clean energy", "solar", "renewable", "green", "sustainability", "emission", "water quality"],
    icon: "🌱",
  },
  {
    id: "housing",
    name: "Housing & Community Development",
    description: "Affordable housing, community development, urban planning",
    keywords: ["housing", "community development", "affordable housing", "urban", "neighborhood", "home", "rental", "homeless", "redevelopment", "zoning"],
    icon: "🏘️",
  },
  {
    id: "economic-development",
    name: "Economic Development",
    description: "Small business, workforce development, entrepreneurship, jobs",
    keywords: ["economic", "workforce", "job", "employment", "small business", "entrepreneur", "workforce development", "trade", "commerce", "economy"],
    icon: "📈",
  },
  {
    id: "agriculture",
    name: "Agriculture & Food",
    description: "Farming, food security, rural development, conservation",
    keywords: ["agriculture", "farm", "food", "rural", "farmer", "crop", "livestock", "conservation", "usda", "forestry"],
    icon: "🌾",
  },
  {
    id: "transportation",
    name: "Transportation",
    description: "Public transit, roads, aviation, rail, maritime",
    keywords: ["transit", "bus", "rail", "airport", "highway", "road", "bridge", "transportation", "traffic", "pedestrian", "bicycle", "ev"],
    icon: "🚌",
  },
  {
    id: "community-services",
    name: "Community & Social Services",
    description: "Youth programs, family services, volunteerism, equity",
    keywords: ["community", "youth", "family", "volunteer", "equity", "social justice", "nonprofit", "faith", "neighborhood", "civic"],
    icon: "🤝",
  },
];

const CATEGORY_BY_ID = new Map(GRANT_CATEGORIES.map((c) => [c.id, c]));

/**
 * Classify a grant into one or more categories based on its title, description,
 * agency, and existing categories.
 */
export function classifyGrant(
  title: string,
  description: string,
  agency: string,
  existingCategories: string[],
): string[] {
  const text = [title, description, agency].join(" ").toLowerCase();
  const matched: string[] = [];

  for (const cat of GRANT_CATEGORIES) {
    for (const keyword of cat.keywords) {
      if (text.includes(keyword)) {
        matched.push(cat.id);
        break;
      }
    }
  }

  // Also incorporate any existing category labels
  for (const existing of existingCategories) {
    const lower = existing.toLowerCase();
    for (const cat of GRANT_CATEGORIES) {
      if (lower.includes(cat.name.toLowerCase()) || cat.keywords.some((k) => lower.includes(k))) {
        if (!matched.includes(cat.id)) matched.push(cat.id);
      }
    }
  }

  return matched.length > 0 ? matched : ["community-services"];
}

/**
 * Get category by ID.
 */
export function getCategory(id: string): Category | undefined {
  return CATEGORY_BY_ID.get(id);
}

/**
 * Get all categories.
 */
export function getAllCategories(): Category[] {
  return GRANT_CATEGORIES;
}