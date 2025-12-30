<?php

namespace App\Http\Controllers;

use App\Http\Requests\CommentRequest;
use App\Http\Resources\CommentResource;
use App\Services\CommentService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CommentController extends Controller
{
    protected $commentService;

    public function __construct(CommentService $commentService)
    {
        $this->commentService = $commentService;
    }

    public function index($articleId)
    {
        $comments = $this->commentService->getArticleComments($articleId);

        return response()->json([
            'comments' => CommentResource::collection($comments)
        ]);
    }

    public function store(CommentRequest $request, $articleId)
    {
        try {
            $comment = $this->commentService->create($request->validated(), $articleId);

            return response()->json([
                'success' => true,
                'comment' => new CommentResource($comment),
                'message' => 'Комментарий успешно добавлен!'
            ]);
                
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Ошибка при добавлении комментария: ' . $e->getMessage()
            ], 500);
        }
    }

    public function update(CommentRequest $request, $id)
    {
        try {
            $comment = $this->commentService->getComment($id);
            $updatedComment = $this->commentService->update($comment, $request->validated());

            return response()->json([
                'success' => true,
                'comment' => new CommentResource($updatedComment),
                'message' => 'Комментарий успешно обновлен!'
            ]);
                
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Ошибка при обновлении комментария: ' . $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $comment = $this->commentService->getComment($id);
            $this->commentService->delete($comment);

            return response()->json([
                'success' => true,
                'message' => 'Комментарий успешно удален!'
            ]);
                
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Ошибка при удалении комментария: ' . $e->getMessage()
            ], 500);
        }
    }
}