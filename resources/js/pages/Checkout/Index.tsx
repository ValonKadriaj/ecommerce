import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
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
    total: number;
}

interface Props {
    cart: Cart;
}

export default function Checkout({ cart }: Props) {
    const [form, setForm] = useState({
        name: '',
        email: '',
        address: '',
        city: '',
        postal_code: '',
        country: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        router.post('/checkout', form);
    };

    const subtotal = cart.items.reduce(
        (s, it) => s + it.quantity * (it.price ?? it.product.price),
        0,
    );

    return (
        <Layout>
            <Head title="Checkout" />
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="grid gap-8 lg:grid-cols-3">
                        <div className="lg:col-span-2">
                            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                                <div className="p-6 text-gray-800">
                                    <h2 className="mb-4 text-2xl font-semibold">
                                        Checkout
                                    </h2>

                                    <form
                                        onSubmit={submit}
                                        className="space-y-6"
                                    >
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                Name
                                            </label>
                                            <input
                                                name="name"
                                                type="text"
                                                autoComplete="name"
                                                value={form.name}
                                                onChange={(e) =>
                                                    setForm({
                                                        ...form,
                                                        name: e.currentTarget
                                                            .value,
                                                    })
                                                }
                                                className="mt-1 block w-full rounded-lg border border-gray-200 px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-200 focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                Email
                                            </label>
                                            <input
                                                name="email"
                                                type="email"
                                                autoComplete="email"
                                                value={form.email}
                                                onChange={(e) =>
                                                    setForm({
                                                        ...form,
                                                        email: e.currentTarget
                                                            .value,
                                                    })
                                                }
                                                className="mt-1 block w-full rounded-lg border border-gray-200 px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-200 focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                Address
                                            </label>
                                            <input
                                                name="address"
                                                type="text"
                                                autoComplete="street-address"
                                                value={form.address}
                                                onChange={(e) =>
                                                    setForm({
                                                        ...form,
                                                        address:
                                                            e.currentTarget
                                                                .value,
                                                    })
                                                }
                                                className="mt-1 block w-full rounded-lg border border-gray-200 px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-200 focus:outline-none"
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">
                                                    City
                                                </label>
                                                <input
                                                    name="city"
                                                    type="text"
                                                    autoComplete="address-level2"
                                                    value={form.city}
                                                    onChange={(e) =>
                                                        setForm({
                                                            ...form,
                                                            city: e
                                                                .currentTarget
                                                                .value,
                                                        })
                                                    }
                                                    className="mt-1 block w-full rounded-lg border border-gray-200 px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-200 focus:outline-none"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">
                                                    Postal Code
                                                </label>
                                                <input
                                                    name="postal_code"
                                                    type="text"
                                                    autoComplete="postal-code"
                                                    value={form.postal_code}
                                                    onChange={(e) =>
                                                        setForm({
                                                            ...form,
                                                            postal_code:
                                                                e.currentTarget
                                                                    .value,
                                                        })
                                                    }
                                                    className="mt-1 block w-full rounded-lg border border-gray-200 px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-200 focus:outline-none"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">
                                                    Country
                                                </label>
                                                <input
                                                    name="country"
                                                    type="text"
                                                    autoComplete="country-name"
                                                    value={form.country}
                                                    onChange={(e) =>
                                                        setForm({
                                                            ...form,
                                                            country:
                                                                e.currentTarget
                                                                    .value,
                                                        })
                                                    }
                                                    className="mt-1 block w-full rounded-lg border border-gray-200 px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-200 focus:outline-none"
                                                />
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <button
                                                type="submit"
                                                className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-6 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                                            >
                                                Place order
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>

                        <aside className="rounded-lg border bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-semibold">
                                Order summary
                            </h3>
                            <div className="mt-4 space-y-3">
                                {cart.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between text-sm text-gray-600"
                                    >
                                        <div>
                                            {item.product.name} x{' '}
                                            {item.quantity}
                                        </div>
                                        <div>
                                            $
                                            {(
                                                item.price * item.quantity
                                            ).toFixed(2)}
                                        </div>
                                    </div>
                                ))}

                                <div className="mt-3 flex items-center justify-between border-t pt-3 font-bold text-gray-800">
                                    <span>Total</span>
                                    <span>
                                        ${(cart.total ?? subtotal).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
