export const trip = {
  destination: "Kyoto, Japan",
  origin: "Chennai, India",
  startDate: "2026-08-14",
  endDate: "2026-08-21",
  days: 7,
  travelers: 1,
  budgetTotal: 80000,
  budgetSpent: 42350,
  currency: "₹",
  healthScore: 87,
  weather: { temp: 28, condition: "Partly Cloudy", icon: "cloud-sun" },
  countdownDays: 12,
};

export const agents = [
  { id: "chief", name: "Chief of Staff", role: "Orchestrates every decision", status: "running", icon: "brain", color: "primary", lastAction: "Rebalanced Day 3 itinerary after weather shift" },
  { id: "flight", name: "Flight Agent", role: "Fares, alternates, delays", status: "completed", icon: "plane", color: "sky", lastAction: "Locked IndiGo 6E-1043 · CJB→KIX" },
  { id: "hotel", name: "Hotel Agent", role: "Stays that match your taste", status: "completed", icon: "hotel", color: "emerald", lastAction: "Booked Nol Kyoto Sanjo · 4 nights" },
  { id: "food", name: "Food Agent", role: "Restaurants & street food", status: "running", icon: "utensils", color: "sunset", lastAction: "Curating 14 ramen & izakaya picks" },
  { id: "activity", name: "Activity Agent", role: "Hidden gems, not tourist traps", status: "running", icon: "camera", color: "primary", lastAction: "Reserving Fushimi Inari at 5:40am" },
  { id: "weather", name: "Weather Agent", role: "Continuous sky monitoring", status: "completed", icon: "cloud-sun", color: "sky", lastAction: "Rain alert issued for Day 3, 14:00" },
  { id: "transport", name: "Transport Agent", role: "Metro, taxi, walk, rent", status: "waiting", icon: "train", color: "emerald", lastAction: "Awaiting hotel confirmation" },
  { id: "budget", name: "Budget Agent", role: "Track & optimize spend", status: "running", icon: "wallet", color: "sunset", lastAction: "₹4,320 saved · switched to JR Pass" },
  { id: "safety", name: "Safety Agent", role: "Advisories & emergencies", status: "completed", icon: "shield", color: "primary", lastAction: "3 hospitals mapped within 2km of hotel" },
  { id: "packing", name: "Packing Agent", role: "Smart packing checklist", status: "waiting", icon: "luggage", color: "emerald", lastAction: "Waiting on final weather forecast" },
] as const;

export type Agent = (typeof agents)[number];

export const itinerary: Array<{ day: number; date: string; title: string; weather: string; updated?: boolean; items: Array<{ time: string; label: string; type: string; changed?: boolean }> }> = [
  {
    day: 1, date: "Aug 14", title: "Arrival & Gion at Dusk", weather: "☀ 29°",
    items: [
      { time: "10:20", label: "Land KIX · Kansai International", type: "transport" },
      { time: "12:00", label: "Haruka Express → Kyoto Station", type: "transport" },
      { time: "13:30", label: "Check in · Nol Kyoto Sanjo", type: "hotel" },
      { time: "15:00", label: "Nishiki Market street food crawl", type: "food" },
      { time: "18:30", label: "Gion lantern walk & Hanamikoji", type: "activity" },
      { time: "20:00", label: "Dinner · Gion Karyo (kaiseki)", type: "food" },
    ],
  },
  {
    day: 2, date: "Aug 15", title: "Temples & Bamboo Light", weather: "⛅ 27°",
    items: [
      { time: "05:40", label: "Fushimi Inari · red gates before crowds", type: "activity" },
      { time: "09:00", label: "Breakfast · Vermillion Café", type: "food" },
      { time: "11:00", label: "Arashiyama Bamboo Grove", type: "activity" },
      { time: "13:00", label: "Tenryu-ji temple & garden", type: "activity" },
      { time: "17:30", label: "Katsura River sunset viewpoint", type: "activity" },
    ],
  },
  {
    day: 3, date: "Aug 16", title: "Rain Day · Auto-Rerouted", weather: "🌧 22°", updated: true,
    items: [
      { time: "10:00", label: "Kyoto Railway Museum (was: Kamo river walk)", type: "activity", changed: true },
      { time: "13:00", label: "Ramen Sen no Kaze — indoor pick", type: "food", changed: true },
      { time: "15:30", label: "Kyoto Manga Museum", type: "activity", changed: true },
      { time: "19:00", label: "Pontocho covered arcade dinner", type: "food" },
    ],
  },
  {
    day: 4, date: "Aug 17", title: "Anime & Photography", weather: "☀ 30°",
    items: [
      { time: "09:00", label: "Toei Kyoto Studio Park", type: "activity" },
      { time: "13:00", label: "Ippudo ramen · Kawaramachi", type: "food" },
      { time: "16:00", label: "Kiyomizu-dera golden hour shoot", type: "activity" },
      { time: "19:30", label: "Kaiten sushi at Musashi Sushi", type: "food" },
    ],
  },
];

