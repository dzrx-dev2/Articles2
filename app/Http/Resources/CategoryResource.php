<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class CategoryResource extends JsonResource
{
    public function toArray($request): array
    {
        if (!$this->resource) {
            return [
                'id' => null,
                'name' => '',
                'slug' => '',
                'description' => '',
            ];
        }

        return [
            'id' => $this->id,
            'name' => $this->name ?? '',
            'slug' => $this->slug ?? '',
            'description' => $this->description ?? '',
            'articles_count' => $this->when(isset($this->articles_count), $this->articles_count),
        ];
    }
}