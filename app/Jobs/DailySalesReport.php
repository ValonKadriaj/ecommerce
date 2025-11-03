<?php

namespace App\Jobs;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\User;
use App\Notifications\DailySalesReport as DailySalesReportNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;

class DailySalesReport implements ShouldQueue
{
    use Queueable;

    public function handle(): void
    {
        $today = now();

       
        
        $totalRevenue = Order::whereDate('created_at', $today)->sum('total_amount');

        $bestSellers = OrderItem::join('orders', 'order_items.order_id', '=', 'orders.id')
            ->join('products', 'order_items.product_id', '=', 'products.id')
            ->whereDate('orders.created_at',$today)
            ->select(
                'products.name',
                DB::raw('SUM(order_items.quantity) as quantity')
            )
            ->groupBy('products.id', 'products.name')
            ->orderByDesc('quantity')
            ->limit(5)
            ->get()
            ->map(function ($item) {
                return [
                    'name' => $item->name,
                    'quantity' => $item->quantity,
                ];
            });

        // Prepare report data
        $reportData = [
            'total_orders' => Order::whereDate('created_at', $today)->count(),
            'total_revenue' => $totalRevenue,
            'best_sellers' => $bestSellers,
        ];

        $adminUsers = User::where('is_admin', true)->get();
        Notification::send($adminUsers, new DailySalesReportNotification($reportData));
    }
}
