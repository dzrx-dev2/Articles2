<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ArticleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        $rules = [
            'title' => 'required|string|min:3|max:255',
            'content' => 'required|string|min:10',
            'category_id' => 'required|exists:categories,id',
            'is_published' => 'boolean',
            'delete_image' => 'boolean',
        ];

        if ($this->isMethod('POST')) {
            $rules['image'] = 'required|image|mimes:jpeg,png,jpg,gif,webp|max:2048';
        } else {
            $rules['image'] = 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048';
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Заголовок обязателен',
            'title.min' => 'Заголовок должен содержать минимум 3 символа',
            'title.max' => 'Заголовок не должен превышать 255 символов',
            
            'content.required' => 'Содержание обязательно',
            'content.min' => 'Содержание должно содержать минимум 10 символов',
            
            'category_id.required' => 'Выберите категорию',
            'category_id.exists' => 'Выбранная категория не существует',
            
            'image.required' => 'Изображение обязательно для новой статьи',
            'image.image' => 'Файл должен быть изображением',
            'image.mimes' => 'Допустимые форматы: JPEG, PNG, JPG, GIF, WEBP',
            'image.max' => 'Размер изображения не должен превышать 2MB',
        ];
    }
}