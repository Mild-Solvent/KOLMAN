import { NextResponse } from 'next/server';
import { getAllProducts, createProduct } from '@/lib/db';

export async function GET() {
    try {
        const products = getAllProducts();
        return NextResponse.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, description, price, image, category } = body;

        if (!name || !description || !price || !image || !category) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const id = createProduct({ name, description, price: parseFloat(price), image, category });
        return NextResponse.json({ id, message: 'Product created successfully' }, { status: 201 });
    } catch (error) {
        console.error('Error creating product:', error);
        return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
    }
}
