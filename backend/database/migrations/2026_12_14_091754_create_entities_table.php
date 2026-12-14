<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('entities', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('type');
            $table->enum('segment', ['B2B', 'B2G']);
            $table->string('region');
            $table->boolean('is_master')->default(true);
            $table->timestamps();
            $table->unique(['name', 'type', 'segment', 'region']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('entities');
    }
};
