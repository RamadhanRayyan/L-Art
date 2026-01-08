
export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: 'Appetizer' | 'Main' | 'Dessert' | 'Beverage';
  image: string;
}

export interface NavLink {
  label: string;
  href: string;
}
