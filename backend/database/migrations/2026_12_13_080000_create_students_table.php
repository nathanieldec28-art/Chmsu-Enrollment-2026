
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->id();

            $table->foreignId('user_id')->constrained()->cascadeOnDelete();

            $table->string('application_number')->unique();

            $table->string('first_name');
            $table->string('middle_name')->nullable();
            $table->string('last_name');

            $table->string('gender');
            $table->date('birthdate');
            $table->string('civil_status');
            $table->string('religion');
            $table->string('nationality');

            $table->string('mobile');
            $table->string('country_code')->default('+63');

            $table->string('street');
            $table->string('province');
            $table->string('city');
            $table->string('barangay');

            $table->string('school');
            $table->string('year_graduated');
            $table->string('strand');

            $table->string('course')->nullable();
            $table->string('second_choice')->nullable();
            $table->string('campus')->nullable();

            $table->string('application_status')->default('registered');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};
