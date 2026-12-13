<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CourseApplication;
use App\Models\Student;
use Illuminate\Http\Request;

class CourseApplicationController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'application_number' => 'required|string|exists:students,application_number',
            'first_choice' => 'required|string|max:255',
            'second_choice' => 'nullable|string|max:255',
            'campus' => 'nullable|string|max:255',
        ]);

        $student = Student::where(
            'application_number',
            $validated['application_number']
        )->firstOrFail();

        $application = CourseApplication::updateOrCreate(
            ['student_id' => $student->id],
            [
                'first_choice' => $validated['first_choice'],
                'second_choice' => $validated['second_choice'] ?? null,
                'campus' => $validated['campus'] ?? null,
                'application_status' => 'submitted',
            ]
        );

        return response()->json([
            'success' => true,
            'message' => 'Course application saved successfully.',
            'application' => $application,
        ], 201);
    }
}
