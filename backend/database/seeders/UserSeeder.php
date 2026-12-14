<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'demo@visitflow.test'],
            [
                'name' => 'Demo User',
                'password' => 'Visitflow123@',
            ]
        );
    }
}
