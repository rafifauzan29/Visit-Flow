<?php

use App\Models\User;
use App\Models\Entity;
use Database\Seeders\DatabaseSeeder;

beforeEach(function () {
    $this->seed(DatabaseSeeder::class);

    $user = User::where('email', 'demo@visitflow.test')
        ->firstOrFail();

    $this->actingAs($user, 'web');
});

test('user can retrieve master entities', function () {
    $this->getJson('/api/entities')
        ->assertOk()
        ->assertJsonCount(8, 'data')
        ->assertJsonPath('source', 'master');
});

test('entities can be filtered by segment', function () {
    $this->getJson('/api/entities?segment=B2B')
        ->assertOk()
        ->assertJsonCount(4, 'data')
        ->assertJsonPath('source', 'master');

    $this->getJson('/api/entities?segment=B2G')
        ->assertOk()
        ->assertJsonCount(4, 'data')
        ->assertJsonPath('source', 'master');
});

test('entities can be searched by name', function () {
    $this->getJson('/api/entities?search=Maju')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath(
            'data.0.name',
            'PT Maju Mundur Tekno'
        );
});

test('entities with same name and different types remain distinct', function () {
    $response = $this->getJson('/api/entities?search=Melati');

    $response->assertOk()
        ->assertJsonCount(2, 'data')
        ->assertJsonFragment([
            'name' => 'Melati',
            'type' => 'Instansi',
        ])
        ->assertJsonFragment([
            'name' => 'Melati',
            'type' => 'Perusahaan',
        ]);
});

test('entity search falls back to visit history', function () {
    $this->getJson(
        '/api/entities?segment=B2B&search=Solusi'
    )
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('source', 'history')
        ->assertJsonPath(
            'data.0.name',
            'PT Solusi Inovatif'
        );
});

test('fallback does not return duplicate entities', function () {
    $this->getJson('/api/entities?search=Solusi')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('source', 'history');
});

test('non master entity without visit history is not returned', function () {
    Entity::create([
        'name' => 'PT Tanpa Riwayat',
        'type' => 'Perusahaan',
        'segment' => 'B2B',
        'region' => 'Bandung',
        'is_master' => false,
    ]);

    $this->getJson('/api/entities?search=Tanpa Riwayat')
        ->assertOk()
        ->assertJsonCount(0, 'data')
        ->assertJsonPath('source', null);
});

test('entity search returns empty data when no match exists', function () {
    $this->getJson('/api/entities?search=xyz123')
        ->assertOk()
        ->assertJsonCount(0, 'data')
        ->assertJsonPath('source', null);
});

test('invalid entity segment is rejected', function () {
    $this->getJson('/api/entities?segment=B2C')
        ->assertUnprocessable()
        ->assertJsonValidationErrors('segment');
});
