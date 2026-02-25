<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show(Profile $profile)
    {
        $profile->load('user:id,name');
        return response()->json($profile);
    }

    public function update(Request $request)
    {
        $user = $request->user();
        $profile = $user->profile()->firstOrCreate([], ['gender' => 'other']);

        $validated = $request->validate([
            'gender' => 'sometimes|in:male,female,other',
            'date_of_birth' => 'sometimes|nullable|date',
            'marital_status' => 'sometimes|string|max:50',
            'religion' => 'sometimes|nullable|string|max:100',
            'caste' => 'sometimes|nullable|string|max:100',
            'sub_caste' => 'sometimes|nullable|string|max:100',
            'education' => 'sometimes|nullable|string|max:100',
            'occupation' => 'sometimes|nullable|string|max:100',
            'income' => 'sometimes|nullable|string|max:50',
            'city' => 'sometimes|nullable|string|max:100',
            'state' => 'sometimes|nullable|string|max:100',
            'country' => 'sometimes|nullable|string|max:100',
            'about' => 'sometimes|nullable|string|max:1000',
            'phone' => 'sometimes|nullable|string|max:20',
        ]);

        $profile->update($validated);

        $profile->update([
            'profile_complete' => (bool) ($profile->gender && $profile->date_of_birth),
        ]);

        return response()->json($profile);
    }

    public function search(Request $request)
    {
        $query = Profile::query()->with('user:id,name,email');

        if ($request->gender) {
            $query->where('gender', $request->gender);
        }
        if ($request->religion) {
            $query->where('religion', 'like', '%' . $request->religion . '%');
        }
        if ($request->education) {
            $query->where('education', 'like', '%' . $request->education . '%');
        }
        if ($request->city) {
            $query->where('city', 'like', '%' . $request->city . '%');
        }
        if ($request->min_age) {
            $maxDob = Carbon::now()->subYears((int) $request->min_age);
            $query->where('date_of_birth', '<=', $maxDob);
        }
        if ($request->max_age) {
            $minDob = Carbon::now()->subYears((int) $request->max_age + 1);
            $query->where('date_of_birth', '>=', $minDob);
        }

        $profiles = $query->paginate($request->per_page ?? 12);

        return response()->json($profiles);
    }
}
