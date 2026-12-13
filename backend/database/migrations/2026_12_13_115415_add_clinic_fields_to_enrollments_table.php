<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   
public function up(): void
{
    Schema::table('enrollments', function (Blueprint $table) {
        $table->decimal('height', 5, 2)->nullable();
        $table->decimal('weight', 5, 2)->nullable();
        $table->string('blood_type')->nullable();
        $table->text('medical_conditions')->nullable();
        $table->text('allergies')->nullable();
        $table->string('emergency_contact')->nullable();
        $table->date('xray_date')->nullable();
        $table->string('clinic_name')->nullable();
        $table->string('xray_result')->nullable();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('enrollments', function (Blueprint $table) {
            //
        });
    }
};
