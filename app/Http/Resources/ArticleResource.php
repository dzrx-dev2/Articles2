<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Str;

class ArticleResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'content' => $this->content,
            'excerpt' => $this->excerpt ?? Str::limit(strip_tags($this->content), 200),
            'image' => $this->image_url,
            'image_path' => $this->image,
            'is_published' => $this->is_published,
            'views' => $this->views ?? 0,
            'comments_count' => $this->comments_count ?? $this->allComments()->count(),
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
            'updated_at' => $this->updated_at->format('Y-m-d H:i:s'),
            'author_id' => $this->author_id,
            'category_id' => $this->category_id,

            'author' => $this->whenLoaded('author', function () {
                return $this->author ? [
                    'id' => $this->author->id,
                    'name' => $this->author->name,
                    'email' => $this->author->email
                ] : null;
            }),
            
            'category' => $this->whenLoaded('category', function () {
                return $this->category ? [
                    'id' => $this->category->id,
                    'name' => $this->category->name,
                    'slug' => $this->category->slug
                ] : null;
            }),
        ];
    }
}