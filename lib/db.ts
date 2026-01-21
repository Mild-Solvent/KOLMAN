import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data', 'products.json');

// Ensure data directory exists
const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

interface Database {
  products: Product[];
  nextId: number;
}

// Initialize database with seed data if it doesn't exist
function initializeDatabase(): Database {
  const initialData: Database = {
    nextId: 7,
    products: [
      {
        id: 1,
        name: 'Margherita',
        description: 'Classic tomato sauce, fresh mozzarella, and basil',
        price: 12.99,
        image: '/pizzas/margherita.png',
        category: 'Classic'
      },
      {
        id: 2,
        name: 'Pepperoni',
        description: 'Tomato sauce, mozzarella, and spicy pepperoni',
        price: 14.99,
        image: '/pizzas/pepperoni.png',
        category: 'Classic'
      },
      {
        id: 3,
        name: 'Hawaiian',
        description: 'Tomato sauce, mozzarella, ham, and pineapple',
        price: 13.99,
        image: '/pizzas/hawaiian.png',
        category: 'Specialty'
      },
      {
        id: 4,
        name: 'Veggie Supreme',
        description: 'Tomato sauce, mozzarella, peppers, mushrooms, olives, and onions',
        price: 13.49,
        image: '/pizzas/veggie.png',
        category: 'Vegetarian'
      },
      {
        id: 5,
        name: 'BBQ Chicken',
        description: 'BBQ sauce, mozzarella, grilled chicken, and red onions',
        price: 15.99,
        image: '/pizzas/bbq-chicken.png',
        category: 'Specialty'
      },
      {
        id: 6,
        name: 'Quattro Formaggi',
        description: 'Four cheese blend: mozzarella, gorgonzola, parmesan, and ricotta',
        price: 16.49,
        image: '/pizzas/quattro-formaggi.png',
        category: 'Gourmet'
      }
    ]
  };

  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
  }

  return initialData;
}

function readDatabase(): Database {
  if (!fs.existsSync(dbPath)) {
    return initializeDatabase();
  }
  const data = fs.readFileSync(dbPath, 'utf-8');
  return JSON.parse(data);
}

function writeDatabase(db: Database): void {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

export function getAllProducts(): Product[] {
  const db = readDatabase();
  return db.products.sort((a, b) => {
    if (a.category === b.category) {
      return a.name.localeCompare(b.name);
    }
    return a.category.localeCompare(b.category);
  });
}

export function getProductById(id: number): Product | undefined {
  const db = readDatabase();
  return db.products.find(p => p.id === id);
}

export function updateProduct(id: number, data: Partial<Omit<Product, 'id'>>): void {
  const db = readDatabase();
  const index = db.products.findIndex(p => p.id === id);

  if (index !== -1) {
    db.products[index] = { ...db.products[index], ...data };
    writeDatabase(db);
  }
}

export function createProduct(product: Omit<Product, 'id'>): number {
  const db = readDatabase();
  const newProduct: Product = {
    ...product,
    id: db.nextId
  };

  db.products.push(newProduct);
  db.nextId++;
  writeDatabase(db);

  return newProduct.id;
}

export function deleteProduct(id: number): void {
  const db = readDatabase();
  db.products = db.products.filter(p => p.id !== id);
  writeDatabase(db);
}
