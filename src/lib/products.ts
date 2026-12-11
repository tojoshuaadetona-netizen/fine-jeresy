export type Category = "men" | "women";
export type ProductType = "country" | "club";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  imageColor: string;
  image?: string;
  badge?: string;
  type: ProductType;
  group: string;
  league?: string;
  country?: string;
}

export interface League {
  id: string;
  name: string;
  country: string;
  clubs: string[];
}

/** Top 7 leagues */
export const LEAGUES: League[] = [
  {
    id: "premier-league",
    name: "Premier League",
    country: "England",
    clubs: [
      "Manchester United",
      "Manchester City",
      "Liverpool",
      "Chelsea",
      "Arsenal",
      "Tottenham Hotspur",
    ],
  },
  {
    id: "la-liga",
    name: "La Liga",
    country: "Spain",
    clubs: ["Real Madrid", "Barcelona", "Atletico Madrid", "Sevilla"],
  },
  {
    id: "serie-a",
    name: "Serie A",
    country: "Italy",
    clubs: ["Juventus", "Inter Milan", "AC Milan", "Napoli"],
  },
  {
    id: "bundesliga",
    name: "Bundesliga",
    country: "Germany",
    clubs: [
      "Bayern Munich",
      "Borussia Dortmund",
      "RB Leipzig",
      "Bayer Leverkusen",
    ],
  },
  {
    id: "ligue-1",
    name: "Ligue 1",
    country: "France",
    clubs: ["Paris Saint-Germain", "Marseille", "Lyon", "Monaco"],
  },
  {
    id: "eredivisie",
    name: "Eredivisie",
    country: "Netherlands",
    clubs: ["Ajax", "PSV Eindhoven", "Feyenoord"],
  },
  {
    id: "primeira-liga",
    name: "Primeira Liga",
    country: "Portugal",
    clubs: ["Benfica", "Porto", "Sporting CP"],
  },
];

export const COUNTRIES: string[] = [
  "Nigeria",
  "Brazil",
  "Argentina",
  "France",
  "England",
  "Germany",
  "Spain",
  "Portugal",
];

/** Flat club name list */
export const clubs: string[] = LEAGUES.flatMap((l) => l.clubs);
/** Alias for selects */
export const countries: string[] = COUNTRIES;

