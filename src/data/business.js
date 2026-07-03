/* ============================================================
   BakeBook Bakery — stable business facts.
   Deliberately contains NO prices and NO full menu listings:
   those change too often to live in code. The live menu is
   maintained on Instagram and at the counter (see TheMenu
   section). Only slow-changing, verified facts belong here.
   ============================================================ */

export const CONTACT = {
  phone: '9773889591',
  phoneDisplay: '+91 97738 89591',
  email: 'bakebookbakery@gmail.com',
  instagram: 'https://www.instagram.com/bakebookbakery',
  instagramHandle: '@bakebookbakery',
  zomatoMenu: 'https://www.zomato.com/ncr/bakebook-bakery-anand-vihar-new-delhi/menu',
  address: '78, Maharaja Surajmal Marg, Rishabh Vihar, Bahubali Enclave, Anand Vihar, Delhi — 110092',
  addressShort: '78, Rishabh Vihar, Anand Vihar, Delhi',
  mapsLink: 'https://maps.google.com/?q=78+Maharaja+Surajmal+Marg+Rishabh+Vihar+Anand+Vihar+Delhi+110092',
}

export const NOTICES = {
  eggless: 'All our products are eggless',
  vegetarian: '100% Vegetarian',
}

/* What BakeBook is known for beyond pancakes.
   Descriptions only; nothing here goes stale when prices move. */
export const WORLD = [
  {
    id: 'cakes',
    title: 'Celebration Cakes',
    note: 'Whole cakes made to order — chocolate, Biscoff, fresh fruit, triple mousse. Eggless, always.',
    img: '/images/world-cakes.jpg',
    alt: 'A BakeBook celebration cake topped with cocoa, chocolate curls and coffee beans',
  },
  {
    id: 'coffee',
    title: 'Specialty Coffee',
    note: 'India-grown beans, roasted with care. Espresso to Vietnamese, hot or over ice.',
    img: '/images/world-coffee.jpg',
    alt: 'Two BakeBook coffee cups with cookies resting on the lids',
  },
  {
    id: 'shakes',
    title: 'Fat Shakes & Coolers',
    note: 'A pint of ice cream per shake. Nutella, Biscoff, caramel — plus iced teas and mojitos.',
    img: '/images/world-coolers.jpg',
    alt: 'BakeBook coolers in branded cups with fresh fruit',
  },
  {
    id: 'desserts',
    title: 'Desserts & Cheesecakes',
    note: 'Biscoff cheesecake, tiramisu, banoffee jars, and whatever the kitchen dreamt up this week.',
    img: '/images/world-desserts.jpg',
    alt: 'Chocolate covered strawberries in a BakeBook cup',
  },
  {
    id: 'savoury',
    title: 'Savoury Bakes',
    note: 'Breads and buns baked fresh every morning. Pan-grilled sandwiches, burritos, Korean cream-cheese buns.',
    img: '/images/world-savoury.jpg',
    alt: 'A pesto and cottage cheese pan-grilled sandwich held in one hand',
  },
  {
    id: 'waffles',
    title: 'Belgian Waffles',
    note: 'Crisp outside, fluffy inside — dressed in the same flavours as the pancakes.',
    img: '/images/world-waffles.jpg',
    alt: 'A chocolate-loaded waffle topped with nuts and a scoop of ice cream',
  },
]
