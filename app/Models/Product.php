<?php

namespace App\Models;

use App\Models\Category;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Product extends Model
{
    protected $fillable = ['category_id', 'name', 'image', 'price', 'cost_price', 'stock', 'is_active'];

    protected $appends = ['image_url'];

    public function getImageUrlAttribute()
    {
        return $this->image 
            ? asset('storage/' . $this->image) 
            : 'https://placehold.co/400x400/f3f4f6/374151?text=' . urlencode($this->name);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}
