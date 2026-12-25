export const MENU_CATEGORIES = [
  { id: 'all', name: 'All Items' },
  { id: 'coffee', name: 'Artisanal Coffee' },
  { id: 'tea', name: 'Tea & Botanicals' },
  { id: 'pastries', name: 'Fresh Bakery' },
  { id: 'breakfast', name: 'All-Day Breakfast' },
  { id: 'lunch', name: 'Garden Lunch' },
];

export const MENU_ITEMS = [
  // Coffee
  {
    id: 'c1',
    category: 'coffee',
    name: 'Signature Autumn Latte',
    description: 'Double shot espresso infused with spiced maple syrup, cinnamon, and steamed oat milk.',
    price: 280,
    tags: ['Bestseller', 'Chef Special'],
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80',
    calories: '190 kcal'
  },
  {
    id: 'c2',
    category: 'coffee',
    name: 'Single-Origin Pour Over',
    description: 'Freshly roasted Ethiopian Yirgacheffe beans with notes of jasmine, bergamot, and peach.',
    price: 260,
    tags: ['Single Origin'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
    calories: '5 kcal'
  },
  {
    id: 'c3',
    category: 'coffee',
    name: 'Spanish Cortado',
    description: 'Equal parts rich dark roast espresso and velvety warm condensed milk.',
    price: 240,
    tags: ['Popular'],
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80',
    calories: '120 kcal'
  },
  {
    id: 'c4',
    category: 'coffee',
    name: 'Iced Vanilla Bean Cold Brew',
    description: 'Steeped for 18 hours in cold filtered spring water, finished with real Madagascar vanilla bean foam.',
    price: 290,
    tags: ['Refreshing'],
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80',
    calories: '110 kcal'
  },

  // Tea & Botanicals
  {
    id: 't1',
    category: 'tea',
    name: 'Kashmiri Spiced Chai Latte',
    description: 'Slow-brewed black tea infused with green cardamom, saffron, almonds, and steamed milk.',
    price: 240,
    tags: ['House Blend'],
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    calories: '160 kcal'
  },
  {
    id: 't2',
    category: 'tea',
    name: 'Organic Chamomile Citrus Infusion',
    description: 'Whole Egyptian chamomile flowers infused with dried orange peel and lemongrass.',
    price: 210,
    tags: ['Caffeine-Free', 'Organic'],
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80',
    calories: '0 kcal'
  },
  {
    id: 't3',
    category: 'tea',
    name: 'Ceremonial Grade Matcha Latte',
    description: 'First-harvest Uji matcha whisked with warm almond milk and raw wildflower honey.',
    price: 310,
    tags: ['Superfood', 'Vegan Option'],
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80',
    calories: '140 kcal'
  },

  // Fresh Bakery
  {
    id: 'p1',
    category: 'pastries',
    name: 'Artisanal Sourdough Bread (Whole Loaf)',
    description: '48-hour naturally fermented sourdough with a blistered crust and open, chewy crumb.',
    price: 320,
    tags: ['Daily Baked', 'Customer Favorite'],
    image: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=600&q=80',
    calories: '220 kcal/slice'
  },
  {
    id: 'p2',
    category: 'pastries',
    name: 'Flaky Butter Croissant',
    description: 'French style hand-laminated pastry crafted with French Normandy butter.',
    price: 190,
    tags: ['Classic'],
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    calories: '280 kcal'
  },
  {
    id: 'p3',
    category: 'pastries',
    name: 'Almond Frangipane Danish',
    description: 'Crispy puff pastry baked with rich almond cream, toasted flaked almonds, and icing dust.',
    price: 240,
    tags: ['Chef Special'],
    image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=600&q=80',
    calories: '340 kcal'
  },

  // All-Day Breakfast
  {
    id: 'b1',
    category: 'breakfast',
    name: 'Truffled Avocado Sourdough Toast',
    description: 'Smash Hass avocado on toasted sourdough, cherry tomatoes, feta crumbles, microgreens & white truffle oil.',
    price: 420,
    tags: ['Bestseller', 'Vegetarian'],
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    calories: '380 kcal'
  },
  {
    id: 'b2',
    category: 'breakfast',
    name: 'Full English Autumn Breakfast',
    description: 'Two poached farm eggs, grilled smoked sausages, sourdough, sauteed garlic mushrooms, & baked beans.',
    price: 580,
    tags: ['Hearty Meal'],
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=600&q=80',
    calories: '650 kcal'
  },
  {
    id: 'b3',
    category: 'breakfast',
    name: 'Wild Mushroom Eggs Benedict',
    description: 'Organic poached eggs on house sourdough biscuit with pan-seared mushrooms and lemon hollandaise.',
    price: 460,
    tags: ['Signature'],
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=600&q=80',
    calories: '490 kcal'
  },

  // Garden Lunch
  {
    id: 'l1',
    category: 'lunch',
    name: 'Grilled Pesto Chicken Sourdough Sandwich',
    description: 'Herb-marinated chicken breast, basil pesto, sun-dried tomatoes, and melted mozzarella on grilled sourdough.',
    price: 520,
    tags: ['Chef Special'],
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
    calories: '540 kcal'
  },
  {
    id: 'l2',
    category: 'lunch',
    name: 'Roasted Pumpkin & Quinoa Salad Bowl',
    description: 'Caramelized butternut squash, quinoa, baby spinach, roasted pumpkin seeds, and pomegranate molasses dressing.',
    price: 440,
    tags: ['Healthy', 'Vegan', 'Gluten-Free'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    calories: '310 kcal'
  },
  {
    id: 'l3',
    category: 'lunch',
    name: 'Artisanal Wild Mushroom Risotto',
    description: 'Arborio rice cooked with porcini broth, wild mushrooms, fresh thyme, and aged parmesan cheese.',
    price: 560,
    tags: ['Comfort Food', 'Vegetarian'],
    image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=600&q=80',
    calories: '510 kcal'
  }
];
