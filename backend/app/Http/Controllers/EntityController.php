<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Entity;

class EntityController extends Controller
{
    public function index(Request $request)
    {
        $validated = $request->validate([
            'segment' => ['nullable', 'in:B2B,B2G'],
            'search' => ['nullable', 'string', 'max:255'],
        ]);

        $query = Entity::query();

        if (!empty($validated['segment'])) {
            $query->where('segment', $validated['segment']);
        }

        if (!empty($validated['search'])) {
            $query->whereLike(
                'name',
                '%' . $validated['search'] . '%'
            );
        }

        $entities = (clone $query)
            ->where('is_master', true)
            ->orderBy('name')
            ->orderBy('type')
            ->get();

        $source = 'master';

        if ($entities->isEmpty()) {
            $entities = (clone $query)
                ->where('is_master', false)
                ->whereHas('activities', function ($activityQuery) use ($request) {
                    $activityQuery->where(
                        'user_id',
                        $request->user()->id
                    );
                })
                ->orderBy('name')
                ->orderBy('type')
                ->get();

            $source = 'history';
        }

        return response()->json([
            'data' => $entities,
            'source' => $entities->isEmpty() ? null : $source,
        ]);
    }
}
