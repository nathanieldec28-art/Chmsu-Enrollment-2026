<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CourseApplication extends Model
{
    protected $fillable = [
        'student_id',
        'first_choice',
        'second_choice',
        'campus',
        'application_status',
    ];

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }
}