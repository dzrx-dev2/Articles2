<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CommentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'content' => 'required|string|min:3|max:1000',
            'parent_id' => 'nullable|exists:comments,id',
        ];
    }

    public function messages(): array
    {
        return [
            'content.required' => 'Комментарий не может быть пустым',
            'content.min' => 'Комментарий должен содержать минимум 3 символа',
            'content.max' => 'Комментарий не должен превышать 1000 символов',
            'parent_id.exists' => 'Родительский комментарий не существует',
        ];
    }
}