// ---------- Country products ----------
export const countryProducts: Product[] = [
  {
    id: "ng-m-home",
    name: "Nigeria Home 24/25",
    category: "men",
    price: 18500,
    imageColor: "from-green-600 to-green-800",
    image: "/jerseys/nigeria-home-men.jpg",
    badge: "New",
    type: "country",
    group: "Nigeria",
    country: "Nigeria",
  },
  {
    id: "ng-w-home",
    name: "Nigeria Home Women",
    category: "women",
    price: 17500,
    imageColor: "from-green-500 to-emerald-700",
    image: "/jerseys/nigeria-home-women.jpg",
    type: "country",
    group: "Nigeria",
    country: "Nigeria",
  },
  {
    id: "ng-m-away",
    name: "Nigeria Away",
    category: "men",
    price: 18000,
    imageColor: "from-white to-gray-200",
    image: "/jerseys/nigeria-away-men.jpg",
    type: "country",
    group: "Nigeria",
    country: "Nigeria",
  },
  {
    id: "br-m-home",
    name: "Brazil Home 24/25",
    category: "men",
    price: 22000,
    imageColor: "from-yellow-400 to-green-600",
    image: "/jerseys/brazil-home-men.jpg",
    badge: "Popular",
    type: "country",
    group: "Brazil",
    country: "Brazil",
  },
  {
    id: "br-w-home",
    name: "Brazil Home Women",
    category: "women",
    price: 21000,
    imageColor: "from-yellow-300 to-green-500",
    image: "/jerseys/brazil-home-women.jpg",
    type: "country",
    group: "Brazil",
    country: "Brazil",
  },
  {
    id: "ar-m-home",
    name: "Argentina Home",
    category: "men",
    price: 24000,
    imageColor: "from-sky-400 to-blue-700",
    image: "/jerseys/argentina-home-men.jpg",
    badge: "Hot",
    type: "country",
    group: "Argentina",
    country: "Argentina",
  },
  {
    id: "ar-w-home",
    name: "Argentina Women",
    category: "women",
    price: 23000,
    imageColor: "from-sky-300 to-blue-600",
    image: "/jerseys/argentina-home-women.jpg",
    type: "country",
    group: "Argentina",
    country: "Argentina",
  },
  {
    id: "fr-m-home",
    name: "France Home",
    category: "men",
    price: 21000,
    imageColor: "from-blue-700 to-blue-900",
    image: "/jerseys/france-home-men.jpg",
    type: "country",
    group: "France",
    country: "France",
  },
  {
    id: "fr-w-home",
    name: "France Women",
    category: "women",
    price: 20000,
    imageColor: "from-blue-600 to-indigo-800",
    image: "/jerseys/france-home-women.jpg",
    type: "country",
    group: "France",
    country: "France",
  },
  {
    id: "en-m-home",
    name: "England Home",
    category: "men",
    price: 19500,
    imageColor: "from-white to-red-600",
    image: "/jerseys/england-home-men.jpg",
    type: "country",
    group: "England",
    country: "England",
  },
  {
    id: "en-w-home",
    name: "England Women",
    category: "women",
    price: 19000,
    imageColor: "from-red-500 to-white",
    image: "/jerseys/england-home-women.jpg",
    type: "country",
    group: "England",
    country: "England",
  },
  {
    id: "de-m-home",
    name: "Germany Home",
    category: "men",
    price: 20500,
    imageColor: "from-white to-black",
    image: "/jerseys/germany-home-men.jpg",
    type: "country",
    group: "Germany",
    country: "Germany",
  },
  {
    id: "de-w-home",
    name: "Germany Women",
    category: "women",
    price: 19500,
    imageColor: "from-gray-100 to-black",
    image: "/jerseys/germany-home-women.jpg",
    type: "country",
    group: "Germany",
    country: "Germany",
  },
  {
    id: "es-m-home",
    name: "Spain Home",
    category: "men",
    price: 20000,
    imageColor: "from-red-600 to-yellow-400",
    image: "/jerseys/spain-home-men.jpg",
    type: "country",
    group: "Spain",
    country: "Spain",
  },
  {
    id: "es-w-home",
    name: "Spain Women",
    category: "women",
    price: 19000,
    imageColor: "from-red-500 to-yellow-300",
    image: "/jerseys/spain-home-women.jpg",
    type: "country",
    group: "Spain",
    country: "Spain",
  },
  {
    id: "pt-m-home",
    name: "Portugal Home",
    category: "men",
    price: 20000,
    imageColor: "from-red-700 to-green-700",
    image: "/jerseys/portugal-home-men.jpg",
    type: "country",
    group: "Portugal",
    country: "Portugal",
  },
  {
    id: "pt-w-home",
    name: "Portugal Women",
    category: "women",
    price: 19000,
    imageColor: "from-red-600 to-green-600",
    image: "/jerseys/portugal-home-women.jpg",
    type: "country",
    group: "Portugal",
    country: "Portugal",
  },
];

// ---------- Club products (explicit, stable) ----------
function makeClubPair(
  idBase: string,
  club: string,
  league: string,
  color: string,
  menPrice: number,
  womenPrice: number,
  imageBase: string,
  badge?: string
): Product[] {
  return [
    {
      id: `${idBase}-m`,
      name: `${club} Home 24/25`,
      category: "men",
      price: menPrice,
      imageColor: color,
      image: `/jerseys/${imageBase}-men.jpg`,
      badge,
      type: "club",
      group: club,
      league,
    },
    {
      id: `${idBase}-w`,
      name: `${club} Women`,
      category: "women",
      price: womenPrice,
      imageColor: color,
      image: `/jerseys/${imageBase}-women.jpg`,
      type: "club",
      group: club,
      league,
    },
  ];
}

