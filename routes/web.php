<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AgentController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BoardingHouseController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PropertyController;
use Illuminate\Support\Facades\Route;

// Public Routes
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/about', [HomeController::class, 'about'])->name('about');
Route::get('/contact', [HomeController::class, 'contact'])->name('contact');
Route::post('/contact', [HomeController::class, 'contactStore'])->name('contact.store');

// Authentication Routes
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
Route::post('/register', [AuthController::class, 'register'])->name('register.store');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
Route::get('/dashboard', function () {
    $user = auth()->user();

    if ($user?->isAdmin()) {
        return redirect()->route('admin.dashboard');
    }

    if ($user?->isAgent()) {
        return redirect()->route('agent.dashboard');
    }

    return Inertia\Inertia::render('Home');
})->middleware('auth')->name('dashboard');

// Property Routes
Route::get('/properties', [PropertyController::class, 'index'])->name('properties.index');
Route::get('/properties/map', [PropertyController::class, 'mapSearch'])->name('properties.map');
Route::get('/properties/{id}', [PropertyController::class, 'show'])->name('properties.show');

// Boarding House Routes
Route::get('/boarding-houses', [BoardingHouseController::class, 'index'])->name('boarding-houses.index');
Route::get('/boarding-houses/{id}', [BoardingHouseController::class, 'show'])->name('boarding-houses.show');

// Boarding House - Favorites & Comparison (Protected)
Route::middleware(['auth'])->group(function () {
    Route::post('/favorites/toggle', [\App\Http\Controllers\FavoriteController::class, 'toggle'])->name('favorites.toggle');
    Route::get('/favorites', [\App\Http\Controllers\FavoriteController::class, 'index'])->name('favorites.index');
    Route::post('/comparison/add', [\App\Http\Controllers\FavoriteController::class, 'addToComparison'])->name('comparison.add');
    Route::post('/comparison/remove', [\App\Http\Controllers\FavoriteController::class, 'removeFromComparison'])->name('comparison.remove');
    Route::get('/comparison', [\App\Http\Controllers\FavoriteController::class, 'getComparison'])->name('comparison.index');
    Route::post('/comparison/clear', [\App\Http\Controllers\FavoriteController::class, 'clearComparison'])->name('comparison.clear');
    
    // Bookings
    Route::get('/bookings', [\App\Http\Controllers\BookingController::class, 'index'])->name('bookings.index');
    Route::post('/bookings', [\App\Http\Controllers\BookingController::class, 'store'])->name('bookings.store');
    Route::get('/bookings/{id}', [\App\Http\Controllers\BookingController::class, 'show'])->name('bookings.show');
    Route::post('/bookings/{id}/cancel', [\App\Http\Controllers\BookingController::class, 'cancel'])->name('bookings.cancel');
    
    // Reviews
    Route::post('/boarding-houses/{id}/reviews', [\App\Http\Controllers\ReviewController::class, 'store'])->name('reviews.store');
    
    // Conversations/Messaging
    Route::get('/conversations', [\App\Http\Controllers\ConversationController::class, 'index'])->name('conversations.index');
    Route::get('/conversations/{id}', [\App\Http\Controllers\ConversationController::class, 'show'])->name('conversations.show');
    Route::post('/conversations', [\App\Http\Controllers\ConversationController::class, 'store'])->name('conversations.store');
    Route::post('/conversations/{id}/messages', [\App\Http\Controllers\ConversationController::class, 'sendMessage'])->name('conversations.messages.send');
    Route::post('/conversations/{id}/archive', [\App\Http\Controllers\ConversationController::class, 'archive'])->name('conversations.archive');
    Route::post('/conversations/{id}/block', [\App\Http\Controllers\ConversationController::class, 'block'])->name('conversations.block');
});

// Protected User Routes
Route::middleware(['auth'])->group(function () {
    Route::get('/submit-property', [PropertyController::class, 'create'])->name('user.properties.create');
    Route::post('/submit-property', [PropertyController::class, 'store'])->name('user.properties.store');
    Route::get('/my-properties', [PropertyController::class, 'userProperties'])->name('properties.my');
    Route::put('/user/properties/{id}', [PropertyController::class, 'update'])->name('user.properties.update');
    Route::delete('/user/properties/{id}', [PropertyController::class, 'destroy'])->name('user.properties.destroy');
    
    // Profile Routes
    Route::get('/profile', [ProfileController::class, 'show'])->name('profile.show');
    Route::post('/profile', [ProfileController::class, 'update'])->name('profile.custom-update');
});

