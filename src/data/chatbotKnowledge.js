/**
 * Everything the chat widget knows. It is a static, rule-based bot: no server,
 * no AI — a visitor's message is matched against the keywords below and the
 * best-scoring topic's answer is shown.
 *
 * To teach the bot something new, add a topic here. Keywords are matched as
 * lowercase substrings, so include English and Hinglish spellings a visitor
 * might type ("price", "rate", "kitna"). `link` is optional and shows a
 * button that opens that page of the site.
 */

import { CONTACT_EMAILS } from '../config/contact'

export const BOT_GREETING =
  "Namaste! 👋 I'm the Gayatri Green Energy assistant. Ask me about our biomass pellets, briquettes, prices, delivery — or chat with our team on WhatsApp."

export const FALLBACK_ANSWER =
  "Sorry, I don't have an answer for that yet. Our team can help you directly on WhatsApp, or you can pick one of the topics below."

export const TOPICS = [
  {
    id: 'about',
    label: 'About us',
    keywords: ['about', 'company', 'who are you', 'kaun', 'kya karte', 'business', 'gayatri', 'kuber'],
    answer:
      'Shree Kuber Gayatri Green Energy Private Limited buys leftover crop residue (straw, husk, stalks) from farmers and presses it into biomass pellets and briquettes that industry can burn instead of coal. We have 100 tonnes/day production capacity, 500+ farmer partners and 4500+ clients.',
    link: { to: '/about', label: 'Read about us' },
  },
  {
    id: 'products',
    label: 'Products',
    keywords: ['product', 'what do you sell', 'kya bechte', 'fuel', 'biomass', 'item'],
    answer:
      'We make two fuels from agricultural residue: Biomass Pellets (small 6–8 mm cylinders for automated feeding) and Biomass Briquettes (larger blocks for manual feeding, brick kilns and boilers).',
    link: { to: '/products', label: 'See products' },
  },
  {
    id: 'pellets',
    label: 'Pellets specs',
    keywords: ['pellet'],
    answer:
      'Biomass Pellets: 6–8 mm diameter, 10–30 mm length, 8–12% moisture, ash under 5%, energy 16–18 MJ/kg, bulk density 600–700 kg/m³. Best for furnaces and boilers with automatic hopper/auger feeding.',
    link: { to: '/pellets', label: 'Pellet details' },
  },
  {
    id: 'briquettes',
    label: 'Briquettes specs',
    keywords: ['briquet', 'briket', 'block', 'log'],
    answer:
      'Biomass Briquettes: 40×40×50 mm, 80–100 g each, 8–12% moisture, ash under 4%, energy 18–20 MJ/kg, bulk density 700–800 kg/m³. Higher energy density and longer burn than pellets — ideal for brick kilns and manually-fed boilers.',
    link: { to: '/briquettes', label: 'Briquette details' },
  },
  {
    id: 'difference',
    label: 'Pellets vs briquettes',
    keywords: ['difference', 'vs', 'compare', 'better', 'which one', 'farak', 'antar', 'konsa'],
    answer:
      'Pellets are small (6–8 mm) and suit automated feeding systems. Briquettes are larger (40×40×50 mm), suit manual feeding, and have higher energy (18–20 vs 16–18 MJ/kg) with a longer burn time.',
  },
  {
    id: 'price',
    label: 'Price / quote',
    keywords: ['price', 'rate', 'cost', 'quote', 'kitna', 'kitne', 'paisa', 'daam', 'bhav', 'per kg', 'per ton'],
    answer:
      'Prices depend on the product, quantity and delivery location, so we quote each order individually. Tap "Chat on WhatsApp" for a quick quote, or use the contact form.',
    link: { to: '/contact', label: 'Request a quote' },
    whatsapp: 'Hi, I would like a price quote for biomass fuel.',
  },
  {
    id: 'order',
    label: 'How to order',
    keywords: ['order', 'buy', 'purchase', 'kharid', 'lena', 'mangwana', 'book'],
    answer:
      'Contact our sales team by phone, WhatsApp or email, or fill out the contact form. We discuss your requirement, send a quote and arrange delivery.',
    link: { to: '/contact', label: 'Contact form' },
    whatsapp: 'Hi, I want to place an order for biomass fuel.',
  },
  {
    id: 'delivery',
    label: 'Delivery',
    keywords: ['deliver', 'shipping', 'transport', 'bulk', 'bag', 'supply', 'dispatch'],
    answer:
      'Yes, we deliver. Smaller quantities come bagged; larger orders can be supplied as bulk loose material. Contact our sales team for delivery rates and scheduling.',
    whatsapp: 'Hi, I want to know about delivery for biomass fuel.',
  },
  {
    id: 'contact',
    label: 'Contact & address',
    keywords: ['contact', 'phone', 'number', 'call', 'email', 'mail', 'address', 'location', 'where', 'kahan', 'kaha', 'factory', 'office'],
    answer: `Phone: +91 72570 81803\nEmail: ${CONTACT_EMAILS.join(', ')}\nFactory: Kumarbagh Industrial Area, West Champaran, Bihar 845438\nOffice: Harsidhi, East Champaran, Bihar 845422`,
    link: { to: '/contact', label: 'Contact page' },
  },
  {
    id: 'hours',
    label: 'Working hours',
    keywords: ['hour', 'timing', 'time', 'open', 'close', 'samay', 'kab'],
    answer: 'Monday – Friday: 9:00 AM – 6:00 PM\nSaturday: 9:00 AM – 2:00 PM\nSunday: Closed',
  },
  {
    id: 'calorific',
    label: 'Energy / ash',
    keywords: ['calorific', 'energy', 'mj', 'kcal', 'gcv', 'heat', 'ash', 'moisture'],
    answer:
      'Pellets: 16–18 MJ/kg with under 5% ash. Briquettes: 18–20 MJ/kg with under 4% ash. Moisture is 8–12% for both, and every batch is tested before dispatch.',
  },
  {
    id: 'coal',
    label: 'Use in coal furnace?',
    keywords: ['coal', 'koyla', 'furnace', 'boiler', 'replace', 'existing'],
    answer:
      'In many cases, yes — biomass can replace coal in existing furnaces, sometimes with minor adjustments. Our technical team can advise for your setup.',
    whatsapp: 'Hi, can I use your biomass fuel in my existing coal furnace/boiler?',
  },
  {
    id: 'industries',
    label: 'Industries served',
    keywords: ['industry', 'industries', 'kiln', 'textile', 'pharma', 'tea', 'food', 'power', 'plant', 'use case', 'application'],
    answer:
      'Our fuel is used by brick kilns, chemical & pharma units, textile & dyeing, tea estates, food processing, boilers & furnaces, residential heating, and steam & power plants.',
    link: { to: '/products', label: 'See industries' },
  },
  {
    id: 'farmers',
    label: 'Sell crop residue',
    keywords: ['farmer', 'kisan', 'straw', 'parali', 'pual', 'residue', 'sell', 'bechna', 'husk', 'stubble'],
    answer:
      'We buy agricultural residue like paddy straw and wheat straw from local farmers at fair prices, instead of it being burned in the fields. Message us on WhatsApp to sell your residue.',
    whatsapp: 'Hi, I am a farmer and want to sell crop residue.',
  },
  {
    id: 'storage',
    label: 'Storage',
    keywords: ['store', 'storage', 'shelf', 'rakh', 'expire', 'last'],
    answer:
      'Store the fuel in a dry, ventilated place with bags kept off the ground and away from moisture. Stored properly, it keeps its quality for 6–12 months.',
  },
  {
    id: 'quality',
    label: 'Quality & testing',
    keywords: ['quality', 'certif', 'test', 'standard', 'iso'],
    answer:
      'We follow industry standards for biomass fuel quality. Every batch is tested for moisture, ash content and energy value before dispatch.',
  },
  {
    id: 'thanks',
    keywords: ['thank', 'thanks', 'dhanyavad', 'shukriya', 'ok', 'okay', 'great'],
    answer: "You're welcome! 🙏 Anything else I can help with?",
  },
  {
    id: 'hello',
    keywords: ['hi', 'hello', 'hey', 'namaste', 'hii', 'helo'],
    answer: 'Hello! 👋 What would you like to know — products, prices, delivery or our contact details?',
  },
]

/** Topics offered as one-tap chips (those with a label). */
export const QUICK_TOPICS = TOPICS.filter((t) => t.label)

/**
 * Pick the topic that best matches a free-text message, or null.
 * Short keywords (≤3 chars, like "hi" or "vs") must match a whole word so
 * "hi" doesn't fire inside "which"; longer ones may match anywhere.
 */
export function findTopic(message) {
  const text = message.toLowerCase()
  const words = new Set(text.split(/[^a-z0-9]+/).filter(Boolean))

  // Naming both products is almost always a comparison question.
  if (text.includes('pellet') && (text.includes('briquet') || text.includes('briket'))) {
    return TOPICS.find((t) => t.id === 'difference')
  }

  let best = null
  let bestScore = 0
  for (const topic of TOPICS) {
    let score = 0
    for (const kw of topic.keywords) {
      const hit = kw.length <= 3 ? words.has(kw) : text.includes(kw)
      if (hit) score += kw.length
    }
    if (score > bestScore) {
      best = topic
      bestScore = score
    }
  }
  return best
}
