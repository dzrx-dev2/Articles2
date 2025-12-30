<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Comment extends Model
{
    use HasFactory;

    protected $table = "comments";
    protected $primaryKey = "id";

    public $incrementing = true;
    public $timestamps = true;

    protected $fillable = [
        'article_id', 
        'user_id', 
        'content', 
        'parent_id'
    ];

    protected $casts = [
        'is_edited' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime'
    ];

    protected $appends = [
        'is_edited'
    ];

    public function article()
    {
        return $this->belongsTo(Article::class);
    }
    
    public function author()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    
    public function replies()
    {
        return $this->hasMany(Comment::class, 'parent_id')->with('author');
    }
    
    public function parent()
    {
        return $this->belongsTo(Comment::class, 'parent_id');
    }

    public function getIsEditedAttribute()
    {
        return $this->updated_at->gt($this->created_at);
    }
}