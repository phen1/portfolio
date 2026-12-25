<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email = (string) config('portfolio.admin.default_email', 'admin@portfolio.local');
        $name = (string) config('portfolio.admin.default_name', 'Portfolio Admin');
        $password = (string) config('portfolio.admin.default_password', 'ChangeMeStrongPassword123!');

        User::query()->updateOrCreate(
            ['email' => $email],
            [
                'name' => $name,
                'password' => Hash::make($password),
                'is_admin' => true,
                'email_verified_at' => now(),
            ]
        );
    }
}
