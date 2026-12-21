export type CravingCategory = 'All' | 'Burgers' | 'Noodles' | 'Cafe' | 'Street Food' | 'Dessert';

export type BudgetFilter = 'All' | 'Budget' | 'Mid-Range' | 'Treat';

export interface CulinarySpot {
  id: string;
  name: string;
  category: Exclude<CravingCategory, 'All'>;
  area: string;
  priceLabel: string;
  budgetTier: Exclude<BudgetFilter, 'All'>;
  rating: number;
  reviewCount: number;
  distance: string;
  image: string;
  imageAlt: string;
  shortNote: string;
  dealText: string;
  communityTip: string;
  authorName: string;
  hours: string;
  accentColor: 'yellow' | 'orange' | 'cream';
}

export const ASSETS = {
  burger: '/src/assets/images/hero_smash_burger_1797833354828.jpg',
  ramen: '/src/assets/images/food_ramen_noodles_1797833355455.jpg',
  coffee: '/src/assets/images/food_iced_coffee_1797833355801.jpg',
  snacks: '/src/assets/images/food_street_snacks_1797833353773.jpg',
  croffle: '/src/assets/images/food_dessert_croffle_1797833356052.jpg',
  friends: '/src/assets/images/about_friends_dining_1797833355992.jpg',
} as const;

export const CRAVING_CATEGORIES: CravingCategory[] = [
  'All',
  'Burgers',
  'Noodles',
  'Cafe',
  'Street Food',
  'Dessert',
];

export const BUDGET_FILTERS: {value: BudgetFilter; label: string}[] = [
  {value: 'All', label: 'Any Budget'},
  {value: 'Budget', label: 'Under $8'},
  {value: 'Mid-Range', label: '$8 – $15'},
  {value: 'Treat', label: 'Treat Yourself'},
];

export const CULINARY_SPOTS: CulinarySpot[] = [
  {
    id: 'golden-smash',
    name: 'Golden Grill Smash',
    category: 'Burgers',
    area: 'Central District',
    priceLabel: '$9',
    budgetTier: 'Mid-Range',
    rating: 4.8,
    reviewCount: 214,
    distance: '0.6 km',
    image: ASSETS.burger,
    imageAlt: 'Double smash burger with melted cheddar and toasted brioche bun',
    shortNote: 'Crispy-edged double smash patties with caramelized onions on warm sesame brioche.',
    dealText: '15% off combo meal on weekday afternoons',
    communityTip: 'Ask for extra house pickle sauce on the side — total game changer.',
    authorName: 'Dina K.',
    hours: '11:00 AM – 10:30 PM',
    accentColor: 'yellow',
  },
  {
    id: 'broth-corner',
    name: 'Chili Broth Corner',
    category: 'Noodles',
    area: 'Campus Strip',
    priceLabel: '$6',
    budgetTier: 'Budget',
    rating: 4.9,
    reviewCount: 342,
    distance: '0.4 km',
    image: ASSETS.ramen,
    imageAlt: 'Rich golden spicy ramen bowl with soft-boiled egg and scallions',
    shortNote: 'Rich golden broth with jammy soft-boiled egg, springy noodles, and aromatic chili oil.',
    dealText: 'Free iced barley tea with any large bowl',
    communityTip: 'Late-evening spot right behind the bookstore. Arrive before 7 PM for quick seats.',
    authorName: 'Raka P.',
    hours: '12:00 PM – 11:00 PM',
    accentColor: 'orange',
  },
  {
    id: 'sunny-roast',
    name: 'Sunny Drip Cafe',
    category: 'Cafe',
    area: 'Art Quarter',
    priceLabel: '$5',
    budgetTier: 'Budget',
    rating: 4.7,
    reviewCount: 186,
    distance: '0.9 km',
    image: ASSETS.coffee,
    imageAlt: 'Iced caramel latte beside a flaky golden butter croissant',
    shortNote: 'Creamy iced caramel oat lattes paired with warm flaky croissants and sunlit study tables.',
    dealText: 'Buy 1 latte, get a croissant at half price before noon',
    communityTip: 'Bright window seats with outlets on the second floor make it great for group hangouts.',
    authorName: 'Nadia M.',
    hours: '8:00 AM – 9:00 PM',
    accentColor: 'cream',
  },
  {
    id: 'crunch-alley',
    name: 'Crunch Alley Bites',
    category: 'Street Food',
    area: 'Night Market Lane',
    priceLabel: '$4',
    budgetTier: 'Budget',
    rating: 4.8,
    reviewCount: 419,
    distance: '0.3 km',
    image: ASSETS.snacks,
    imageAlt: 'Golden seasoned fries and crunchy glazed chicken bites with spicy mayo',
    shortNote: 'Double-fried seasoned fries and crunchy glazed chicken bites with zesty spicy mayo.',
    dealText: 'Shareable snack box bundle for two',
    communityTip: 'Order the sweet-spicy glaze mixed with extra sesame and share fries with friends.',
    authorName: 'Bima S.',
    hours: '4:00 PM – 12:00 AM',
    accentColor: 'orange',
  },
  {
    id: 'honey-croffle',
    name: 'Zest & Croffle Bar',
    category: 'Dessert',
    area: 'Riverside Walk',
    priceLabel: '$12',
    budgetTier: 'Treat',
    rating: 4.9,
    reviewCount: 158,
    distance: '1.1 km',
    image: ASSETS.croffle,
    imageAlt: 'Caramelized croffle waffles topped with fresh mango slices and honey drizzle',
    shortNote: 'Caramelized golden croffles layered with whipped vanilla cream, ripe mango, and wild honey.',
    dealText: 'Free topping upgrade on Friday evenings',
    communityTip: 'The mango honey croffle stays crispy even after takeout — ideal for park picnics.',
    authorName: 'Tara L.',
    hours: '10:30 AM – 9:30 PM',
    accentColor: 'yellow',
  },
];

