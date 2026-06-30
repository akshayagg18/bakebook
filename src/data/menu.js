/* ============================================================
   BakeBook Bakery — Menu Data
   Source: reference/bakebook-menu/*.avif (June 2025)
   Notes: ** = subject to availability, * = seasonal
   All prices inclusive of taxes. All products eggless & 100% veg.
   ============================================================ */

export const CONTACT = {
  phone: '9773889591',
  phoneAlt: '1191',
  phoneDisplay: '+91 97738 89591',
  email: 'bakebookbakery@gmail.com',
  instagram: 'https://www.instagram.com/bakebookbakery',
  instagramHandle: '@bakebookbakery',
  address: '78, Maharaja Surajmal Marg, Rishabh Vihar, Bahubali Enclave, Anand Vihar, Delhi — 110092',
  addressShort: '78, Rishabh Vihar, Anand Vihar, Delhi',
  mapsLink: 'https://maps.google.com/?q=78+Maharaja+Surajmal+Marg+Rishabh+Vihar+Anand+Vihar+Delhi+110092',
};

export const NOTICES = {
  availability: 'Subject to availability',
  seasonal: '*Seasonal items',
  eggless: 'All our products are eggless',
  vegetarian: '100% Vegetarian',
  taxes: 'Prices inclusive of all taxes',
};

/* Dutch Pancakes flavours — combine any two */
export const PANCAKE_FLAVOURS = [
  { name: 'Nutella',        toppings: 'Brownie / Nuts / Kit Kat / Oreo / Choco Chips / Banana / Strawberry* / Mango*' },
  { name: 'White Chocolate',toppings: 'Brownie / Nuts / Kit Kat / Oreo / Choco Chips / Banana / Strawberry* / Mango*' },
  { name: 'Milk Chocolate', toppings: 'Brownie / Nuts / Kit Kat / Oreo / Choco Chips / Banana / Strawberry* / Mango*' },
  { name: 'Dark Chocolate', toppings: 'Brownie / Nuts / Kit Kat / Oreo / Choco Chips / Banana / Strawberry* / Mango*' },
  { name: 'Caramel Toffee', toppings: 'Banana / Nuts / Strawberry* / Mango*' },
  { name: 'Salted Caramel', toppings: 'Banana / Nuts / Strawberry*' },
  { name: 'Honey',          toppings: 'Banana / Nuts / Strawberry* / Mango*' },
  { name: 'In House Syrup', toppings: 'Banana / Nuts / Strawberry* / Mango*' },
  { name: 'Blueberry',      toppings: 'Whipped Cream / Ice Cream' },
];

export const PANCAKE_ADDONS = [
  { name: 'Whipped Cream', price: 60 },
  { name: 'Ice Cream',     price: 60 },
  { name: 'Roasted Almonds**', price: 50 },
  { name: 'Choco Chips',   price: 40 },
];

