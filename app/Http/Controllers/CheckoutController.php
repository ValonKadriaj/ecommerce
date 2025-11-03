<?php

namespace App\Http\Controllers;

use App\Http\Controllers\CartController;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    public function index()
    {
        $cart = app(CartController::class)->getOrCreateCart();
        
        if ($cart->items->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty');
        }

        return Inertia::render('Checkout/Index', [
            'cart' => $cart->load('items.product'),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'postal_code' => 'required|string|max:20',
            'country' => 'required|string|max:255',
        ]);

        $cart = app(CartController::class)->getOrCreateCart();

        if ($cart->items->isEmpty()) {
            return back()->with('error', 'Your cart is empty');
        }

        try {
            DB::beginTransaction();

            $order = Order::create([
                'user_id' => auth()->id(),
                'status' => 'pending',
                'total_amount' => $cart->total,
                'shipping_name' => $validated['name'],
                'shipping_email' => $validated['email'],
                'shipping_address' => $validated['address'],
                'shipping_city' => $validated['city'],
                'shipping_postal_code' => $validated['postal_code'],
                'shipping_country' => $validated['country'],
            ]);

            foreach ($cart->items as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item->product_id,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->price,
                    'subtotal' => $item->price * $item->quantity,
                ]);

                $item->product->decrement('stock', $item->quantity);
            }

            $cart->items()->delete();
            $cart->delete();
            Session::forget('cart_id');

            DB::commit();

            session()->flash('success', 'Order placed successfully!');
            return Inertia::location(route('home'));

        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'something went wrong while processing your order. Please try again.');
        }
    }
}
