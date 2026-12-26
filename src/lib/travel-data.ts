
const bali = "/images/destinations/bali.jpg";
const switzerland = "/images/destinations/swiss-alps.jpg";
const dubai = "/images/destinations/dubai.jpg";
const maldives = "/images/destinations/maldives.jpg";
const paris = "/images/destinations/paris.jpg";
const kerala = "/images/destinations/kerala.jpg";
const singapore = "/images/destinations/singapore.jpg";

export type Destination = {
  slug: string;
  name: string;
  country: string;
  category: 'Domestic' | 'International';
  image: string;
  subtitle: string;
  description: string;
  season: string;
  highlights: string[];
};

export const destinations: Destination[] = [
  {
    slug: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    category: 'International',
    image: bali,
    subtitle: 'A little paradise. A lot to discover.',
    description: 'Find your own rhythm among emerald rice terraces, ancient temples and sun-drenched beaches. Bali brings together a beautifully rich culture and the simple pleasure of slowing down.',
    season: 'April – October',
    highlights: ['Ubud rice terraces & artisan villages', 'Uluwatu Temple at sunset', 'Seminyak beaches & coastal dining', 'A Balinese cooking experience']
  },
  {
    slug: 'switzerland',
    name: 'Switzerland',
    country: 'Europe',
    category: 'International',
    image: switzerland,
    subtitle: 'Where every view takes your breath away.',
    description: 'Follow scenic railways through mountain valleys, wander lakeside towns and breathe in the crisp Alpine air. Switzerland is an invitation to take the scenic route.',
    season: 'May – September',
    highlights: ['Lucerne & its lakeside old town', 'Jungfrau region mountain excursion', 'Scenic Swiss rail journeys', 'Interlaken & Alpine villages']
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    category: 'International',
    image: dubai,
    subtitle: 'Remarkable skylines. Endless possibilities.',
    description: 'From the quiet beauty of the desert to a skyline that reaches for the extraordinary, Dubai blends ambitious architecture, thoughtful hospitality and unexpected adventures.',
    season: 'November – March',
    highlights: ['Burj Khalifa observation deck', 'Desert sunset & safari', 'Old Dubai & the Creek', 'Dubai Marina evening stroll']
  },
  {
    slug: 'maldives',
    name: 'Maldives',
    country: 'Indian Ocean',
    category: 'International',
    image: maldives,
    subtitle: 'Your escape to a quieter kind of beautiful.',
    description: 'Wake to clear turquoise water and let the days unfold at island pace. The Maldives is all about barefoot moments, colourful reefs and uninterrupted time together.',
    season: 'November – April',
    highlights: ['Island resort retreat', 'Guided reef snorkelling', 'Sunset cruise on the lagoon', 'Time to unwind by the ocean']
  },
  {
    slug: 'paris',
    name: 'Paris',
    country: 'France',
    category: 'International',
    image: paris,
    subtitle: 'A timeless love affair with the city.',
    description: 'Stroll along the Seine, find a favourite neighbourhood café and spend an afternoon among extraordinary art. Paris rewards curiosity in every arrondissement.',
    season: 'April – June & September – October',
    highlights: ['Eiffel Tower & Seine cruise', 'Louvre Museum highlights', 'Montmartre neighbourhood walk', 'Café culture & Parisian patisseries']
  },
  {
    slug: 'kerala',
    name: 'Kerala',
    country: 'India',
    category: 'Domestic',
    image: kerala,
    subtitle: 'Green landscapes. Golden moments.',
    description: 'Drift through palm-lined backwaters, explore misty tea plantations and savour the flavours of the Malabar coast. Kerala offers a wonderfully gentle change of pace.',
    season: 'September – March',
    highlights: ['Alleppey houseboat experience', 'Munnar tea gardens', 'Kochi heritage streets', 'Local cuisine & coastal villages']
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    country: 'Southeast Asia',
    category: 'International',
    image: singapore,
    subtitle: 'A world of discovery in one city.',
    description: 'Explore a city where lush gardens meet inventive architecture. From vibrant hawker centres to waterfront evenings, Singapore makes every day feel different.',
    season: 'February – April',
    highlights: ['Gardens by the Bay', 'Marina Bay waterfront', 'Sentosa Island experiences', 'Chinatown & local food trails']
  },
];

export type TourPackage = {
  slug: string;
  title: string;
  destination: string;
  days: number;
  nights: number;
  price: number;
  label: string;
  itinerary: { title: string; text: string }[];
};