export const PROBLEMS = [
  {
    number: '01',
    title: 'Endless Deciding',
    description:
      'You spend 30 minutes scrolling menus with friends only to end up eating the exact same place again.',
    mood: 'Decision fatigue',
    bgClass: 'bg-white',
    iconName: 'clock' as const,
  },
  {
    number: '02',
    title: 'Hidden Gems Stay Hidden',
    description:
      'The best street carts, cozy cafes, and neighborhood kitchens rarely show up in generic search results.',
    mood: 'Hard to uncover',
    bgClass: 'bg-[#FFF3C4]',
    iconName: 'compass' as const,
  },
  {
    number: '03',
    title: 'Budget Guesswork',
    description:
      'Finding genuinely tasty spots that actually match what you want to spend today takes way too much digging.',
    mood: 'Wallet mismatch',
    bgClass: 'bg-white',
    iconName: 'wallet' as const,
  },
  {
    number: '04',
    title: 'Scattered Reviews',
    description:
      'Jumping between three apps, outdated menus, and noisy comment threads makes picking one bite exhausting.',
    mood: 'Too many tabs',
    bgClass: 'bg-[#FFE5D1]',
    iconName: 'message' as const,
  },
];

export const FEATURES = [
  {
    id: 'smart-discovery',
    index: '01',
    title: 'Smart Food Discovery',
    description:
      'Cut through the noise and discover food options matched to what you are craving right now.',
    highlight: 'Craving-first search',
    image: ASSETS.burger,
    imageAlt: 'Crispy smash burger discovery preview',
    span: 'lg:col-span-7',
    tone: 'yellow' as const,
  },
  {
    id: 'personalized-recs',
    index: '02',
    title: 'Personalized Recommendations',
    description:
      'Get tailored spot picks that align with your taste preferences, mood, and everyday budget.',
    highlight: 'Taste & budget fit',
    span: 'lg:col-span-5',
    tone: 'charcoal' as const,
  },
  {
    id: 'reviews-ratings',
    index: '03',
    title: 'Food Reviews & Ratings',
    description:
      'Read honest, bite-sized reviews and community ratings so you can choose with confidence.',
    highlight: 'Trusted food voices',
    span: 'lg:col-span-4',
    tone: 'white' as const,
  },
  {
    id: 'explore-spots',
    index: '04',
    title: 'Explore Culinary Spots',
    description:
      'Browse local eateries, late-night street snacks, cozy cafes, and tucked-away neighborhood gems.',
    highlight: 'Local gems in one view',
    image: ASSETS.ramen,
    imageAlt: 'Steaming ramen bowl from local culinary spot',
    span: 'lg:col-span-8',
    tone: 'cream' as const,
  },
  {
    id: 'exclusive-deals',
    index: '05',
    title: 'Exclusive Food Deals',
    description:
      'Catch student-friendly bundles, happy-hour treats, and limited promos to make every outing go further.',
    highlight: 'Save on every craving',
    image: ASSETS.snacks,
    imageAlt: 'Loaded fries and glazed street food bites bundle',
    span: 'lg:col-span-6',
    tone: 'orange' as const,
  },
  {
    id: 'community-sharing',
    index: '06',
    title: 'Community & Food Sharing',
    description:
      'Share your favorite plates, swap hidden-gem tips, and get inspired by fellow food explorers.',
    highlight: 'Built by food lovers',
    image: ASSETS.croffle,
    imageAlt: 'Mango honey croffle dessert shared by community',
    span: 'lg:col-span-6',
    tone: 'white' as const,
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Explore',
    description:
      'Browse a vibrant mix of local eateries, street snacks, cafes, and desserts all curated inside Vybite.',
    accent: 'bg-[#FFD43B] text-[#252525]',
    image: ASSETS.snacks,
    imageAlt: 'Street food snacks ready to explore',
  },
  {
    step: '02',
    title: 'Find Your Match',
    description:
      'Dial in recommendations that fit your exact mood, neighborhood distance, and spending comfort zone.',
    accent: 'bg-[#FF8A3D] text-white',
    image: ASSETS.coffee,
    imageAlt: 'Iced coffee and croissant cafe match',
  },
  {
    step: '03',
    title: 'Enjoy Your Bite',
    description:
      'Head straight to your new favorite spot, savor every bite, and share your review with the community.',
    accent: 'bg-[#252525] text-[#FFD43B]',
    image: ASSETS.croffle,
    imageAlt: 'Delicious mango croffle dessert to enjoy',
  },
];

export const WHY_VYBITE_POINTS = [
  {
    title: 'Practical and effortless to use',
    detail: 'Clean, snappy flows that take you from "I am hungry" to a great table in seconds.',
  },
  {
    title: 'More relevant recommendations',
    detail: 'Suggestions focus on what you actually like and can afford — not random sponsored clutter.',
  },
  {
    title: 'Uncover new culinary spots',
    detail: 'Step outside your usual rotation and find local favorites right around the corner.',
  },
  {
    title: 'All culinary info in one platform',
    detail: 'Menus, price vibes, honest reviews, and promo highlights live together in one tidy place.',
  },
  {
    title: 'Makes food exploration more fun',
    detail: 'Turn everyday lunches and weekend hangouts into exciting discoveries worth sharing.',
  },
];

export const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Explore', href: '#explore'},
  {label: 'Features', href: '#features'},
  {label: 'How It Works', href: '#how-it-works'},
  {label: 'About Us', href: '#about'},
];
