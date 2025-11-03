<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class DailySalesReport extends Notification
{
    use Queueable;

    protected array $reportData;

    public function __construct(array $reportData)
    {
        $this->reportData = $reportData;
    }

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $message = (new MailMessage)
            ->subject('Daily Sales Report - ' . now()->toDateString())
            ->line('Here is your daily sales report:')
            ->line('Total Orders: ' . $this->reportData['total_orders'])
            ->line('Total Revenue: $' . number_format($this->reportData['total_revenue'], 2))
            ->line('Best Selling Products:');

        foreach ($this->reportData['best_sellers'] as $product) {
            $message->line("- {$product['name']}: {$product['quantity']} units sold");
        }

        return $message
            ->line('Thank you for using our application!');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }
}
