<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class CommentResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'content' => $this->content,
            'article_id' => $this->article_id,
            'user_id' => $this->user_id,
            'parent_id' => $this->parent_id,
            'is_edited' => $this->is_edited ?? ($this->updated_at->gt($this->created_at)),
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
            'updated_at' => $this->updated_at->format('Y-m-d H:i:s'),
            
            'author' => $this->whenLoaded('author', function () {
                return $this->author ? [
                    'id' => $this->author->id,
                    'name' => $this->author->name,
                    'email' => $this->author->email
                ] : null;
            }),
            
            'replies' => $this->whenLoaded('replies', function () {
                return CommentResource::collection($this->replies);
            }, []),
        ];
    }
}