import { Head, router } from '@inertiajs/react';
import Layout from '../../layouts/Layout';

interface CartItem {
    id: number;
    product: { id: number; name: string; price: number };
    quantity: number;
    price: number;
}

interface Cart {
    id: number;
    items: CartItem[];
}

interface Props {
    cart: Cart;
}

export default function Cart({ cart }: Props) {
    const itemsCount = cart.items.reduce(
        (sum, it) => sum + (it.quantity || 0),
        0,
    );
    const subtotal = cart.items.reduce(
        (sum, it) => sum + it.quantity * (it.price ?? it.product.price),
        0,
    );
    const updateQty = (itemId: number, qty: number) => {
        router.post(`/cart/update/${itemId}`, { quantity: qty });
    };

    const removeItem = (itemId: number) => {
        router.delete(`/cart/remove/${itemId}`);
    };

    return (
        <Layout>
            <Head title="Cart" />
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-800">
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="text-xl font-semibold">
                                    Your Cart
                                </h2>
                                <div className="text-sm text-muted-foreground">
                                    {itemsCount} item
                                    {itemsCount !== 1 ? 's' : ''}
                                </div>
                            </div>
                            {cart.items.length === 0 ? (
                                <div className="py-12 text-center">
                                    <p className="text-gray-600">
                                        Your cart is empty.
                                    </p>
                                </div>
                            ) : (
                                <div className="grid gap-6 lg:grid-cols-3">
                                    <div className="space-y-4 lg:col-span-2">
                                        {cart.items.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex items-center justify-between rounded-lg border bg-white p-4 shadow-sm"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-300">
                                                        Img
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-gray-800">
                                                            {item.product.name}
                                                        </div>
                                                        <div className="text-sm text-gray-500">
                                                            ${item.price} each
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <input
                                                        type="number"
                                                        min={1}
                                                        value={item.quantity}
                                                        onChange={(e) =>
                                                            updateQty(
                                                                item.id,
                                                                Number(
                                                                    e.target
                                                                        .value,
                                                                ),
                                                            )
                                                        }
                                                        className="w-20 rounded border border-gray-200 px-3 py-1 text-sm"
                                                    />
                                                    <button
                                                        onClick={() =>
                                                            removeItem(item.id)
                                                        }
                                                        className="text-sm text-red-600"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <aside className="rounded-lg border bg-white p-4 shadow-sm">
                                        <h3 className="text-lg font-semibold">
                                            Order summary
                                        </h3>
                                        <div className="mt-4 space-y-2">
                                            <div className="flex items-center justify-between text-sm text-gray-600">
                                                <span>
                                                    Items ({itemsCount})
                                                </span>
                                                <span>
                                                    ${subtotal.toFixed(2)}
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm text-gray-600">
                                                <span>Shipping</span>
                                                <span>Free</span>
                                            </div>
                                            <div className="mt-3 flex items-center justify-between border-t pt-3 font-bold text-gray-800">
                                                <span>Total</span>
                                                <span>
                                                    ${subtotal.toFixed(2)}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="mt-6">
                                            <button
                                                onClick={() =>
                                                    router.get('/checkout')
                                                }
                                                className="w-full rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                                            >
                                                Proceed to checkout
                                            </button>
                                        </div>
                                    </aside>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
