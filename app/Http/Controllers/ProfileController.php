<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function show()
    {
        if (!Auth::check()) {
            return redirect()->route('login');
        }

        $user = Auth::user();

        return Inertia::render('Profile/Show', [
            'user' => $user->only(['id', 'name', 'email', 'phone', 'role', 'email_verified_at']),
        ]);
    }

    public function edit()
    {
        $user = Auth::user();

        return Inertia::render('settings/profile', [
            'user' => $user->only(['id', 'name', 'email', 'phone', 'role', 'email_verified_at']),
        ]);
    }

    public function update(Request $request)
    {
        if (!Auth::check()) {
            return redirect()->route('login');
        }

        $user = Auth::user();

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|max:255|unique:users,email,' . $user->id,
            'phone' => 'sometimes|nullable|string|max:30',
        ]);

        if (array_key_exists('email', $validated) && $validated['email'] !== $user->email) {
            $validated['email_verified_at'] = null;
        }

        $user->forceFill($validated)->save();

        return redirect()->route('profile.edit')->with('success', 'Profile updated successfully!');
    }

    public function destroy(Request $request)
    {
        $request->validate([
            'password' => ['required', 'string'],
        ]);

        $user = Auth::user();

        if (!Hash::check($request->password, $user->password)) {
            return back()->withErrors(['password' => 'The provided password is incorrect.']);
        }

        Auth::logout();
        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('home');
    }
}
