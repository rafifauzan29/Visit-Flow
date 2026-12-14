<?php

use App\Models\User;
use Database\Seeders\UserSeeder;

beforeEach(function () {
    $this->seed(UserSeeder::class);
});

test('guest cannot access protected API', function () {
    $this->getJson('/api/user')
        ->assertUnauthorized();

    $this->getJson('/api/entities')
        ->assertUnauthorized();

    $this->getJson('/api/activities')
        ->assertUnauthorized();
});

test('user can login with valid credentials', function () {
    $response = $this->postJson('/login', [
        'email' => 'demo@visitflow.test',
        'password' => 'Visitflow123@',
    ]);

    $response->assertOk()
        ->assertJsonPath('message', 'Login successful.')
        ->assertJsonPath('user.email', 'demo@visitflow.test')
        ->assertJsonMissingPath('user.password');

    $this->assertAuthenticated('web');
});

test('user cannot login with invalid password', function () {
    $this->postJson('/login', [
        'email' => 'demo@visitflow.test',
        'password' => 'wrong-password',
    ])->assertUnauthorized();

    $this->assertGuest('web');
});

test('login requires email and password', function () {
    $this->postJson('/login', [])
        ->assertUnprocessable()
        ->assertJsonValidationErrors([
            'email',
            'password',
        ]);
});

test('authenticated user can retrieve their profile', function () {
    $user = User::where('email', 'demo@visitflow.test')
        ->firstOrFail();

    $this->actingAs($user, 'web')
        ->getJson('/api/user')
        ->assertOk()
        ->assertJsonPath('email', $user->email)
        ->assertJsonMissingPath('password')
        ->assertJsonMissingPath('remember_token');
});

test('authenticated user can logout', function () {
    $user = User::where('email', 'demo@visitflow.test')
        ->firstOrFail();

    $this->actingAs($user, 'web')
        ->postJson('/logout')
        ->assertOk()
        ->assertJsonPath('message', 'Logout successful.');

    $this->assertGuest('web');
});
