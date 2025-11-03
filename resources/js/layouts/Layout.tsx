import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ShoppingCart } from 'lucide-react';
import { PropsWithChildren, useEffect, useState } from 'react';

interface LayoutProps extends PropsWithChildren {
    cartItemsCount?: number;
}

export default function Layout({ children }: LayoutProps) {
    const page = usePage<{
        props: SharedData & { cart?: { itemsCount?: number } };
    }>();
    const cartCount = page.props.cart?.itemsCount ?? 0;
    const flash = (page.props as any).flash ?? {};
    const [toast, setToast] = useState<string | null>(null);

    useEffect(() => {
        if (flash?.success) {
            setToast(flash.success as string);
            const t = setTimeout(() => setToast(null), 3500);
            return () => clearTimeout(t);
        }

        if (flash?.error) {
            setToast(flash.error as string);
            const t = setTimeout(() => setToast(null), 3500);
            return () => clearTimeout(t);
        }
    }, [flash?.success, flash?.error]);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Top navigation */}
            <header className="bg-white shadow-sm">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <div className="flex items-center gap-6">
                            <Link
                                href="/"
                                className="text-2xl font-extrabold text-indigo-600"
                            >
                                Store
                            </Link>
                        </div>

                        <div className="flex items-center">
                            <Link
                                href="/cart"
                                className="relative inline-flex items-center gap-3 rounded-lg bg-indigo-600 px-3 py-2 text-white shadow hover:bg-indigo-700"
                            >
                                <ShoppingCart className="h-5 w-5" />
                                <span className="hidden text-sm font-medium sm:inline">
                                    Cart
                                </span>
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 inline-flex items-center justify-center rounded-full bg-red-600 px-2 py-0.5 text-xs font-medium text-white">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* Page Content */}
            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                {children}
            </main>

            {/* Toast */}
            {toast && (
                <div className="fixed top-6 right-6 z-50">
                    <div className="rounded-md bg-green-600 px-4 py-2 text-white shadow-lg">
                        {toast}
                    </div>
                </div>
            )}
        </div>
    );
}
