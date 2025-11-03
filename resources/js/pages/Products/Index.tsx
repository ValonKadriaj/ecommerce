import { Head, router } from '@inertiajs/react';
import { useDebouncedCallback } from 'use-debounce';
import Layout from '../../layouts/Layout';

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
}

interface Props {
    products: Product[];
    filters: {
        search: string;
    };
}

export default function Products({ products, filters }: Props) {
    const handleSearch = useDebouncedCallback((value: string) => {
        router.get(
            '/',
            { search: value },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    }, 300);

    const handleAddToCart = (productId: number) => {
        router.post(
            '/cart/add',
            {
                product_id: productId,
                quantity: 1,
            },
            {
                preserveScroll: true,
                preserveState: true,
            },
        );
    };

    return (
        <Layout>
            <Head title="Products" />
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="p-6">
                        {/* Search Bar */}
                        <div className="mb-6">
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-500 placeholder-gray-400 shadow-sm focus:ring-2 focus:ring-indigo-200 focus:outline-none"
                                defaultValue={filters.search}
                                onChange={(e) => handleSearch(e.target.value)}
                            />
                        </div>

                        {/* Products Grid */}
                        {products.length === 0 ? (
                            <div className="py-12 text-center">
                                <p className="text-gray-600">
                                    No products found.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {products.map((product) => (
                                    <div
                                        key={product.id}
                                        className="relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow transition-shadow duration-150 hover:shadow-lg"
                                    >
                                        {/* Image placeholder */}
                                        <div className="flex h-40 items-center justify-center bg-gray-50">
                                            <div className="text-gray-300">
                                                Image
                                            </div>
                                        </div>

                                        <div className="p-5">
                                            <div className="flex items-start justify-between">
                                                <h3 className="text-lg font-semibold text-gray-800">
                                                    {product.name}
                                                </h3>
                                                <div className="text-lg font-bold text-indigo-600">
                                                    ${product.price}
                                                </div>
                                            </div>

                                            <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                                                {product.description}
                                            </p>

                                            <div className="mt-4 flex items-center justify-between gap-4">
                                                <div className="text-sm text-gray-500">
                                                    Stock: {product.stock}
                                                </div>
                                                <button
                                                    onClick={() =>
                                                        handleAddToCart(
                                                            product.id,
                                                        )
                                                    }
                                                    disabled={
                                                        product.stock === 0
                                                    }
                                                    className="ml-auto rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-200 disabled:opacity-50"
                                                >
                                                    {product.stock === 0
                                                        ? 'Out of Stock'
                                                        : 'Add to Cart'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
