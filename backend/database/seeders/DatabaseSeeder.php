<?php

namespace Database\Seeders;

use App\Models\Profile;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'name' => 'Priya Sharma',
                'email' => 'priya@example.com',
                'password' => Hash::make('password'),
                'profile' => [
                    'gender' => 'female',
                    'date_of_birth' => '1995-03-15',
                    'marital_status' => 'never_married',
                    'religion' => 'Hindu',
                    'caste' => 'Brahmin',
                    'education' => 'B.Tech - Computer Science',
                    'occupation' => 'Software Engineer',
                    'income' => '5-10 Lakh',
                    'city' => 'Bangalore',
                    'state' => 'Karnataka',
                    'country' => 'India',
                    'about' => 'Looking for a compatible partner who values family and career balance.',
                    'profile_complete' => true,
                ],
            ],
            [
                'name' => 'Rahul Kumar',
                'email' => 'rahul@example.com',
                'password' => Hash::make('password'),
                'profile' => [
                    'gender' => 'male',
                    'date_of_birth' => '1992-07-22',
                    'marital_status' => 'never_married',
                    'religion' => 'Hindu',
                    'caste' => 'Kshatriya',
                    'education' => 'MBA',
                    'occupation' => 'Product Manager',
                    'income' => '10-15 Lakh',
                    'city' => 'Mumbai',
                    'state' => 'Maharashtra',
                    'country' => 'India',
                    'about' => 'Seeking a life partner who shares similar values and aspirations.',
                    'profile_complete' => true,
                ],
            ],
            [
                'name' => 'Ananya Reddy',
                'email' => 'ananya@example.com',
                'password' => Hash::make('password'),
                'profile' => [
                    'gender' => 'female',
                    'date_of_birth' => '1997-11-08',
                    'marital_status' => 'never_married',
                    'religion' => 'Hindu',
                    'caste' => 'Reddy',
                    'education' => 'M.Sc - Biotechnology',
                    'occupation' => 'Research Scientist',
                    'income' => '5-10 Lakh',
                    'city' => 'Hyderabad',
                    'state' => 'Telangana',
                    'country' => 'India',
                    'about' => 'Love science and nature. Looking for an understanding partner.',
                    'profile_complete' => true,
                ],
            ],
        ];

        foreach ($users as $data) {
            $profile = $data['profile'];
            unset($data['profile']);

            $user = User::create($data);
            $user->profile()->create($profile);
        }
    }
}