export const budgetBreakdown = [
  { category: "Flights", spent: 22400, budget: 28000 },
  { category: "Hotels", spent: 12800, budget: 18000 },
  { category: "Food", spent: 3200, budget: 12000 },
  { category: "Transport", spent: 2150, budget: 8000 },
  { category: "Activities", spent: 1500, budget: 9000 },
  { category: "Shopping", spent: 300, budget: 5000 },
];

export const dailySpend = [
  { day: "D1", amount: 3200 }, { day: "D2", amount: 4800 }, { day: "D3", amount: 2900 },
  { day: "D4", amount: 5100 }, { day: "D5", amount: 0 }, { day: "D6", amount: 0 }, { day: "D7", amount: 0 },
];

export const packing = {
  Documents: ["Passport", "Visa printout", "Travel insurance", "Flight boarding pass", "Hotel confirmations"],
  Clothes: ["4 T-shirts", "2 shirts", "1 light jacket", "Rain shell", "Comfortable walking shoes", "Sandals"],
  Electronics: ["Camera + 2 batteries", "50mm lens", "Universal adapter (Type A/B)", "Power bank 20k", "Earbuds"],
  Medicine: ["Motion sickness", "Painkillers", "Band-aids", "Rehydration salts"],
  Accessories: ["Sunglasses", "Reusable water bottle", "Foldable tote", "Neck pillow"],
};

export const notifications = [
  { icon: "plane", text: "Flight 6E-1043 delayed by 20 minutes. Airport transfer rescheduled.", time: "2m ago", tone: "warn" },
  { icon: "cloud-rain", text: "Rain expected Day 3 at 14:00. Itinerary auto-adjusted.", time: "18m ago", tone: "info" },
  { icon: "utensils", text: "Better ramen spot found near hotel — 4.8★ (was 4.4★).", time: "1h ago", tone: "success" },
  { icon: "train", text: "Karasuma line partial closure Sun 16:00–18:00. Alt route ready.", time: "3h ago", tone: "warn" },
  { icon: "wallet", text: "Daily food spend under budget by ₹1,200.", time: "5h ago", tone: "success" },
  { icon: "luggage", text: "Reminder: passport check tonight.", time: "1d ago", tone: "info" },
];

export const automationLog = [
  { at: "09:42", chain: ["Flight delayed 20m", "Airport transfer rescheduled", "Hotel notified late arrival", "Dinner moved to 20:30"] },
  { at: "Yesterday", chain: ["Rain forecast Day 3", "Beach visit → Aquarium", "Sunset viewpoint moved to Day 4", "Transport re-routed", "Budget unchanged"] },
  { at: "2d ago", chain: ["Museum closed Mon", "Nearby gallery found", "Walking route recalculated", "User notified"] },
];

export const documents = [
  { name: "Passport", status: "Verified", expires: "2031-04-12", type: "identity" },
  { name: "Japan e-Visa", status: "Approved", expires: "2026-11-20", type: "visa" },
  { name: "Travel Insurance", status: "Active", expires: "2026-08-25", type: "insurance" },
  { name: "IndiGo Boarding Pass", status: "Ready", expires: "2026-08-14", type: "ticket" },
  { name: "Hotel Voucher · Nol Kyoto", status: "Confirmed", expires: "2026-08-18", type: "booking" },
];

export const emergency = {
  location: "Nakagyo-ku, Kyoto",
  contacts: [
    { name: "Japan Emergency (Police)", number: "110" },
    { name: "Ambulance & Fire", number: "119" },
    { name: "Indian Embassy · Tokyo", number: "+81-3-3262-2391" },
    { name: "Travel Insurance Hotline", number: "+91-124-6660000" },
  ],
  hospitals: [
    { name: "Kyoto University Hospital", km: 1.8 },
    { name: "Rakuwakai Otowa Hospital", km: 2.3 },
    { name: "Japanese Red Cross Kyoto Daiichi", km: 1.2 },
  ],
  phrases: [
    { en: "I need help.", ja: "助けてください。 (Tasukete kudasai)" },
    { en: "Please call an ambulance.", ja: "救急車を呼んでください。" },
    { en: "Where is the nearest hospital?", ja: "一番近い病院はどこですか？" },
  ],
};
