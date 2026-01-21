import Image from 'next/image';

interface ProductCardProps {
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

export default function ProductCard({ name, description, price, image, category }: ProductCardProps) {
    return (
        <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-orange-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20">
            {/* Category Badge */}
            <div className="absolute top-4 right-4 bg-orange-500/20 backdrop-blur-sm px-3 py-1 rounded-full border border-orange-500/30">
                <span className="text-xs font-semibold text-orange-400">{category}</span>
            </div>

            {/* Pizza Image */}
            <div className="relative w-full aspect-square mb-4 rounded-xl overflow-hidden bg-slate-900/50">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>

            {/* Product Info */}
            <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white group-hover:text-orange-400 transition-colors">
                    {name}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-2">
                    {description}
                </p>
                <div className="flex items-center justify-between pt-2">
                    <span className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                        ${price.toFixed(2)}
                    </span>
                    <button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/50">
                        Order Now
                    </button>
                </div>
            </div>
        </div>
    );
}
