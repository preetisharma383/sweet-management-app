// Define the type for a Product to ensure type safety.
export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  imageUrl: string;
}

// An array of sample product data with real images from a stable Unsplash source.
export const sampleProducts: Product[] = [
  {
    id: 'prod_1',
    name: 'Classic Gulab Jamun',
    description: 'Soft, spongy milk solids soaked in a fragrant rose-flavored sugar syrup. A timeless Indian delicacy, best served warm.',
    category: 'Indian Sweets',
    imageUrl: 'https://source.unsplash.com/random/400x300/?gulab-jamun',
  },
  {
    id: 'prod_2',
    name: 'Assorted Macarons',
    description: 'Delicate French meringue-based cookies with a crisp shell and a chewy, flavorful center. Filled with a variety of ganaches and creams.',
    category: 'French Bakery',
    imageUrl: 'https://source.unsplash.com/random/400x300/?macarons',
  },
  {
    id: 'prod_3',
    name: 'Molten Chocolate Lava Cake',
    description: 'A rich, moist chocolate cake with a gooey, warm chocolate center that melts out with the first spoon. The ultimate indulgence.',
    category: 'Bakery / Chocolate',
    imageUrl: 'https://source.unsplash.com/random/400x300/?lava-cake',
  },
  {
    id: 'prod_4',
    name: 'New York Cheesecake',
    description: 'A dense, smooth, and creamy cheesecake with a tangy flavor and a graham cracker crust. A perfect balance of richness and lightness.',
    category: 'American Desserts',
    imageUrl: 'https://source.unsplash.com/random/400x300/?cheesecake',
  },
  {
    id: 'prod_5',
    name: 'Spongy Rasgulla',
    description: 'Spongy, cottage cheese dumplings cooked in a light sugar syrup. A sweet and satisfying dessert that is soft and juicy.',
    category: 'Indian Sweets',
    imageUrl: 'https://source.unsplash.com/random/400x300/?rasgulla',
  },
  {
    id: 'prod_6',
    name: 'Italian Tiramisu',
    description: 'Layers of coffee-soaked ladyfingers, rich mascarpone cream, and cocoa powder. A sophisticated and elegant classic dessert.',
    category: 'Italian Desserts',
    imageUrl: 'https://source.unsplash.com/random/400x300/?tiramisu',
  },
  {
    id: 'prod_7',
    name: 'Matcha Mochi',
    description: 'Chewy Japanese rice cake filled with a sweet red bean paste and a dusting of green matcha powder. A delicate and unique treat.',
    category: 'Japanese Sweets',
    imageUrl: 'https://source.unsplash.com/random/400x300/?mochi',
  },
];
