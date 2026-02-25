<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Profile extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'gender',
        'date_of_birth',
        'marital_status',
        'religion',
        'caste',
        'sub_caste',
        'education',
        'occupation',
        'income',
        'city',
        'state',
        'country',
        'about',
        'phone',
        'profile_photo',
        'profile_complete',
    ];

    protected $casts = [
        'date_of_birth' => 'date',
        'profile_complete' => 'boolean',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function getAgeAttribute(): ?int
    {
        return $this->date_of_birth?->age;
    }
}
