<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Enrollment extends Model
{
    protected $fillable = [
        'student_id',
        'academic_year',
        'scholarship_type',
        'enrollment_status',
        'student_information_completed',
        'clinic_completed',
        'osas_completed',
        'payment_status',
        'payment_method',
        'payment_reference',
        'height',
'weight',
'blood_type',
'medical_conditions',
'allergies',
'emergency_contact',
'xray_date',
'clinic_name',
'xray_result',
        'submitted_at',
    ];

    protected $casts = [
        'student_information_completed' => 'boolean',
        'clinic_completed' => 'boolean',
        'osas_completed' => 'boolean',
        'submitted_at' => 'datetime',
    ];

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }
}