export const packages: TourPackage[] = [
  {
    slug: 'bali-island-escape',
    title: 'The Bali Island Escape',
    destination: 'bali',
    days: 6,
    nights: 5,
    price: 45999,
    label: 'Culture & coast',
    itinerary: [
      { title: 'Arrive & settle into Ubud', text: 'Airport transfer and a relaxed evening in your selected hotel.' },
      { title: 'The heart of Bali', text: 'Discover rice terraces, local artisan villages and a temple visit over two days.' },
      { title: 'Coastal days', text: 'Head to Seminyak for beaches, a sunset visit to Uluwatu and a free day to explore.' },
      { title: 'Until next time', text: 'Breakfast and a transfer to the airport on day six.' }
    ]
  },
  {
    slug: 'swiss-alpine-discovery',
    title: 'Swiss Alpine Discovery',
    destination: 'switzerland',
    days: 8,
    nights: 7,
    price: 149999,
    label: 'Scenic & serene',
    itinerary: [
      { title: 'Welcome to Lucerne', text: 'Two nights exploring the lakeside city and nearby mountain scenery.' },
      { title: 'Into the Alps', text: 'Three nights in the Interlaken region with a scenic railway and mountain excursion.' },
      { title: 'Lakeside living', text: 'Two nights in a Swiss lakeside town with time for independent exploration.' },
      { title: 'Departure', text: 'Return rail connection to the airport on day eight.' }
    ]
  },
  {
    slug: 'maldives-barefoot-retreat',
    title: 'Maldives Barefoot Retreat',
    destination: 'maldives',
    days: 5,
    nights: 4,
    price: 89999,
    label: 'Romantic retreat',
    itinerary: [
      { title: 'Island arrival', text: 'Arrive in Malé and take the arranged transfer to your island resort.' },
      { title: 'Ocean days', text: 'Two days for reef snorkelling, swimming and unhurried island time.' },
      { title: 'Golden hour', text: 'A final relaxed day and a sunset cruise, subject to weather.' },
      { title: 'Homeward bound', text: 'Resort check-out and airport transfer on day five.' }
    ]
  },
  {
    slug: 'kerala-backwaters',
    title: 'Kerala, Naturally',
    destination: 'kerala',
    days: 6,
    nights: 5,
    price: 28999,
    label: 'Nature & discovery',
    itinerary: [
      { title: 'Hello, Kochi', text: 'Discover Fort Kochi and its heritage waterfront on your first day.' },
      { title: 'Munnar highlands', text: 'Two nights among tea plantations with a guided landscape tour.' },
      { title: 'The backwaters', text: 'Spend a night on a houseboat and another by the Alleppey waterfront.' },
      { title: 'Farewell Kerala', text: 'Breakfast and return transfer to Kochi on day six.' }
    ]
  },
  {
    slug: 'dubai-city-and-desert',
    title: 'Dubai: City & Desert',
    destination: 'dubai',
    days: 5,
    nights: 4,
    price: 54999,
    label: 'City & adventure',
    itinerary: [
      { title: 'Welcome to Dubai', text: 'Airport pick-up and time to enjoy the Marina.' },
      { title: 'City perspectives', text: 'Explore Downtown Dubai and Old Dubai over two days.' },
      { title: 'Desert adventure', text: 'An afternoon safari and evening in the desert.' },
      { title: 'Departure', text: 'A relaxed morning and airport transfer on day five.' }
    ]
  },
  {
    slug: 'paris-city-stories',
    title: 'Parisian City Stories',
    destination: 'paris',
    days: 6,
    nights: 5,
    price: 119999,
    label: 'Art & romance',
    itinerary: [
      { title: 'Bonjour, Paris', text: 'Arrival and a neighbourhood orientation walk.' },
      { title: 'The iconic city', text: 'Two days for the Eiffel Tower, Seine and Louvre highlights.' },
      { title: 'Your Paris', text: 'Explore Montmartre and enjoy a free day for cafés and shopping.' },
      { title: 'Au revoir', text: 'Airport transfer on day six.' }
    ]
  },
  {
    slug: 'singapore-city-garden',
    title: 'Singapore City & Garden',
    destination: 'singapore',
    days: 5,
    nights: 4,
    price: 64999,
    label: 'Family favourite',
    itinerary: [
      { title: 'A garden city welcome', text: 'Arrival transfer and an evening by Marina Bay.' },
      { title: 'Explore & discover', text: 'Gardens by the Bay and a day on Sentosa.' },
      { title: 'Local Singapore', text: 'Neighbourhood exploring and a local food trail.' },
      { title: 'Departure', text: 'Airport transfer on day five.' }
    ]
  },
];

export function destinationFor(slug: string) {
  return destinations.find(d => d.slug === slug);
}

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);

export function pageHead(title: string, description: string) {
  const full = `${title} | WanderWorld Travels`;

  return {
    meta: [
      { title: full },
      { name: 'description', content: description },
      { property: 'og:title', content: full },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' }
    ]
  };
}
