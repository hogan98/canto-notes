<?php

use App\Http\Controllers\MyNotesController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PhrasesController;
use App\Http\Controllers\SentenceStructureController;
use App\Http\Controllers\ListeningController;
use App\Http\Controllers\WordsController;
use App\Http\Controllers\PracticeAreaController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::resource('/my-notes', MyNotesController::class);
    Route::resource('/words', WordsController::class);
    Route::resource('/phrases', PhrasesController::class);
    Route::resource('/sentence-structure', SentenceStructureController::class);
    Route::resource('/listening', ListeningController::class);
    Route::resource('/practice-area', PracticeAreaController::class);

    //todo remove whenever
    Route::get('/basic-form', function(){
       return inertia('BasicForm');
    });
});

require __DIR__.'/auth.php';
