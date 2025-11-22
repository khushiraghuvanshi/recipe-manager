<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    protected $table = 'categories';
    protected $primaryKey = 'category_id';
    public $timestamps = false;
    
    protected $fillable = ['name'];
    
    public function recipes()
    {
        return $this->hasMany(Recipe::class, 'category_id', 'category_id');
    }
}
