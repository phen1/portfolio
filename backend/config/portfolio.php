<?php

return [
    'cache_ttl' => (int) env('PORTFOLIO_CACHE_TTL', 300),
    'frontend_url' => rtrim((string) env('FRONTEND_URL', 'http://localhost:3010'), '/'),
    'admin' => [
        'default_name' => env('ADMIN_DEFAULT_NAME', 'Portfolio Admin'),
        'default_email' => env('ADMIN_DEFAULT_EMAIL', 'admin@portfolio.local'),
        'default_password' => env('ADMIN_DEFAULT_PASSWORD', 'ChangeMeStrongPassword123!'),
    ],
];
