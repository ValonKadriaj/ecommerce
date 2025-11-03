<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name' => 'Laptop Pro X1',
                'description' => 'High-performance laptop with 16GB RAM and 512GB SSD',
                'price' => 1299.99,
                'stock' => 15,
                'low_stock_threshold' => 5
            ],
            [
                'name' => 'Wireless Earbuds',
                'description' => 'Premium wireless earbuds with noise cancellation',
                'price' => 149.99,
                'stock' => 30,
                'low_stock_threshold' => 10
            ],
            [
                'name' => 'Smart Watch Pro',
                'description' => 'Advanced smartwatch with health monitoring features',
                'price' => 299.99,
                'stock' => 8,
                'low_stock_threshold' => 10
            ],
            [
                'name' => 'Gaming Mouse',
                'description' => 'High-precision gaming mouse with RGB lighting',
                'price' => 79.99,
                'stock' => 25,
                'low_stock_threshold' => 8
            ],
            [
                'name' => '4K Monitor',
                'description' => '27-inch 4K Ultra HD Monitor with HDR',
                'price' => 499.99,
                'stock' => 12,
                'low_stock_threshold' => 5
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
