<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Inertia\Inertia;
use App\Models\Cart;
use Illuminate\Support\Facades\Session;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Inertia::share([
            'cart' => function () {
                $cartId = Session::get('cart_id');
                if (!$cartId) {
                    return ['itemsCount' => 0];
                }
                
                // session stores the cart's session identifier (uuid),
                // so find by session_id instead of primary id
                $cart = Cart::with('items')->where('session_id', $cartId)->first();
                if (!$cart) {
                    return ['itemsCount' => 0];
                }

                return [
                    'itemsCount' => $cart->items->sum('quantity')
                ];
            },
            'flash' => function () {
                return [
                    'success' => Session::get('success'),
                    'error' => Session::get('error'),
                ];
            },
        ]);
    }
}
