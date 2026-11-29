<?php

use App\Http\Controllers\CashierController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PosController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TransactionController;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect('/login');
});

Route::post('/logout', function () {
    Auth::logout();
    request()->session()->invalidate();
    request()->session()->regenerateToken();
    return redirect('login');
})->name('logout');

Route::middleware('auth')->group(function () {
    Route::get('/cashier', [PosController::class, 'index'])->name('pos.index');
    Route::post('/cashier', [PosController::class, 'store'])->name('pos.store');
});

Route::middleware('auth', 'role:admin')->group(function () {
    Route::get('/admin/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/admin/product', [ProductController::class, 'index'])->name('product.index');
    Route::post('/admin/product', [ProductController::class, 'store'])->name('product.store');
    Route::put('/admin/product/{product}',[ProductController::class, 'update'])->name('product.update');
    Route::delete('/admin/product/{product}', [ProductController::class, 'destroy'])->name('product.destroy');

    Route::get('/admin/cashier', [CashierController::class, 'index'])->name('cashier.index');
    Route::post('/admin/cashier', [CashierController::class, 'store'])->name('cashier.store');
    Route::put('/admin/cashier/{user}', [CashierController::class, 'update'])->name('cashier.update');
    Route::delete('/admin/cashier/{user}', [CashierController::class, 'destroy'])->name('cashier.destroy');

    Route::get('/admin/transaction', [TransactionController::class, 'index'])->name('transaction.index');
    Route::delete('/admin/transaction/{transaction}', [TransactionController::class, 'destroy'])->name('transaction.destroy');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
