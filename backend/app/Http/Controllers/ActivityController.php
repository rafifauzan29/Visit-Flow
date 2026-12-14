<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use App\Models\Activity;
use App\Models\Entity;

class ActivityController extends Controller
{
    public function index(Request $request)
    {
        $validated = $request->validate([
            'segment' => ['nullable', 'in:B2B,B2G'],
            'status' => ['nullable', 'in:VISITED,NOT_VISITED'],
            'search' => ['nullable', 'string', 'max:255'],
            'from' => ['nullable', 'date_format:Y-m-d'],
            'to' => ['nullable', 'date_format:Y-m-d'],
        ]);

        if (
            !empty($validated['from']) &&
            !empty($validated['to']) &&
            $validated['to'] < $validated['from']
        ) {
            throw ValidationException::withMessages([
                'to' => 'End date must be after or equal to start date.',
            ]);
        }

        $query = Activity::with('entity')
            ->where('user_id', $request->user()->id);

        if (!empty($validated['segment'])) {
            $query->where('segment', $validated['segment']);
        }

        if (!empty($validated['status'])) {
            $query->where('status', $validated['status']);
        }

        if (!empty($validated['from'])) {
            $query->whereDate(
                'visit_date',
                '>=',
                $validated['from']
            );
        }

        if (!empty($validated['to'])) {
            $query->whereDate(
                'visit_date',
                '<=',
                $validated['to']
            );
        }

        if (!empty($validated['search'])) {
            $query->whereHas('entity', function ($entityQuery) use ($validated) {
                $entityQuery->whereLike(
                    'name',
                    '%' . $validated['search'] . '%'
                );
            });
        }

        $activities = $query
            ->orderBy('visit_date', 'desc')
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'data' => $activities,
            'summary' => [
                'total' => $activities->count(),
                'visited' => $activities
                    ->where('status', 'VISITED')
                    ->count(),
                'not_visited' => $activities
                    ->where('status', 'NOT_VISITED')
                    ->count(),
            ],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'entityId' => ['required', 'integer', 'exists:entities,id'],
            'segment' => ['required', 'in:B2B,B2G'],
            'visitDate' => ['required', 'date_format:Y-m-d'],
            'salesName' => ['nullable', 'string', 'max:255'],
        ]);

        $entity = Entity::findOrFail($validated['entityId']);

        if ($entity->segment !== $validated['segment']) {
            throw ValidationException::withMessages([
                'segment' => 'The selected segment does not match the entity.',
            ]);
        }

        if (
            !$entity->is_master &&
            !$entity->activities()
                ->where('user_id', $request->user()->id)
                ->exists()
        ) {
            throw ValidationException::withMessages([
                'entityId' => 'The selected entity is not available.',
            ]);
        }

        $activity = Activity::create([
            'user_id' => $request->user()->id,
            'entity_id' => $entity->id,
            'segment' => $entity->segment,
            'visit_date' => $validated['visitDate'],
            'status' => 'NOT_VISITED',
            'sales_name' => $validated['salesName']
                ?? $request->user()->name,
        ]);

        return response()->json([
            'message' => 'Visit plan created successfully.',
            'data' => $activity->load('entity'),
        ], 201);
    }

    public function update(Request $request, int $id)
    {
        $activity = Activity::where(
            'user_id',
            $request->user()->id
        )->findOrFail($id);

        $validated = $request->validate([
            'status' => ['required', 'in:VISITED,NOT_VISITED'],
        ]);

        $activity->update([
            'status' => $validated['status'],
        ]);

        return response()->json([
            'message' => 'Visit status updated successfully.',
            'data' => $activity->load('entity'),
        ]);
    }
}