export const clubProducts: Product[] = [
  // Premier League
  ...makeClubPair("mu", "Manchester United", "Premier League", "from-red-600 to-red-900", 28000, 26500, "manutd-home", "Best Seller"),
  ...makeClubPair("mc", "Manchester City", "Premier League", "from-sky-400 to-blue-700", 27500, 26000, "mancity-home"),
  ...makeClubPair("liv", "Liverpool", "Premier League", "from-red-700 to-red-950", 27500, 26000, "liverpool-home"),
  ...makeClubPair("che", "Chelsea", "Premier League", "from-blue-600 to-blue-900", 27000, 25500, "chelsea-home"),
  ...makeClubPair("ars", "Arsenal", "Premier League", "from-red-600 to-white", 27000, 25500, "arsenal-home"),
  ...makeClubPair("tot", "Tottenham Hotspur", "Premier League", "from-white to-slate-800", 26500, 25000, "spurs-home"),
  // La Liga
  ...makeClubPair("rm", "Real Madrid", "La Liga", "from-white to-gray-300", 32000, 30000, "realmadrid-home", "Premium"),
  ...makeClubPair("bar", "Barcelona", "La Liga", "from-blue-700 via-red-600 to-yellow-400", 30000, 28500, "barcelona-home"),
  ...makeClubPair("atm", "Atletico Madrid", "La Liga", "from-red-600 to-white", 27000, 25500, "atletico-home"),
  ...makeClubPair("sev", "Sevilla", "La Liga", "from-white to-red-700", 25000, 23500, "sevilla-home"),
  // Serie A
  ...makeClubPair("juv", "Juventus", "Serie A", "from-black to-white", 28000, 26500, "juventus-home"),
  ...makeClubPair("inter", "Inter Milan", "Serie A", "from-blue-900 to-black", 27500, 26000, "inter-home"),
  ...makeClubPair("acm", "AC Milan", "Serie A", "from-red-700 to-black", 27500, 26000, "acmilan-home"),
  ...makeClubPair("nap", "Napoli", "Serie A", "from-sky-500 to-blue-800", 26000, 24500, "napoli-home"),
  // Bundesliga
  ...makeClubPair("bay", "Bayern Munich", "Bundesliga", "from-red-600 to-white", 29000, 27500, "bayern-home"),
  ...makeClubPair("bvb", "Borussia Dortmund", "Bundesliga", "from-yellow-400 to-black", 27000, 25500, "dortmund-home"),
  ...makeClubPair("rbl", "RB Leipzig", "Bundesliga", "from-red-500 to-white", 25000, 23500, "leipzig-home"),
  ...makeClubPair("b04", "Bayer Leverkusen", "Bundesliga", "from-red-600 to-black", 25000, 23500, "leverkusen-home"),
  // Ligue 1
  ...makeClubPair("psg", "Paris Saint-Germain", "Ligue 1", "from-blue-900 via-red-600 to-blue-900", 31000, 29500, "psg-home", "Limited"),
  ...makeClubPair("om", "Marseille", "Ligue 1", "from-sky-400 to-white", 25000, 23500, "marseille-home"),
  ...makeClubPair("ol", "Lyon", "Ligue 1", "from-white to-red-600", 24500, 23000, "lyon-home"),
  ...makeClubPair("asm", "Monaco", "Ligue 1", "from-red-600 to-white", 24500, 23000, "monaco-home"),
  // Eredivisie
  ...makeClubPair("ajax", "Ajax", "Eredivisie", "from-red-600 to-white", 24000, 22500, "ajax-home"),
  ...makeClubPair("psv", "PSV Eindhoven", "Eredivisie", "from-red-600 to-white", 23500, 22000, "psv-home"),
  ...makeClubPair("fey", "Feyenoord", "Eredivisie", "from-red-700 to-white", 23000, 21500, "feyenoord-home"),
  // Primeira Liga
  ...makeClubPair("ben", "Benfica", "Primeira Liga", "from-red-700 to-white", 24000, 22500, "benfica-home"),
  ...makeClubPair("por", "Porto", "Primeira Liga", "from-blue-700 to-white", 24000, 22500, "porto-home"),
  ...makeClubPair("scp", "Sporting CP", "Primeira Liga", "from-green-600 to-white", 23500, 22000, "sporting-home"),
];

// ---------- Helpers ----------
export function getAllProducts(): Product[] {
  return [...countryProducts, ...clubProducts];
}

export function getProductById(id: string): Product | undefined {
  return getAllProducts().find((p) => p.id === id);
}

export function getCountryProducts(country?: string): Product[] {
  if (!country) return countryProducts;
  const key = country.toLowerCase();
  return countryProducts.filter(
    (p) =>
      (p.country && p.country.toLowerCase() === key) ||
      p.group.toLowerCase() === key
  );
}

export function getClubProducts(filters?: {
  league?: string;
  club?: string;
}): Product[] {
  let list = [...clubProducts];
  if (filters?.league) {
    const key = filters.league.toLowerCase().replace(/-/g, " ");
    list = list.filter((p) => {
      if (!p.league) return false;
      const leagueName = p.league.toLowerCase();
      const leagueId = p.league.toLowerCase().replace(/\s+/g, "-");
      return (
        leagueName === key ||
        leagueId === filters.league!.toLowerCase() ||
        leagueName === filters.league!.toLowerCase()
      );
    });
  }
  if (filters?.club) {
    const key = filters.club.toLowerCase().replace(/-/g, " ");
    list = list.filter((p) => p.group.toLowerCase() === key);
  }
  return list;
}

export function getLeagueById(id: string): League | undefined {
  const key = id.toLowerCase();
  return LEAGUES.find(
    (l) => l.id === key || l.name.toLowerCase() === key
  );
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return getAllProducts().filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.group.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q) ||
      (p.league ? p.league.toLowerCase().includes(q) : false) ||
      (p.country ? p.country.toLowerCase().includes(q) : false)
  );
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(amount);
}