<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Admin extends Model
{
    use HasFactory;

    protected $table = 'admin';
    protected $primaryKey = 'a_id';

    protected $fillable = [
        'a_fname',
        'a_lname',
        'a_email',
        'a_phone',
        'a_dob',
        'a_passcode',
    ];

    protected $casts = [
        'a_dob' => 'date',
    ];
}
