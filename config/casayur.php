<?php

return [
    'mapbox_token' => env('MAPBOX_TOKEN'),

    'store' => [
        'lat' => (float) env('CASAYUR_STORE_LAT', -6.9141),
        'lng' => (float) env('CASAYUR_STORE_LNG', 109.3789),
    ],

    'max_delivery_km' => (float) env('CASAYUR_MAX_DELIVERY_KM', 20.0),
    'max_cod_km' => (float) env('CASAYUR_MAX_COD_KM', 5.0),

    'manual_transfer' => [
        'bank_name' => env('CASAYUR_BANK_NAME'),
        'account_number' => env('CASAYUR_BANK_ACCOUNT'),
        'account_holder' => env('CASAYUR_BANK_HOLDER'),
    ],
];
