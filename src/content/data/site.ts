export const site = {
  name: 'Bits & Bytes',
  fullName: 'Bits and Bytes Cafe',
  defaultDescription:
    'Bits and Bytes Cafe is a modern internet gaming cafe with high-end PCs, esports events, cafe dining, and a thriving local gaming community.',
  email: 'info@bitsandbytes.cafe',
  eventsEmail: 'events@bitsandbytescafe.com',
  phone: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  socialImage: '/social-preview.svg',
  footerTagline:
    'A late-night gaming cafe for PCs, consoles, tabletop, and community nights.',
} as const;

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/menu', label: 'Menu' },
  { href: '/events', label: 'Events' },
  { href: '/blog', label: 'Blog' },
] as const;

export const offerings = [
  {
    title: 'High-End Gaming PCs',
    body: 'Latest graphics cards and processors for peak performance.',
  },
  {
    title: 'Console Lounges',
    body: 'Compete or unwind on current-gen consoles in a comfortable lounge.',
  },
  {
    title: 'Tabletop Gaming',
    body: 'Board games and tabletop adventures with friends and regulars.',
  },
  {
    title: 'Card Gaming',
    body: 'TCG nights for Magic: The Gathering, Pokémon, and more.',
  },
  {
    title: 'Retro Gaming',
    body: 'Classic cabinets and consoles for nostalgia-fueled sessions.',
  },
  {
    title: 'Cafe Menu',
    body: 'Coffee, snacks, and plates built for long gaming stretches.',
  },
] as const;

export const rates = [
  {
    title: 'PC Gaming',
    body: 'High-end gaming PCs with the latest graphics cards',
    price: '$10',
    unit: '/hour',
  },
  {
    title: 'Console Gaming',
    body: 'Play on the latest consoles in a comfortable lounge',
    price: '$8',
    unit: '/hour',
  },
  {
    title: 'Tabletop Gaming',
    body: 'Board games and tabletop adventures all day',
    price: '$5',
    unit: '/all day',
  },
] as const;

export const plans = [
  {
    title: 'Casual Gamer',
    body: 'Perfect for casual gaming sessions',
    price: '$10',
    perks: [
      '2 free hours a month',
      'Priority support',
      'Access to exclusive tournaments',
    ],
  },
  {
    title: 'Pro Player',
    body: 'For serious competitive gaming',
    price: '$12',
    perks: [
      '3 free hours a month',
      'Priority support',
      'Access to exclusive tournaments',
    ],
  },
  {
    title: 'Elite Gaming',
    body: 'The ultimate gaming experience',
    price: '$25',
    perks: [
      '4 free hours a month',
      'Priority support',
      'Access to exclusive tournaments',
    ],
  },
] as const;

export const menuCategories = [
  {
    name: 'Beverages',
    items: [
      { name: 'Premium Energy Drink', price: '$4.99', desc: 'Maximum energy boost with natural ingredients' },
      { name: 'Artisan Coffee', price: '$3.99', desc: 'Freshly brewed espresso-based coffee drinks' },
      { name: 'Gaming Smoothie', price: '$5.99', desc: 'Protein-packed smoothie with berries and banana' },
      { name: 'Soft Drinks', price: '$2.49', desc: 'Cold beverages including soda and juices' },
      { name: 'Mineral Water', price: '$1.99', desc: 'Refreshing mineral water to stay hydrated' },
      { name: 'Iced Tea', price: '$3.49', desc: 'Cold refreshing tea with lemon or peach' },
    ],
  },
  {
    name: 'Snacks',
    items: [
      { name: "Gamer's Nachos", price: '$7.99', desc: 'Crispy nachos with cheese, jalapeños, and sour cream' },
      { name: 'Loaded Fries', price: '$6.99', desc: 'Golden fries with cheese sauce and bacon bits' },
      { name: 'Mozzarella Sticks', price: '$5.99', desc: '6 pieces of crispy fried mozzarella' },
      { name: 'Chicken Wings', price: '$8.99', desc: '10 wings with your choice of sauce (buffalo, BBQ, hot)' },
      { name: 'Gaming Mix Bag', price: '$4.99', desc: 'Assorted chips, popcorn, and pretzels' },
      { name: 'Pizza Slice', price: '$3.99', desc: 'Fresh cheese or pepperoni pizza slice' },
    ],
  },
  {
    name: 'Main Dishes',
    items: [
      { name: 'Gamer Burger', price: '$9.99', desc: 'Double patty with cheese, bacon, and special sauce' },
      { name: 'Crispy Chicken Sandwich', price: '$8.99', desc: 'Fried chicken breast with coleslaw' },
      { name: 'Grilled Cheese', price: '$5.99', desc: 'Classic melted cheese on toasted bread' },
      { name: 'Gaming Bowl', price: '$10.99', desc: 'Rice bowl with choice of protein, veggies, and sauce' },
    ],
  },
  {
    name: 'Desserts',
    items: [
      { name: 'Ice Cream Cup', price: '$3.99', desc: 'Various flavors available' },
      { name: 'Chocolate Brownie', price: '$4.99', desc: 'Fudgy brownie with walnuts' },
      { name: 'Cheese Cake', price: '$5.99', desc: 'New York style cheesecake' },
      { name: 'Donut Box', price: '$6.99', desc: 'Box of 4 assorted donuts' },
    ],
  },
] as const;
