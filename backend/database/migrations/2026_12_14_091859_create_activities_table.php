<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('activities', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->restrictOnDelete();
            $table->foreignId('entity_id')->constrained('entities')->restrictOnDelete();
            $table->enum('segment', ['B2B', 'B2G']);
            $table->date('visit_date');
            $table->enum('status', ['VISITED', 'NOT_VISITED'])->default('NOT_VISITED');
            $table->string('sales_name');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('activities');
    }
};
