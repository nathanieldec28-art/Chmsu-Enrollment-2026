<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use App\Models\ExamResult;
use App\Models\Enrollment;

class StudentController extends Controller
{
    // STUDENT REGISTRATION
    public function register(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'middle_name' => 'nullable|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'gender' => 'required|string',
            'birthdate' => 'required|date',
            'civil_status' => 'required|string',
            'religion' => 'required|string',
            'nationality' => 'required|string',
            'mobile' => 'required|string',
            'country_code' => 'nullable|string',
            'street' => 'required|string',
            'province' => 'required|string',
            'city' => 'required|string',
            'barangay' => 'required|string',
            'school' => 'required|string',
            'year_graduated' => 'required|string',
            'strand' => 'required|string',
        ]);

        $student = DB::transaction(function () use ($validated) {
            $user = User::create([
                'name' => $validated['first_name'] . ' ' . $validated['last_name'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
            ]);

            return Student::create([
                'user_id' => $user->id,
                'application_number' => 'CHMSU-' . strtoupper(Str::random(8)),
                'first_name' => $validated['first_name'],
                'middle_name' => $validated['middle_name'] ?? null,
                'last_name' => $validated['last_name'],
                'gender' => $validated['gender'],
                'birthdate' => $validated['birthdate'],
                'civil_status' => $validated['civil_status'],
                'religion' => $validated['religion'],
                'nationality' => $validated['nationality'],
                'mobile' => $validated['mobile'],
                'country_code' => $validated['country_code'] ?? '+63',
                'street' => $validated['street'],
                'province' => $validated['province'],
                'city' => $validated['city'],
                'barangay' => $validated['barangay'],
                'school' => $validated['school'],
                'year_graduated' => $validated['year_graduated'],
                'strand' => $validated['strand'],
                'application_status' => 'registered',
            ]);
        });

        return response()->json([
            'success' => true,
            'message' => 'Registration completed successfully.',
            'application_status' => 'registered',
            'student' => $student,
        ], 201);
    }

    // SUBMIT COURSE APPLICATION
    public function submitCourse(Request $request)
    {
        $validated = $request->validate([
            'application_number' => 'required|string|exists:students,application_number',
            'course' => 'required|string|max:255',
            'second_choice' => 'required|string|max:255|different:course',
            'campus' => 'required|string|max:255',
        ]);

        $student = Student::where(
            'application_number',
            $validated['application_number']
        )->firstOrFail();

        $student->update([
            'course' => $validated['course'],
            'second_choice' => $validated['second_choice'],
            'campus' => $validated['campus'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Course application saved successfully.',
            'student' => $student,
        ]);
    }


    // SAVE EXAM RESULT
public function saveExamResult(Request $request)
{
    $validated = $request->validate([
        'application_number' => 'required|string|exists:students,application_number',
        'exam_type' => 'required|in:entrance,course',
        'score' => 'required|integer|min:0',
        'total_questions' => 'required|integer|min:1',
    ]);

    if ($validated['score'] > $validated['total_questions']) {
        return response()->json([
            'success' => false,
            'message' => 'Score cannot exceed total questions.',
        ], 422);
    }

    $student = Student::where(
        'application_number',
        $validated['application_number']
    )->firstOrFail();

    $status = $validated['exam_type'] === 'entrance'
        ? ($validated['score'] >= 5 ? 'passed' : 'failed')
        : 'pending';

    $result = ExamResult::create([
        'student_id' => $student->id,
        'exam_type' => $validated['exam_type'],
        'score' => $validated['score'],
        'total_questions' => $validated['total_questions'],
        'status' => $status,
    ]);

    return response()->json([
        'success' => true,
        'message' => 'Exam result saved successfully.',
        'exam_result' => $result,
    ], 201);
}




// SUBMIT FINAL ENROLLMENT
public function submitEnrollment(Request $request)
{
    $validated = $request->validate([
        'application_number' => 'required|string|exists:students,application_number',
        'scholarship_type' => 'required|string|max:255',
        'payment_status' => 'required|in:pending',

        // Clinic information
        'height' => 'nullable|numeric|min:1|max:300',
        'weight' => 'nullable|numeric|min:1|max:500',
        'blood_type' => 'nullable|string|max:10',
        'medical_conditions' => 'nullable|string',
        'allergies' => 'nullable|string',
        'emergency_contact' => 'nullable|string|max:30',
        'xray_date' => 'nullable|date',
        'clinic_name' => 'nullable|string|max:255',
        'xray_result' => 'nullable|in:Normal,With Findings',
    ]);

    $student = Student::where(
        'application_number',
        $validated['application_number']
    )->firstOrFail();

    // Check entrance exam
    $entrancePassed = $student->examResults()
        ->where('exam_type', 'entrance')
        ->where('status', 'passed')
        ->exists();

    if (!$entrancePassed) {
        return response()->json([
            'success' => false,
            'message' => 'You must pass the entrance exam first.',
        ], 403);
    }

    // Check course selection
    if (!$student->course || !$student->second_choice || !$student->campus) {
        return response()->json([
            'success' => false,
            'message' => 'Please complete your course selection first.',
        ], 422);
    }

    // Check if required clinic information is complete
    $clinicCompleted = !empty($validated['height'])
        && !empty($validated['weight'])
        && !empty($validated['blood_type'])
        && !empty($validated['emergency_contact'])
        && !empty($validated['xray_date'])
        && !empty($validated['clinic_name'])
        && !empty($validated['xray_result']);

    $enrollment = Enrollment::updateOrCreate(
        ['student_id' => $student->id],
        [
            'academic_year' => '2026-2027',
            'scholarship_type' => $validated['scholarship_type'],
            'enrollment_status' => 'pending',
            'student_information_completed' => true,
            'clinic_completed' => $clinicCompleted,
            'osas_completed' => false,
            'payment_status' => 'pending',

            'height' => $validated['height'] ?? null,
            'weight' => $validated['weight'] ?? null,
            'blood_type' => $validated['blood_type'] ?? null,
            'medical_conditions' => $validated['medical_conditions'] ?? null,
            'allergies' => $validated['allergies'] ?? null,
            'emergency_contact' => $validated['emergency_contact'] ?? null,
            'xray_date' => $validated['xray_date'] ?? null,
            'clinic_name' => $validated['clinic_name'] ?? null,
            'xray_result' => $validated['xray_result'] ?? null,

            'submitted_at' => now(),
        ]
    );

    return response()->json([
        'success' => true,
        'message' => 'Enrollment application submitted for review.',
        'enrollment' => $enrollment,
    ], 201);
}




}
