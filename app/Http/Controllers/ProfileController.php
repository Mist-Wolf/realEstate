<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function show()
    {
        if (!Auth::check()) {
            return redirect()->route('login');
        }

        $user = User::find(Auth::id());

        return Inertia::render('Profile/Show', [
            'user' => [
                'u_id' => $user->u_id,
                'u_fname' => $user->u_fname,
                'u_lname' => $user->u_lname,
                'u_email' => $user->u_email,
                'u_phone' => $user->u_phone,
                'u_type' => $user->u_type,
                'u_image' => $user->u_image ? asset('storage/users/' . $user->u_image) : null,
            ]
        ]);
    }

    public function update(Request $request)
    {
        if (!Auth::check()) {
            return redirect()->route('login');
        }

        $user = User::find(Auth::id());

        $validated = $request->validate([
            'u_fname' => 'sometimes|string|max:50',
            'u_lname' => 'sometimes|string|max:50',
            'u_phone' => 'sometimes|string|max:15',
            'u_image' => 'sometimes|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($request->hasFile('u_image')) {
            // Delete old image
            if ($user->u_image) {
                Storage::delete('public/users/' . $user->u_image);
            }

            $image = $request->file('u_image');
            $imageName = time() . '_' . $image->getClientOriginalName();
            $image->storeAs('public/users', $imageName);
            $validated['u_image'] = $imageName;
        }

        $user->update($validated);

        return back()->with('success', 'Profile updated successfully!');
    }
}
