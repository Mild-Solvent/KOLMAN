'use client';

import { useState } from 'react';

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

interface AdminProductRowProps {
    product: Product;
    onUpdate: (id: number, updates: Partial<Product>) => void;
    onDelete: (id: number) => void;
}

export default function AdminProductRow({ product, onUpdate, onDelete }: AdminProductRowProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedPrice, setEditedPrice] = useState(product.price.toString());

    const handleSave = () => {
        onUpdate(product.id, { price: parseFloat(editedPrice) });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditedPrice(product.price.toString());
        setIsEditing(false);
    };

    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete ${product.name}?`)) {
            onDelete(product.id);
        }
    };

    return (
        <tr className="border-b border-slate-700 hover:bg-slate-800/50 transition-colors">
            <td className="px-6 py-4 text-slate-300">{product.id}</td>
            <td className="px-6 py-4">
                <div className="flex items-center space-x-3">
                    <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                    <span className="font-semibold text-white">{product.name}</span>
                </div>
            </td>
            <td className="px-6 py-4 text-slate-400 max-w-xs truncate">{product.description}</td>
            <td className="px-6 py-4">
                {isEditing ? (
                    <input
                        type="number"
                        step="0.01"
                        value={editedPrice}
                        onChange={(e) => setEditedPrice(e.target.value)}
                        className="bg-slate-700 text-white px-3 py-1 rounded-lg w-24 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                ) : (
                    <span className="text-orange-400 font-bold">${product.price.toFixed(2)}</span>
                )}
            </td>
            <td className="px-6 py-4">
                <span className="bg-slate-700 text-slate-300 px-3 py-1 rounded-full text-sm">
                    {product.category}
                </span>
            </td>
            <td className="px-6 py-4">
                <div className="flex space-x-2">
                    {isEditing ? (
                        <>
                            <button
                                onClick={handleSave}
                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm transition-colors"
                            >
                                Save
                            </button>
                            <button
                                onClick={handleCancel}
                                className="bg-slate-600 hover:bg-slate-700 text-white px-3 py-1 rounded-lg text-sm transition-colors"
                            >
                                Cancel
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={() => setIsEditing(true)}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm transition-colors"
                            >
                                Edit
                            </button>
                            <button
                                onClick={handleDelete}
                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm transition-colors"
                            >
                                Delete
                            </button>
                        </>
                    )}
                </div>
            </td>
        </tr>
    );
}
