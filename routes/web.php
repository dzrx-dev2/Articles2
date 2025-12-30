<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\CommentController;

Route::get('/', [PostController::class, 'index'])->name('home');

Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'showLoginForm'])->name('login');
    Route::post('/login', [LoginController::class, 'login']);
    Route::get('/register', [RegisterController::class, 'showRegistrationForm'])->name('register');
    Route::post('/register', [RegisterController::class, 'register']);
});

Route::post('/logout', [LoginController::class, 'logout'])->name('logout')->middleware('auth');

Route::get('/articles', [PostController::class, 'index'])->name('articles.index');
Route::get('/articles/create', [PostController::class, 'create'])->name('articles.create')->middleware('auth');
Route::post('/articles', [PostController::class, 'store'])->name('articles.store')->middleware('auth');
Route::get('/articles/{article}', [PostController::class, 'show'])->name('articles.show');
Route::get('/articles/{article}/edit', [PostController::class, 'edit'])->name('articles.edit')->middleware('auth');
Route::put('/articles/{article}', [PostController::class, 'update'])->name('articles.update')->middleware('auth');
Route::delete('/articles/{article}', [PostController::class, 'destroy'])->name('articles.destroy')->middleware('auth');

Route::middleware('auth')->group(function () {
    Route::post('/articles/{article}/comments', [CommentController::class, 'store'])->name('comments.store');
    Route::put('/comments/{comment}', [CommentController::class, 'update'])->name('comments.update');
    Route::delete('/comments/{comment}', [CommentController::class, 'destroy'])->name('comments.destroy');
});

Route::get('/articles/{article}/comments', [CommentController::class, 'index'])->name('comments.index');