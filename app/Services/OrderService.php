<?php

namespace App\Services;

use Carbon\CarbonInterface;

class OrderService
{
    public function isPOAvailable(CarbonInterface $time): bool
    {
        return $time->hour >= 9 && $time->hour < 12;
    }

    /**
     * Great-circle distance in kilometres between the store and a delivery point.
     */
    public function distanceKm(float $lat, float $lng): float
    {
        $storeLat = (float) config('casayur.store.lat', -6.9141);
        $storeLng = (float) config('casayur.store.lng', 109.3789);

        $earthRadiusKm = 6371.0;
        $latFrom = deg2rad($storeLat);
        $latTo = deg2rad($lat);
        $latDelta = $latTo - $latFrom;
        $lngDelta = deg2rad($lng - $storeLng);

        $a = sin($latDelta / 2) ** 2
            + cos($latFrom) * cos($latTo) * sin($lngDelta / 2) ** 2;

        return $earthRadiusKm * 2 * atan2(sqrt($a), sqrt(1 - $a));
    }

    public function shippingCost(string $category, float $distanceKm, string $method): int
    {
        if ($method === 'pickup') {
            return 0;
        }

        if ($distanceKm <= 5.0) {
            return 0;
        }

        return (int) (ceil($distanceKm) * 2000);
    }

    public function codAvailable(float $distanceKm): bool
    {
        return $distanceKm <= (float) config('casayur.max_cod_km', 5.0);
    }
}
