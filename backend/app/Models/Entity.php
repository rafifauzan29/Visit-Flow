<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Entity extends Model
{
    protected $fillable = [
        'name',
        'type',
        'segment',
        'region',
        'is_master'
    ];

    protected $casts = [
        'is_master' => 'boolean',
    ];

    public function activities(): HasMany
    {
        return $this->hasMany(Activity::class, 'entity_id', 'id');
    }
}
