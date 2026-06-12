export interface MenuItem {
  name: string;
  desc: string;
  price: number;
  popular?: boolean;
  veg?: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  tagline: string;
  image: string;
  items: MenuItem[];
}

export const MENU: MenuCategory[] = [
  {
    id: 'shots',
    label: 'Jamun Shots',
    tagline: 'Our crown jewel — chilled, tangy & ridiculously refreshing',
    image: '/menu/jamun-shot.jpg',
    items: [
      { name: 'Classic Jamun Shot', desc: 'Fresh-pressed jamun, black salt, a hint of mint — served ice cold.', price: 69, popular: true },
      { name: 'Jamun Chilli Guava Shot', desc: 'Jamun meets guava with a sneaky red chilli kick.', price: 89, popular: true },
      { name: 'Jamun Mojito Shot', desc: 'Muddled mint, lime soda fizz and deep jamun punch.', price: 99 },
      { name: 'Jamun Kala Khatta Shot', desc: 'Childhood nostalgia, levelled up. Sweet, sour, bold.', price: 79 },
      { name: 'Jamun Lemonade Shot', desc: 'Cloudy lemonade swirled with jamun reduction.', price: 79 },
      { name: 'Spicy Jamun Masala Shot', desc: 'Roasted jeera, chaat masala & jamun. A flavour bomb.', price: 89 },
    ],
  },
  {
    id: 'signature',
    label: 'Signature Sandwiches',
    tagline: 'Grilled to gold, stuffed with love',
    image: '/menu/sandwich.jpg',
    items: [
      { name: 'Jamun Cafe Special Grill', desc: 'Triple-layer veg, herbed butter, signature green chutney.', price: 149, popular: true },
      { name: 'Bombay Masala Grill', desc: 'Spiced potato, beetroot, cheese — the OG street classic.', price: 129 },
      { name: 'Corn & Cheese Melt', desc: 'Sweet corn, molten mozzarella, cracked pepper.', price: 139 },
      { name: 'Paneer Tikka Sandwich', desc: 'Smoky tandoori paneer with mint mayo.', price: 159, popular: true },
      { name: 'Veg Mayo Club', desc: 'Crunchy veggies, creamy mayo, toasted three-slice stack.', price: 119 },
    ],
  },
  {
    id: 'loaded',
    label: 'Loaded Sandwiches',
    tagline: 'When one layer of cheese is simply not enough',
    image: '/menu/loaded-sandwich.jpg',
    items: [
      { name: 'Cheese Volcano Loaded', desc: 'Four cheeses, jalapeños, herbed butter — overflowing.', price: 199, popular: true },
      { name: 'Tandoori Paneer Loaded', desc: 'Double paneer, peri mayo, crispy onions.', price: 189 },
      { name: 'Mexican Bean Loaded', desc: 'Smoky beans, corn salsa, cheddar, nacho crunch.', price: 179 },
      { name: 'Schezwan Cheese Loaded', desc: 'Fiery schezwan, gooey cheese, spring onion.', price: 179, popular: true },
    ],
  },
  {
    id: 'snacks',
    label: 'Snacks',
    tagline: 'The perfect sidekicks for your shots',
    image: '/menu/snacks.jpg',
    items: [
      { name: 'Peri Peri Fries', desc: 'Crispy fries dusted in fiery peri peri.', price: 99, popular: true },
      { name: 'Cheese Loaded Fries', desc: 'Fries drowning in cheese sauce & jalapeños.', price: 149 },
      { name: 'Crispy Corn Chaat', desc: 'Golden fried corn tossed in tangy masala.', price: 119 },
      { name: 'Veg Nuggets', desc: 'Crunchy outside, soft inside. Dip & repeat.', price: 109 },
      { name: 'Garlic Cheese Toast', desc: 'Buttery garlic bread topped with melted cheese.', price: 99 },
    ],
  },
  {
    id: 'beverages',
    label: 'Beverages',
    tagline: 'Beyond the shots — cold brews & coolers',
    image: '/menu/beverage.jpg',
    items: [
      { name: 'Jamun Cold Coffee', desc: 'Our signature twist on the classic cold coffee.', price: 129, popular: true },
      { name: 'Cold Coffee Classic', desc: 'Thick, creamy, topped with chocolate.', price: 109 },
      { name: 'Blue Lagoon Cooler', desc: 'Citrus-blue fizz with crushed ice.', price: 99 },
      { name: 'Fresh Lime Soda', desc: 'Sweet or salted, your call.', price: 69 },
      { name: 'Hot Masala Chai', desc: 'Brewed strong with kadak spices.', price: 49 },
    ],
  },
  {
    id: 'combos',
    label: 'Combos',
    tagline: 'Shot + Sandwich = happiness, sorted',
    image: '/menu/combo.jpg',
    items: [
      { name: 'The Jamun Date Combo', desc: 'Any signature sandwich + 2 classic jamun shots.', price: 249, popular: true },
      { name: 'Solo Refresh Combo', desc: 'One loaded sandwich + jamun shot + fries.', price: 299 },
      { name: 'Squad Snack Box', desc: '4 shots + 2 sandwiches + cheese fries to share.', price: 549, popular: true },
      { name: 'Late Night Combo', desc: 'Cold coffee + garlic toast + classic shot.', price: 229 },
    ],
  },
];

export const REVIEWS = [
  { name: 'Aditi Sharma', text: 'The jamun shots are UNREAL. Never tasted anything this refreshing in Pune. The chilli guava one is dangerously addictive!', rating: 5, tag: 'Local Guide' },
  { name: 'Rohan Mehta', text: 'Hidden gem in Kharadi. Pure veg, super clean, and the loaded sandwiches are massive. Perfect late night spot.', rating: 5, tag: 'Foodie' },
  { name: 'Sneha Patil', text: 'Came for the shots, stayed for the cheese volcano sandwich. The vibe is so Instagrammable. 10/10.', rating: 4, tag: 'Regular' },
  { name: 'Karan Joshi', text: 'Open till midnight which is a lifesaver. Friendly staff, quick service, fair prices. Jamun mojito is my go-to.', rating: 5, tag: 'Visitor' },
  { name: 'Priya Nair', text: 'Ordered the Squad Snack Box for friends — everyone loved it. Will be back for sure!', rating: 4, tag: 'Local Guide' },
  { name: 'Aman Verma', text: 'Best discovery of 2024. The masala jamun shot has the perfect kick. Aesthetic café, great for hangouts.', rating: 5, tag: 'Foodie' },
];

export const WHATSAPP = 'https://wa.me/919999988888?text=Hi%20The%20Jamun%20Cafe!%20I%27d%20like%20to%20place%20an%20order.';
export const PHONE = 'tel:+919999988888';
export const MAPS = 'https://maps.google.com/?q=The+Jamun+Cafe+Kharadi+Pune';
export const INSTAGRAM = 'https://instagram.com';
export const SWIGGY = 'https://swiggy.com';
export const ZOMATO = 'https://zomato.com';
