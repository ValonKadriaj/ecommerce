<?php

namespace App\Models;

use App\Jobs\LowStockNotification;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $guarded  = [
        'id',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'stock' => 'integer',
        'low_stock_threshold' => 'integer',
    ];

    public function isLowStock(): bool
    {
        return $this->stock <= $this->low_stock_threshold;
    }

    protected static function booted(): void
    {
        static::updated(function (Product $product) {
            if ($product->isLowStock() && $product->wasChanged('stock')) {
                LowStockNotification::dispatch($product);
            }
        });
    }
}