// Agent Routes
Route::prefix('agent')->name('agent.')->middleware(['auth', 'role:agent,admin'])->group(function () {
    Route::get('/dashboard', [AgentController::class, 'dashboard'])->name('dashboard');
    
    // Property Management
    Route::get('/properties/create', [AgentController::class, 'propertyCreate'])->name('properties.create');
    Route::post('/properties', [AgentController::class, 'propertyStore'])->name('properties.store');
    Route::get('/properties/{id}/edit', [AgentController::class, 'propertyEdit'])->name('properties.edit');
    Route::put('/properties/{id}', [AgentController::class, 'propertyUpdate'])->name('properties.update');
    Route::delete('/properties/{id}', [AgentController::class, 'propertyDestroy'])->name('properties.destroy');
    
    // Boarding House Management
    Route::get('/boarding-houses/create', [BoardingHouseController::class, 'create'])->name('boarding-houses.create');
    Route::post('/boarding-houses', [BoardingHouseController::class, 'store'])->name('boarding-houses.store');
    Route::put('/boarding-houses/{id}', [BoardingHouseController::class, 'update'])->name('boarding-houses.update');
    Route::delete('/boarding-houses/{id}', [BoardingHouseController::class, 'destroy'])->name('boarding-houses.destroy');
    
    // Booking Management
    Route::get('/bookings', [\App\Http\Controllers\BookingController::class, 'agentBookings'])->name('bookings.index');
    Route::get('/bookings/{id}', [\App\Http\Controllers\BookingController::class, 'show'])->name('bookings.show');
    Route::post('/bookings/{id}/confirm', [\App\Http\Controllers\BookingController::class, 'confirm'])->name('bookings.confirm');
    Route::post('/bookings/{id}/reject', [\App\Http\Controllers\BookingController::class, 'reject'])->name('bookings.reject');
    
    // Agent Messages (Enhanced)
    Route::get('/messages', [\App\Http\Controllers\ConversationController::class, 'agentIndex'])->name('messages.index');
    Route::get('/conversations/{id}', [\App\Http\Controllers\ConversationController::class, 'show'])->name('conversations.show');
});

// Admin Routes
Route::prefix('admin')->name('admin.')->middleware(['auth', 'role:admin'])->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
    
    // User Management
    Route::get('/users', [AdminController::class, 'usersList'])->name('users');
    Route::get('/agents', [AdminController::class, 'agentsList'])->name('agents');
    Route::delete('/users/{id}', [AdminController::class, 'deleteUser'])->name('users.delete');
    
    // Property Management (use AgentController for CRUD)
    Route::get('/properties', [AdminController::class, 'propertiesList'])->name('properties');
    Route::get('/properties/create', [AgentController::class, 'propertyCreate'])->name('properties.create');
    Route::post('/properties', [AgentController::class, 'propertyStore'])->name('properties.store');
    Route::get('/properties/{id}/edit', [AgentController::class, 'propertyEdit'])->name('properties.edit');
    Route::put('/properties/{id}', [AgentController::class, 'propertyUpdate'])->name('properties.update');
    Route::delete('/properties/{id}', [AgentController::class, 'propertyDestroy'])->name('properties.destroy');
    
    // Boarding House Management (use BoardingHouseController)
    Route::get('/boarding-houses', [AdminController::class, 'boardingHousesList'])->name('boarding-houses');
    Route::get('/boarding-houses/create', [BoardingHouseController::class, 'create'])->name('boarding-houses.create');
    Route::post('/boarding-houses', [BoardingHouseController::class, 'store'])->name('boarding-houses.store');
    Route::get('/boarding-houses/{id}/edit', [BoardingHouseController::class, 'edit'])->name('boarding-houses.edit');
    Route::put('/boarding-houses/{id}', [BoardingHouseController::class, 'update'])->name('boarding-houses.update');
    Route::delete('/boarding-houses/{id}', [BoardingHouseController::class, 'destroy'])->name('boarding-houses.destroy');
    
    // University Management
    Route::get('/universities', [AdminController::class, 'universitiesList'])->name('universities');
    Route::post('/universities/{id}/toggle-verification', [AdminController::class, 'toggleUniversityVerification'])->name('universities.toggle-verification');
    Route::put('/universities/{id}', [AdminController::class, 'updateUniversity'])->name('universities.update');
    Route::delete('/universities/{id}', [AdminController::class, 'deleteUniversity'])->name('universities.delete');
    
    // Contact Management
    Route::get('/contacts', [AdminController::class, 'contactsList'])->name('contacts');
    Route::delete('/contacts/{id}', [AdminController::class, 'deleteContact'])->name('contacts.delete');
    
    // Bookings Management
    Route::get('/bookings', [AdminController::class, 'bookingsList'])->name('bookings');
    Route::put('/bookings/{id}/status', [AdminController::class, 'updateBookingStatus'])->name('bookings.update-status');
    
    // Reviews Management
    Route::get('/reviews', [AdminController::class, 'reviewsList'])->name('reviews');
    Route::delete('/reviews/{id}', [AdminController::class, 'deleteReview'])->name('reviews.delete');
    
    // Conversations Management
    Route::get('/conversations', [AdminController::class, 'conversationsList'])->name('conversations');
    Route::get('/conversations/{id}', [AdminController::class, 'viewConversation'])->name('conversations.view');
    
    // Analytics
    Route::get('/analytics', [AdminController::class, 'analytics'])->name('analytics');
    
    // User Role Management
    Route::put('/users/{id}/role', [AdminController::class, 'updateUserRole'])->name('users.update-role');
    
    // Property Status Management
    Route::put('/properties/{id}/status', [AdminController::class, 'updatePropertyStatus'])->name('properties.update-status');
    
    // Admin Logout
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
});

require __DIR__.'/settings.php';
