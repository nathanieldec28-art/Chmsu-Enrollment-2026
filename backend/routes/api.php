<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\StudentController;
use App\Http\Controllers\Api\CourseApplicationController;

Route::get('/test', function () {
    return response()->json([
        'success' => true,
        'message' => 'CHMSU Enrollment API is working!'
    ]);
});

Route::post('/register', [StudentController::class, 'register']);

Route::post('/submit-course', [StudentController::class, 'submitCourse']);

Route::post('/save-exam-result', [StudentController::class, 'saveExamResult']);

Route::post('/submit-enrollment', [StudentController::class, 'submitEnrollment']);

Route::post('/course-application', [CourseApplicationController::class, 'store']);