export const MENU_CATEGORIES = [
  {
    id: 'dutch-pancakes',
    label: 'Dutch Pancakes',
    signature: true,
    description: 'Super fluffy mini pancakes. Pick any two flavours.',
    items: [
      {
        name: 'Dutch Pancakes',
        price: 200,
        note: 'You can combine 2 flavours',
        description: 'Super fluffy mini pancakes served with your favourite flavours and toppings. Pair them up with Nutella and White Chocolate.',
        flavours: PANCAKE_FLAVOURS,
        addons: PANCAKE_ADDONS,
      },
    ],
  },

  {
    id: 'waffles',
    label: 'Belgian Waffles',
    items: [
      {
        name: 'Belgian Waffle',
        price: null,
        priceRange: '180 – 300',
        description: 'Thick Belgian Waffles. Crispy on the outsides and fluffy on the insides and soo light at the same time. They will take you on a ride to Brussels.',
        flavours: PANCAKE_FLAVOURS,
        addons: PANCAKE_ADDONS,
      },
    ],
  },

  {
    id: 'cakes',
    label: 'Celebration Cakes',
    description: 'Handcrafted whole cakes for every occasion. Enquire for custom orders.',
    items: [
      {
        name: 'Classic Chocolate Cake',
        price: 600,
        description: 'Good old chocolate cake with rich and moist chocolate sponge & whipped chocolate ganache',
      },
      {
        name: 'Chocolate Vanilla Cake',
        price: 580,
        description: 'Soft layers of vanilla cake filled with rich chocolate ganache & decorated with vanilla buttercream',
      },
      {
        name: 'Fresh Fruit Cake',
        price: 660,
        note: '*Seasonal',
        description: 'Our moist vanilla sponge layered with in‑house custard filled with fresh seasonal fruits, finished with vanilla cream',
      },
      {
        name: 'Chocolate Nutella Cake',
        price: 660,
        description: 'Moist layer of rich chocolate cake with hazelnut ganache and loaded with nutella in between',
      },
      {
        name: 'Vanilla Caramel Cake with Roasted Almonds',
        price: 620,
        description: 'Our vanilla cake layered with fresh cream & loaded with salted caramel and roasted almonds',
      },
      {
        name: 'Biscoff Cream Cake',
        price: 840,
        description: 'Vanilla cake layered with Biscoff Cream, layered with rich Biscoff spread & biscuits in between layers',
      },
      {
        name: 'Triple Chocolate Mousse',
        price: 760,
        description: 'Rich creamy mousse layers of white, milk and dark chocolate with a decadent brownie base',
      },
      {
        name: "Devil's Chocolate Cake",
        price: 760,
        description: 'Rich & bittersweet chocolate ganache layered between chocolate cake',
      },
    ],
  },

  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      {
        name: 'Lotus Biscoff Cheesecake',
        price: 240,
        description: 'Cold set cheesecake, rich cream cheese filling with Biscoff biscuit base and Biscoff cream',
      },
      {
        name: 'Nutella Cheesecake',
        price: 240,
        description: 'Soft biscuit base topped with a rich cream cheese filling and loads of Nutella',
      },
      {
        name: 'Blueberry Cheesecake',
        price: 240,
        description: 'Slow baked cheesecake with blueberry compote on top',
      },
      {
        name: 'Banoffee Pie Jar',
        price: 220,
        description: 'Crumbly digestive base on bottom, topped with in-house caramel sauce and dulce-de-leche with bananas and a thick layer of cream on top',
      },
      {
        name: 'Triple Chocolate Mousse',
        price: 200,
        description: 'Rich and creamy mousse layer of all three chocolates with a dense brownie base',
      },
      {
        name: 'Tiramisu',
        price: 200,
        description: 'Vanilla sponge soaked in espresso, layered with mascarpone filling with a subtle taste of coffee',
      },
      {
        name: "Devil's Chocolate Cake",
        price: 200,
        description: 'Rich, moist chocolate cake frosted with double chocolate ganache',
      },
      {
        name: 'All Nuts Tea Cake Muffin',
        price: 150,
        description: 'Light vanilla cake with honey caramelised nuts',
      },
    ],
  },

  {
    id: 'hot-coffee',
    label: 'Hot Coffee',
    note: 'We use India\'s finest specialty coffee beans grown with care, roasted with precision.',
    items: [
      { name: 'Espresso',   price: 120, description: 'A concentrated dose of coffee made with pressure + water' },
      { name: 'Americano',  price: 120, description: 'Espresso with hot water' },
      { name: 'Cappuccino', price: 140, description: 'Espresso with equal parts hot milk + steamed micro foam' },
      { name: 'Cafe Latte', price: 140, description: 'Espresso with milk + extra steamed milk foam' },
      { name: 'Flat White',  price: 140, description: 'A double shot of espresso with textured milk, topped with a small layer of micro foam' },
      { name: 'Cortado',    price: 140, description: 'Espresso with 60ml of textured milk' },
      { name: 'Cafe Mocha', price: 180, description: 'Espresso with micro foam and melted chocolate' },
    ],
    flavours: {
      label: 'Add a flavour',
      price: 30,
      options: ['Hazelnut', 'Irish', 'Vanilla', 'Caramel', 'Tiramisu', 'Butterscotch', 'Chocolate'],
    },
    favourites: [
      { name: 'Hazelnut Cappuccino',    price: 170 },
      { name: 'Irish Cafe Latte',       price: 170 },
      { name: 'Vietnamese Cappuccino',  price: 180 },
      { name: 'Hot Chocolate',          price: 180 },
      { name: 'Affogato',               price: 180 },
      { name: 'Irish Mocha',            price: 210 },
    ],
    addons: [
      { name: 'Extra Espresso Shot', price: 60 },
      { name: 'Whipped Cream',       price: 60 },
      { name: 'Ice Cream',           price: 60 },
      { name: 'Almond Milk**',       price: 70 },
      { name: 'A2 Cow Milk**',       price: 60 },
      { name: 'Soy Milk**',          price: 60 },
      { name: 'Choco Chips',         price: 40 },
    ],
  },

  {
    id: 'cold-coffee',
    label: 'Cold Coffee',
    note: 'We use India\'s finest specialty coffee beans grown with care, roasted with precision.',
    items: [
      {
        name: 'Cold Coffee',
        priceRange: '140 / 170',
        note: 'Plain / Flavoured',
        description: "An all time favourite — cold milk, ice cream and shot of espresso blended with ice",
        flavours: ['Hazelnut', 'Irish', 'Caramel', 'Vanilla', 'Chocolate', 'Tiramisu'],
      },
      {
        name: 'Iced Latté / Iced Americano',
        priceRange: '140 / 170',
        note: 'Plain / Flavoured',
        description: 'Cold water or cold milk over ice cubes with a shot of espresso',
        flavours: ['Hazelnut', 'Irish', 'Caramel', 'Vanilla', 'Chocolate', 'Tiramisu'],
      },
      {
        name: 'Thick Cold Coffee',
        priceRange: '190 / 220',
        note: 'Plain / Flavoured',
        description: 'This drink is thick, creamy and full of caffeine',
        flavours: ['Hazelnut', 'Irish', 'Caramel', 'Vanilla', 'Chocolate', 'Tiramisu'],
      },
      {
        name: 'Frappé',
        priceRange: '180 / 210',
        note: 'Plain / Flavoured',
        description: 'Lots of ice + ice cream + bit of milk + rich espresso. Topped with whipped cream. Mouthfeel of creamy ice slush.',
        flavours: ['Hazelnut', 'Irish', 'Caramel', 'Vanilla', 'Chocolate', 'Tiramisu'],
      },
      {
        name: 'Vietnamese Coffee',
        priceRange: '180 / 210',
        note: 'Plain / Flavoured',
        description: 'Traditional Thai drink loved all over the world — feel free to ask for it over ice',
        flavours: ['Hazelnut', 'Irish', 'Caramel', 'Vanilla', 'Chocolate', 'Tiramisu'],
      },
    ],
    favourites: [
      { name: 'Double Choco Chip Frappé',   price: 220 },
      { name: 'Brownie Frappé',             price: 220 },
      { name: 'Brownie Thick Cold Coffee',  price: 240 },
    ],
    addons: [
      { name: 'Extra Espresso Shot',     price: 60 },
      { name: 'Whipped Cream / Ice Cream', price: 60 },
      { name: 'Almond Milk** / Soy Milk**', price: 70 },
      { name: 'Choco Chips',             price: 40 },
    ],
  },

  {
    id: 'fat-shakes',
    label: 'Fat Shakes',
    description: 'We are redefining the milkshakes we know. Thick milkshakes topped with whipped cream — and yes, they are Insta worthy. We use a pint of ice cream for thick consistency.',
    items: [
      {
        name: 'Nutella',
        price: 250,
        description: 'Plain / Brownie / Kit Kat / Oreo / Choco Chips / Roasted Nuts',
      },
      {
        name: 'Biscoff**',
        price: 250,
        description: 'With Biscoff crumbs',
      },
      {
        name: 'Nutties Crunch**',
        price: 250,
        description: 'Plain',
      },
      {
        name: 'Red Velvet**',
        price: 250,
        description: 'Plain',
      },
      {
        name: 'Chocolate',
        price: 250,
        description: 'Plain / Brownie / Kit Kat / Oreo / Choco Chips / 5 Star / Roasted Nuts',
      },
      {
        name: 'Vanilla',
        price: 220,
        description: 'Plain / Oreo / Kit Kat',
      },
      {
        name: 'Caramel',
        price: 220,
        description: 'Plain / Salted / Roasted Nuts / Banana / Strawberry* / Mango*',
      },
      {
        name: 'Butterscotch',
        price: 220,
        description: 'Plain / Banana / Nuts',
      },
      {
        name: 'Banana**',
        price: 220,
        description: 'Banana / Nuts',
      },
      {
        name: 'Strawberry',
        price: 220,
        description: 'Plain',
      },
      {
        name: 'Blueberry',
        price: 220,
        description: 'Plain',
      },
    ],
    favourites: [
      { name: 'Lotus Biscoff Shake',      price: 250 },
      { name: 'Mocha Chip Shake',         price: 250 },
      { name: 'Nutella Shake',            price: 250 },
      { name: 'Chocolate Brownie Shake',  price: 220 },
      { name: 'Cookies & Cream',          price: 220 },
    ],
    addons: [
      { name: 'Whipped Cream',    price: 60 },
      { name: 'Ice Cream',        price: 60 },
      { name: 'Roasted Almonds**', price: 60 },
      { name: 'Choco Chips',      price: 40 },
    ],
  },

  {
    id: 'coolers',
    label: 'Coolers',
    items: [
      { name: 'Lemon Iced Tea',       price: 150 },
      { name: 'Peach Iced Tea',       price: 150 },
      { name: 'Virgin Mojito',        price: 150 },
      { name: 'Watermelon Mojito',    price: 180 },
    ],
  },

  {
    id: 'savoury',
    label: 'Savoury',
    note: 'We bake our breads and buns freshly everyday in our kitchen. All sauces and condiments made in-house.',
    items: [
      {
        name: 'Pan Grilled Sandwiches',
        price: 220,
        description: 'Homestyle pan grilled sandwiches made with in-house sandwich bread and high quality ingredients. Served with potato wedges and 2 in-house dips.',
        variants: [
          { name: 'Spinach & Corn', isNew: true, description: 'Classic spinach and corn mix layered with cheddar & mozzarella cheese' },
          { name: 'French Onion Grilled Cheese', isNew: true, description: 'Layered with caramelised onions and stuffed with cheddar & mozzarella cheese' },
          { name: 'Pesto with Cottage Cheese', description: 'Layered with in-house pesto, a slice of spiced cottage cheese and roasted bell peppers' },
          { name: 'Mushroom with Caramelised Onions', description: 'Mushrooms sautéed in garlic butter and herbs, layered with sweet caramelised onions, loaded with in-house cheese mix' },
          { name: 'Indian Spicy Paneer Sandwich', description: 'Paneer marinated with fragrant spices and herbs, layered with pickled onions, served with in-house masala mayonnaise' },
          { name: 'Chilli Cheese Toast', description: 'Made with 3 types of chillies, layered with sweet chilli jam and loaded with blend of cheddar and mozzarella' },
          { name: 'Original Veg Sandwich', description: 'Exotic vegetables sautéed in garlic butter and herbs and in-house cilantro sauce, served with in-house masala mayonnaise' },
          { name: 'Margherita Mushroom Sandwich', description: 'Spicy tomato basil jam layered with garlic sautéed mushroom and topped with fresh mozzarella and parmesan cheese' },
        ],
      },
      {
        name: 'Korean Cream Cheese Bun',
        description: 'A combination of savoury and sweet brioche bun, dipped in herb and garlic butter and baked to perfection.',
        variants: [
          { name: 'Classic Cream Cheese', price: 140 },
          { name: 'Corn and Jalapeño',    price: 140 },
          { name: 'Pesto Parmesan',       price: 180 },
        ],
      },
      {
        name: 'Pan Grilled Burritos',
        price: 180,
        variants: [
          { name: 'Potato Popper' },
          { name: 'Indian Spicy Paneer' },
          { name: 'Mexican Bean' },
          { name: 'OG Veg' },
        ],
      },
    ],
  },

  {
    id: 'fries',
    label: 'Fries',
    items: [
      {
        name: 'Classic Fries',
        description: 'Served with a dip on the side',
        variants: [
          { name: 'Parmesan and Sea Salt', price: 140 },
          { name: 'Mint Fries',            price: 140 },
          { name: 'Peri Peri Fries',       price: 140 },
          { name: 'Plain Fries',           price: 120 },
        ],
      },
      {
        name: 'Loaded Fries',
        description: 'Loaded with dips and much more',
        variants: [
          { name: 'Peri Peri',              price: 160 },
          { name: 'Cheesy Corn and Jalapeños', price: 160 },
          { name: 'Mexican Salsa',          price: 180 },
          { name: 'Spicy Paneer',           price: 180 },
        ],
      },
    ],
    addons: [
      { name: 'Extra Dip', price: 30 },
    ],
  },
];

/* Featured items for homepage strip */
export const FEATURED_ITEMS = [
  { category: 'Dutch Pancakes', name: 'Dutch Pancakes', price: 200, note: 'Any 2 flavours' },
  { category: 'Desserts',       name: 'Lotus Biscoff Cheesecake', price: 240 },
  { category: 'Hot Coffee',     name: 'Hazelnut Cappuccino', price: 170 },
  { category: 'Savoury',        name: 'Pan Grilled Sandwiches', price: 220, note: 'With wedges & 2 dips' },
  { category: 'Shakes',         name: 'Nutella Fat Shake', price: 250 },
  { category: 'Cakes',          name: 'Biscoff Cream Cake', price: 840, note: 'Whole cake' },
];
