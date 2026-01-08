
import { MenuItem, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Contact', href: '#contact' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: 'Truffle Burrata',
    description: 'Fresh burrata, shaved black truffle, heirloom tomatoes, basil pesto.',
    price: '$18',
    category: 'Appetizer',
    image: 'https://picsum.photos/seed/food1/400/300'
  },
  {
    id: 2,
    name: 'Pan-Seared Scallops',
    description: 'Hokkaido scallops, cauliflower purée, crispy prosciutto, lemon butter.',
    price: '$22',
    category: 'Appetizer',
    image: 'https://picsum.photos/seed/food2/400/300'
  },
  {
    id: 3,
    name: 'Wagyu Ribeye',
    description: 'A5 Wagyu, garlic mash, glazed carrots, red wine reduction.',
    price: '$65',
    category: 'Main',
    image: 'https://picsum.photos/seed/food3/400/300'
  },
  {
    id: 4,
    name: 'Lobster Thermidor',
    description: 'Atlantic lobster, brandy cream sauce, gruyère crust, herb salad.',
    price: '$52',
    category: 'Main',
    image: 'https://picsum.photos/seed/food4/400/300'
  },
  {
    id: 5,
    name: 'Valrhona Chocolate Fondant',
    description: 'Molten chocolate cake, Madagascar vanilla bean gelato, berry coulis.',
    price: '$14',
    category: 'Dessert',
    image: 'https://picsum.photos/seed/food5/400/300'
  },
  {
    id: 6,
    name: 'Lemon Yuzu Tart',
    description: 'Crisp pastry, yuzu curd, torched meringue, mint.',
    price: '$12',
    category: 'Dessert',
    image: 'https://picsum.photos/seed/food6/400/300'
  },
  {
    id: 7,
    name: 'The Old Fashioned',
    description: 'Premium bourbon, angostura bitters, orange peel, luxardo cherry.',
    price: '$16',
    category: 'Beverage',
    image: 'https://picsum.photos/seed/food7/400/300'
  }
];
