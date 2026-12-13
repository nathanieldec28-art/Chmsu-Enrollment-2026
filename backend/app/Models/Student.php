<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Student extends Model
{
    protected $fillable = [
        'user_id',
        'application_number',
        'first_name',
        'middle_name',
        'last_name',
        'gender',
        'birthdate',
        'civil_status',
        'religion',
        'nationality',
        'mobile',
        'country_code',
        'street',
        'province',
        'city',
        'barangay',
        'school',
        'year_graduated',
        'strand',
        'course',
        'second_choice',
        'campus',
        'application_status',
        
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

   public function examResults(): HasMany
{
    return $this->hasMany(ExamResult::class);
}

public function enrollments(): HasMany
{
    return $this->hasMany(Enrollment::class);
}

}