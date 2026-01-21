import { getAllProducts } from '@/lib/db';
import ProductCard from '@/components/ProductCard';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const products = getAllProducts();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-900/50 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
                🍕 Pizza Paradise
              </h1>
              <p className="text-slate-400 mt-1">Delicious pizzas made with love</p>
            </div>
            <a
              href="/admin"
              className="bg-slate-700/50 hover:bg-slate-600/50 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-200 border border-slate-600 hover:border-slate-500"
            >
              Admin Panel
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-4">
            Our Menu
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Explore our selection of handcrafted pizzas, made fresh daily with premium ingredients
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              image={product.image}
              category={product.category}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/50 border-t border-slate-700/50 mt-20">
        <div className="container mx-auto px-6 py-8 text-center text-slate-400">
          <p>© 2026 Pizza Paradise. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
