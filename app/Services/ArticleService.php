<?php

namespace App\Services;

use App\Models\Article;
use App\Models\Category;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ArticleService
{
    public function getCategories()
    {
        return Category::orderBy('name')->get();
    }

    public function getAll($filters = [])
    {
        $query = Article::query()
            ->with(['category', 'author'])
            ->where('is_published', true);

        if (!empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', '%' . $search . '%')
                  ->orWhere('content', 'like', '%' . $search . '%');
            });
        }

        if (!empty($filters['category'])) {
            $query->where('category_id', $filters['category']);
        }

        $sort = $filters['sort'] ?? 'newest';
        switch ($sort) {
            case 'popular':
                $query->orderBy('views', 'desc');
                break;
            case 'oldest':
                $query->orderBy('created_at', 'asc');
                break;
            default: 
                $query->orderBy('created_at', 'desc');
        }

        return $query->paginate(12)->withQueryString();
    }

    public function find($id, $relations = [])
    {
        $query = Article::query();

        if (!empty($relations)) {
            $query->with($relations);
        }

        return $query->find($id);
    }

    public function create(array $data)
    {
        if (!Auth::check()) {
            throw new \Exception('Пользователь не авторизован');
        }

        $data['author_id'] = Auth::id();
        
        if (isset($data['image']) && $data['image'] instanceof \Illuminate\Http\UploadedFile) {
            if ($data['image']->isValid()) {
                $data['image'] = $data['image']->store('articles', 'public');
            } else {
                unset($data['image']);
            }
        }

        return Article::create($data);
    }

    public function update(Article $article, array $data)
    {
        if (isset($data['delete_image']) && $data['delete_image']) {
            if ($article->image) {
                Storage::disk('public')->delete($article->image);
                $data['image'] = null;
            }
            unset($data['delete_image']);
        }

        if (isset($data['image']) && $data['image'] instanceof \Illuminate\Http\UploadedFile) {
            if ($data['image']->isValid()) {
                if ($article->image) {
                    Storage::disk('public')->delete($article->image);
                }
                
                $data['image'] = $data['image']->store('articles', 'public');
            } else {
                unset($data['image']);
            }
        }

        $article->update($data);
        return $article->fresh(['author', 'category']);
    }

    public function delete(Article $article)
    {
        if ($article->image) {
            Storage::disk('public')->delete($article->image);
        }

        $article->allComments()->delete();

        $article->delete();
    }

    public function incrementViews(Article $article)
    {
        $article->increment('views');
        $article->save();
    }
}