<?php

namespace App\Services;

use App\Models\Article;
use App\Models\Comment;
use Illuminate\Support\Facades\Auth;

class CommentService
{
    public function getComment($id)
    {
        $comment = Comment::find($id);
        
        if (!$comment) {
            throw new \Exception('Комментарий не найден');
        }
        
        return $comment;
    }

    public function getArticleComments($articleId)
    {
        $article = Article::find($articleId);
        
        if (!$article) {
            throw new \Exception('Статья не найдена');
        }
        
        return $article->comments()
            ->with(['author', 'replies.author'])
            ->whereNull('parent_id')
            ->latest()
            ->get();
    }

    public function create(array $data, $articleId)
    {
        if (!Auth::check()) {
            throw new \Exception('Пользователь не авторизован');
        }

        $article = Article::find($articleId);
        
        if (!$article) {
            throw new \Exception('Статья не найдена');
        }

        $comment = new Comment();
        $comment->article_id = $articleId;
        $comment->user_id = Auth::id();
        $comment->content = $data['content'];
        $comment->parent_id = $data['parent_id'] ?? null;
        $comment->save();

        $article->increment('comments_count');

        return $comment->load('author');
    }

    public function update(Comment $comment, array $data)
    {
        $this->checkPermission($comment);

        $comment->content = $data['content'];
        $comment->save();

        return $comment->load('author');
    }

    public function delete(Comment $comment)
    {
        $this->checkPermission($comment);

        $article = $comment->article;
        
        $comment->replies()->delete();
        
        $comment->delete();

        if ($article && $article->comments_count > 0) {
            $article->decrement('comments_count');
        }

        return true;
    }

    private function checkPermission(Comment $comment)
    {
        $user = Auth::user();
        
        if (!$user) {
            throw new \Exception('Пользователь не авторизован');
        }

        if ($user->id !== $comment->user_id && !$user->is_admin) {
            throw new \Exception('У вас нет прав для этого действия');
        }
    }
}