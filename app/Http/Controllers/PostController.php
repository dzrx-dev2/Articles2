<?php

namespace App\Http\Controllers;

use App\Http\Requests\ArticleRequest;
use App\Http\Resources\ArticleResource;
use App\Http\Resources\CategoryResource;
use App\Services\ArticleService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PostController extends Controller
{
    protected $articleService;

    public function __construct(ArticleService $articleService)
    {
        $this->articleService = $articleService;
    }

    public function index(Request $request)
    {
        $articles = $this->articleService->getAll($request->all());
        $categories = $this->articleService->getCategories();

        return Inertia::render('Articles/Index', [
            'articles' => ArticleResource::collection($articles),
            'categories' => CategoryResource::collection($categories),
            'filters' => $request->only(['search', 'category', 'sort'])
        ]);
    }

    public function create()
    {
        $categories = $this->articleService->getCategories();

        return Inertia::render('Articles/Create', [
            'categories' => CategoryResource::collection($categories)
        ]);
    }

    public function store(ArticleRequest $request)
    {
        try {
            $article = $this->articleService->create($request->validated());
            
            return redirect()
                ->route('articles.show', $article->id)
                ->with('success', 'Статья успешно создана!');
                
        } catch (\Exception $e) {
            return back()
                ->withInput()
                ->withErrors(['error' => 'Ошибка при создании статьи: ' . $e->getMessage()]);
        }
    }

    public function show($id)
    {
        $article = $this->articleService->find($id, ['author', 'category']);
        
        if (!$article) {
            abort(404, 'Статья не найдена');
        }
        
        $this->articleService->incrementViews($article);

        return Inertia::render('Articles/Show', [
            'article' => new ArticleResource($article)
        ]);
    }

    public function edit($id)
    {
        $article = $this->articleService->find($id, ['author', 'category']);
        $categories = $this->articleService->getCategories();

        if (!$article) {
            abort(404, 'Статья не найдена');
        }

        if (auth()->id() !== $article->author_id && !(auth()->user()->is_admin ?? false)) {
            abort(403, 'У вас нет прав для редактирования этой статьи');
        }

        return Inertia::render('Articles/Edit', [
            'article' => new ArticleResource($article),
            'categories' => CategoryResource::collection($categories)
        ]);
    }

    public function update(ArticleRequest $request, $id)
    {
        $article = $this->articleService->find($id);

        if (!$article) {
            abort(404, 'Статья не найдена');
        }

        // Проверка прав
        if (auth()->id() !== $article->author_id && !(auth()->user()->is_admin ?? false)) {
            abort(403, 'У вас нет прав для редактирования этой статьи');
        }

        try {
            $this->articleService->update($article, $request->validated());
            
            return redirect()
                ->route('articles.show', $article->id)
                ->with('success', 'Статья успешно обновлена!');
                
        } catch (\Exception $e) {
            return back()
                ->withInput()
                ->withErrors(['error' => 'Ошибка при обновлении статьи: ' . $e->getMessage()]);
        }
    }

    public function destroy($id)
    {
        $article = $this->articleService->find($id);

        if (!$article) {
            abort(404, 'Статья не найдена');
        }

        if (auth()->id() !== $article->author_id && !(auth()->user()->is_admin ?? false)) {
            abort(403, 'У вас нет прав для удаления этой статьи');
        }

        try {
            $this->articleService->delete($article);
            
            return redirect()
                ->route('articles.index')
                ->with('success', 'Статья успешно удалена!');
                
        } catch (\Exception $e) {
            return back()
                ->withErrors(['error' => 'Ошибка при удалении статьи: ' . $e->getMessage()]);
        }
    }
}