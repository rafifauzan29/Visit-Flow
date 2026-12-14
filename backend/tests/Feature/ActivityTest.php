<?php

use App\Models\User;
use App\Models\Entity;
use App\Models\Activity;
use Database\Seeders\DatabaseSeeder;

beforeEach(function () {
    $this->seed(DatabaseSeeder::class);

    $user = User::where('email', 'demo@visitflow.test')
        ->firstOrFail();

    $this->actingAs($user, 'web');
});

test('user can retrieve activities and summary', function () {
    $this->getJson('/api/activities')
        ->assertOk()
        ->assertJsonCount(12, 'data')
        ->assertJsonPath('summary.total', 12)
        ->assertJsonPath('summary.visited', 7)
        ->assertJsonPath('summary.not_visited', 5)
        ->assertJsonStructure([
            'data' => [
                '*' => [
                    'id',
                    'segment',
                    'visit_date',
                    'status',
                    'sales_name',
                    'entity' => [
                        'name',
                        'type',
                        'region',
                    ],
                ],
            ],
        ]);
});

test('activities can be filtered by segment', function () {
    $this->getJson('/api/activities?segment=B2B')
        ->assertOk()
        ->assertJsonCount(7, 'data')
        ->assertJsonPath('summary.total', 7);
});

test('activities can be filtered by status', function () {
    $this->getJson('/api/activities?status=VISITED')
        ->assertOk()
        ->assertJsonCount(7, 'data')
        ->assertJsonPath('summary.visited', 7)
        ->assertJsonPath('summary.not_visited', 0);
});

test('activities can be searched by entity name', function () {
    $this->getJson('/api/activities?search=Melati')
        ->assertOk()
        ->assertJsonCount(2, 'data')
        ->assertJsonPath('summary.total', 2);
});

test('multiple activity filters can be combined', function () {
    $response = $this->getJson(
        '/api/activities?segment=B2B'
        . '&status=VISITED'
        . '&from=2026-12-02'
        . '&to=2026-12-09'
        . '&search=PT'
    );

    $response->assertOk()
        ->assertJsonCount(2, 'data')
        ->assertJsonPath('summary.total', 2)
        ->assertJsonPath('summary.visited', 2)
        ->assertJsonPath('summary.not_visited', 0)
        ->assertJsonFragment([
            'visit_date' => '2026-12-02',
        ])
        ->assertJsonFragment([
            'visit_date' => '2026-12-09',
        ]);
});

test('date filter includes both start and end dates', function () {
    $this->getJson(
        '/api/activities?from=2026-12-01&to=2026-12-03'
    )
        ->assertOk()
        ->assertJsonCount(3, 'data')
        ->assertJsonFragment([
            'visit_date' => '2026-12-01',
        ])
        ->assertJsonFragment([
            'visit_date' => '2026-12-03',
        ]);
});

test('invalid date range is rejected', function () {
    $this->getJson(
        '/api/activities?from=2026-12-20&to=2026-12-01'
    )
        ->assertUnprocessable()
        ->assertJsonValidationErrors('to');
});

test('activity search returns empty data and zero summary', function () {
    $this->getJson('/api/activities?search=xyz123')
        ->assertOk()
        ->assertJsonCount(0, 'data')
        ->assertJsonPath('summary.total', 0)
        ->assertJsonPath('summary.visited', 0)
        ->assertJsonPath('summary.not_visited', 0);
});

test('user can create a visit plan', function () {
    $entity = Entity::where('is_master', true)
        ->firstOrFail();

    $response = $this->postJson('/api/activities', [
        'entityId' => $entity->id,
        'segment' => $entity->segment,
        'visitDate' => '2026-12-25',
        'salesName' => 'Rafi',
    ]);

    $response->assertCreated()
        ->assertJsonPath('data.status', 'NOT_VISITED')
        ->assertJsonPath('data.sales_name', 'Rafi')
        ->assertJsonPath('data.entity_id', $entity->id);

    $this->assertDatabaseHas('activities', [
        'id' => $response->json('data.id'),
        'entity_id' => $entity->id,
        'status' => 'NOT_VISITED',
        'sales_name' => 'Rafi',
    ]);
});

test('creating activity requires valid input', function () {
    $this->postJson('/api/activities', [])
        ->assertUnprocessable()
        ->assertJsonValidationErrors([
            'entityId',
            'segment',
            'visitDate',
        ]);
});

test('activity with mismatched segment is rejected', function () {
    $entity = Entity::where('segment', 'B2B')
        ->firstOrFail();

    $this->postJson('/api/activities', [
        'entityId' => $entity->id,
        'segment' => 'B2G',
        'visitDate' => '2026-12-25',
        'salesName' => 'Rafi',
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('segment');
});

test('user can mark activity as visited', function () {
    $activity = Activity::where('status', 'NOT_VISITED')
        ->firstOrFail();

    $this->patchJson('/api/activities/' . $activity->id, [
        'status' => 'VISITED',
    ])
        ->assertOk()
        ->assertJsonPath('data.status', 'VISITED');

    $this->assertDatabaseHas('activities', [
        'id' => $activity->id,
        'status' => 'VISITED',
    ]);
});

test('user can change activity back to not visited', function () {
    $activity = Activity::where('status', 'VISITED')
        ->firstOrFail();

    $this->patchJson('/api/activities/' . $activity->id, [
        'status' => 'NOT_VISITED',
    ])
        ->assertOk()
        ->assertJsonPath('data.status', 'NOT_VISITED');

    $this->assertDatabaseHas('activities', [
        'id' => $activity->id,
        'status' => 'NOT_VISITED',
    ]);
});

test('invalid activity status is rejected', function () {
    $activity = Activity::firstOrFail();

    $this->patchJson('/api/activities/' . $activity->id, [
        'status' => 'COMPLETED',
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('status');
});

test('user cannot update activity owned by another user', function () {
    $otherUser = User::create([
        'name' => 'Other User',
        'email' => 'other@visitflow.test',
        'password' => 'OtherPassword123',
    ]);

    $entity = Entity::firstOrFail();

    $activity = Activity::create([
        'user_id' => $otherUser->id,
        'entity_id' => $entity->id,
        'segment' => $entity->segment,
        'visit_date' => '2026-12-25',
        'status' => 'NOT_VISITED',
        'sales_name' => 'Other Sales',
    ]);

    $this->patchJson('/api/activities/' . $activity->id, [
        'status' => 'VISITED',
    ])->assertNotFound();

    $this->assertDatabaseHas('activities', [
        'id' => $activity->id,
        'status' => 'NOT_VISITED',
    ]);
});

test('user cannot retrieve another users activities', function () {
    $otherUser = User::create([
        'name' => 'Other User',
        'email' => 'other@visitflow.test',
        'password' => 'OtherPassword123',
    ]);

    $entity = Entity::firstOrFail();

    $activity = Activity::create([
        'user_id' => $otherUser->id,
        'entity_id' => $entity->id,
        'segment' => $entity->segment,
        'visit_date' => '2026-12-25',
        'status' => 'NOT_VISITED',
        'sales_name' => 'Other Sales',
    ]);

    $this->getJson('/api/activities')
        ->assertOk()
        ->assertJsonCount(12, 'data')
        ->assertJsonMissing([
            'id' => $activity->id,
            'sales_name' => 'Other Sales',
        ]);
});
