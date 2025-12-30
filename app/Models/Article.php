<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Article extends Model
{
    use HasFactory;

    protected $table = "articles";
    protected $primaryKey = "id";

    public $incrementing = true;
    public $timestamps = true;

    protected $fillable = [
        "title", 
        "content", 
        "author_id", 
        "category_id", 
        "image", 
        "views", 
        "is_published"
    ];

    protected $casts = [
        "author_id" => "integer",
        "category_id" => "integer",
        "views" => "integer",
        "is_published" => "boolean",
        "created_at" => "datetime",
        "updated_at" => "datetime"
    ];

    protected $appends = [
        'excerpt',
        'image_url'
    ];

    public function author()
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    public function comments()
    {
        return $this->hasMany(Comment::class)->whereNull('parent_id');
    }

    public function allComments()
    {
        return $this->hasMany(Comment::class);
    }

    public function getExcerptAttribute()
    {
        return Str::limit(strip_tags($this->content), 200);
    }

    public function getImageUrlAttribute()
    {
        if (!$this->image) {
            return null;
        }
        
        if (Str::startsWith($this->image, ['http://', 'https://'])) {
            return $this->image;
        }
        
        return asset('storage/' . $this->image);
    }
}