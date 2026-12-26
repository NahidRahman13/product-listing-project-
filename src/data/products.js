// Pack sizes are copied from the printed catalogue.
// pack(size, count, item, outer) means: one <outer> holds <count> <item>s of this size.
const pack = (size, count, item, outer) => ({ size, count, item, outer })

export const categories = [
  'Beverages',
  'Food Products',
  'Chocolates & Confectionery',
  'Frozen & Dessert Items',
  'Cleaning Products',
  'Personal Care',
  'Insect Repellent',
]

export const products = [
  {
    id: 'cola',
    name: 'Mejo Cola',
    category: 'Beverages',
    description: 'Bold taste and fizz in three bottle sizes.',
    packs: [pack('250 ml', 24, 'bottle', 'case'), pack('500 ml', 24, 'bottle', 'case'), pack('1 litre', 6, 'bottle', 'case')],
  },
  {
    id: 'orange',
    name: 'Mejo Orange',
    category: 'Beverages',
    description: 'A zesty, refreshing orange drink.',
    packs: [pack('250 ml', 24, 'bottle', 'case'), pack('500 ml', 24, 'bottle', 'case'), pack('1 litre', 6, 'bottle', 'case')],
  },
  {
    id: 'up',
    name: 'Mejo Up',
    category: 'Beverages',
    description: 'Crisp, cool lemon-lime refreshment.',
    packs: [pack('250 ml', 24, 'bottle', 'case'), pack('500 ml', 24, 'bottle', 'case'), pack('1 litre', 6, 'bottle', 'case')],
  },
  {
    id: 'energy',
    name: 'Mejo Energy',
    category: 'Beverages',
    description: 'An energy drink for active days, sold as Gear.',
    packs: [pack('250 ml', 24, 'bottle', 'case')],
  },
  {
    id: 'drinking-water',
    name: 'Mejo Drinking Water',
    category: 'Beverages',
    description: 'Bottled drinking water.',
    packs: [pack('500 ml', 24, 'bottle', 'case'), pack('1 litre', 12, 'bottle', 'case')],
  },
  {
    id: 'mango-drink',
    name: 'Mejo Mango Fruit Drink',
    category: 'Beverages',
    description: 'A mango fruit drink for one or for the family.',
    packs: [pack('250 ml', 24, 'bottle', 'case'), pack('500 ml', 24, 'bottle', 'case'), pack('1 litre', 12, 'bottle', 'case')],
  },
  {
    id: 'drinko',
    name: 'Mejo Drinko',
    category: 'Beverages',
    description: 'A soft drink in litchi and pineapple flavours.',
    packs: [pack('Litchi 170 ml', 72, 'bottle', 'carton'), pack('Pineapple 170 ml', 72, 'bottle', 'carton')],
  },
  {
    id: 'litchi-orange',
    name: 'Mejo Litchi & Orange Drink',
    category: 'Beverages',
    description: 'Small bottles of litchi and orange drink.',
    packs: [pack('Litchi 170 ml', 72, 'bottle', 'carton'), pack('Orange 170 ml', 72, 'bottle', 'carton')],
  },
  {
    id: 'soyabean-oil',
    name: 'Mejo Soyabean Oil',
    category: 'Food Products',
    description: 'Cooking oil for daily use, from half a litre to five litres.',
    packs: [pack('500 ml', 24, 'bottle', 'carton'), pack('1 litre', 16, 'bottle', 'carton'), pack('2 litre', 9, 'bottle', 'carton'), pack('5 litre', 4, 'bottle', 'carton')],
  },
  {
    id: 'mustard-oil',
    name: 'Mejo Mustard Oil',
    category: 'Food Products',
    description: 'Aromatic mustard oil in bottles.',
    packs: [pack('80 ml', 72, 'bottle', 'carton'), pack('200 ml', 48, 'bottle', 'carton'), pack('500 ml', 24, 'bottle', 'carton'), pack('1 litre', 16, 'bottle', 'carton')],
  },
  {
    id: 'mustard-oil-tin',
    name: 'Mejo Mustard Oil Tin',
    category: 'Food Products',
    description: 'Mustard oil in large tins for restaurants and bulk buyers.',
    packs: [pack('8 kg', 1, 'tin', 'carton'), pack('16 kg', 1, 'tin', 'carton')],
  },
  {
    id: 'aromatic-rice',
    name: 'Mejo Aromatic Rice',
    category: 'Food Products',
    description: 'Chinigura aromatic rice in 1 kg packs.',
    packs: [pack('1 kg', 25, 'pack', 'bag'), pack('1 kg', 50, 'pack', 'bag')],
  },
  {
    id: 'spice-powder',
    name: 'Mejo Chilli, Turmeric & Coriander Powder',
    category: 'Food Products',
    description: 'Three ground spices for everyday cooking, packed in jars.',
    packs: [pack('100 ml', 24, 'jar', 'carton'), pack('200 ml', 24, 'jar', 'carton'), pack('1 kg', 6, 'jar', 'carton')],
  },
  {
    id: 'kon-chocolate',
    name: 'Mejo Kon Chocolate',
    category: 'Chocolates & Confectionery',
    description: 'Chocolate cones, packed in a jar for the shop counter.',
    packs: [pack('Jar of 24', 12, 'jar', 'carton')],
  },
  {
    id: 'ice-lolly',
    name: 'Mejo Ice Lolly, Pop & Robo',
    category: 'Frozen & Dessert Items',
    description: 'Fruity ice treats for children.',
    packs: [pack('Ice Lolly, jar of 40', 6, 'jar', 'carton'), pack('Ice Pop, jar of 40', 6, 'jar', 'carton'), pack('Robo', 24, 'piece', 'pack')],
  },
  {
    id: 'mango-fruton',
    name: 'Mejo Mango Fruton',
    category: 'Frozen & Dessert Items',
    description: 'Mango treat in a mango-shaped bottle.',
    packs: [pack('200 ml', 30, 'bottle', 'case')],
  },
  {
    id: 'mango-pudding',
    name: 'Mejo Mango Cup Pudding',
    category: 'Frozen & Dessert Items',
    description: 'Six cups of mango pudding in one pack.',
    packs: [pack('6 cups of 40 g', 12, 'pack', 'carton')],
  },
  {
    id: 'dish-wash',
    name: 'Mejo Dish Wash Liquid',
    category: 'Cleaning Products',
    description: 'Tough on dirt, gentle on shine.',
    packs: [pack('300 g', 48, 'bottle', 'carton'), pack('500 ml', 24, 'bottle', 'carton')],
  },
  {
    id: 'vim-bar',
    name: 'Mejo Vim Bar',
    category: 'Cleaning Products',
    description: 'A lemon dish washing bar that cuts grease.',
    packs: [pack('80 g', 48, 'bar', 'carton'), pack('300 g', 24, 'bar', 'carton')],
  },
  {
    id: 'toilet-cleaner',
    name: 'Mejo Toilet Cleaner',
    category: 'Cleaning Products',
    description: 'Toilet cleaner with an angled neck that reaches under the rim.',
    packs: [pack('500 ml', 24, 'bottle', 'carton'), pack('750 ml', 18, 'bottle', 'carton')],
  },
  {
    id: 'tiles-cleaner',
    name: 'Mejo Tiles Cleaner',
    category: 'Cleaning Products',
    description: 'Cleaner for tiled floors and walls.',
    packs: [pack('500 ml', 24, 'bottle', 'carton'), pack('750 ml', 18, 'bottle', 'carton')],
  },
  {
    id: 'hand-wash-soap',
    name: 'Mejo Hand Wash Soap',
    category: 'Personal Care',
    description: 'Mini lemon soap, soft on hands.',
    packs: [pack('Pack of 24', 24, 'pack', 'carton')],
  },
  {
    id: 'beauty-soap',
    name: 'Mejo Beauty Soap',
    category: 'Personal Care',
    description: 'A pink beauty bar for everyday use.',
    packs: [pack('30 g', 144, 'bar', 'carton')],
  },
  {
    id: 'super-power-coil',
    name: 'Mejo Super Power Coil',
    category: 'Insect Repellent',
    description: 'Jumbo mosquito coils, ten in a box.',
    packs: [pack('Box of 10', 30, 'box', 'carton')],
  },
  {
    id: 'power-booster-coil',
    name: 'Mejo Power Booster Coil',
    category: 'Insect Repellent',
    description: 'Mosquito coils, ten in a box.',
    packs: [pack('Box of 10', 30, 'box', 'carton')],
  },
]

const files = import.meta.glob('../assets/products/*.webp', { eager: true, query: '?url', import: 'default' })

export const findProduct = (id) => products.find((product) => product.id === id)
export const productImage = (id) => files[`../assets/products/${id}.webp`]
