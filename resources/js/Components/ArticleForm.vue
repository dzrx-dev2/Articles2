<template>
  <div>
    <form @submit.prevent="submit">
      <div class="mb-6">
        <label for="title" class="block text-sm font-medium text-gray-700 mb-1">
          Заголовок *
        </label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
          :class="{ 'border-red-500': form.errors.title }"
          placeholder="Введите заголовок статьи"
          required
        />
        <p v-if="form.errors.title" class="mt-1 text-sm text-red-600">
          {{ form.errors.title }}
        </p>
      </div>

      <div class="mb-6">
        <label for="category_id" class="block text-sm font-medium text-gray-700 mb-1">
          Категория *
        </label>
        <select
          id="category_id"
          v-model="form.category_id"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
          :class="{ 'border-red-500': form.errors.category_id }"
          required
        >
          <option value="" disabled>Выберите категорию</option>
          <option
            v-for="category in normalizedCategories"
            :key="category.id"
            :value="category.id"
          >
            {{ category.name }}
          </option>
        </select>
        <p v-if="form.errors.category_id" class="mt-1 text-sm text-red-600">
          {{ form.errors.category_id }}
        </p>
      </div>

      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Изображение
        </label>
        
        <div v-if="imagePreview" class="mb-4">
          <div class="relative inline-block">
            <img 
              :src="imagePreview" 
              alt="Preview" 
              class="w-64 h-48 object-cover rounded-lg"
            />
            <button
              type="button"
              @click="removeImage"
              class="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors duration-200"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div v-if="article?.image && !imagePreview" class="mb-4">
          <img 
            :src="article.image" 
            alt="Current" 
            class="w-64 h-48 object-cover rounded-lg"
          />
          <div class="mt-2 flex items-center">
            <input
              id="delete_image"
              v-model="form.delete_image"
              type="checkbox"
              class="rounded border-gray-300 text-primary-600 focus:ring-primary-500 transition-colors duration-200"
            />
            <label for="delete_image" class="ml-2 text-sm text-red-600">
              Удалить изображение
            </label>
          </div>
        </div>

        <div class="flex items-center">
          <label 
            for="image-upload"
            class="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 transition-colors duration-200 flex items-center"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {{ imagePreview ? 'Изменить изображение' : (article?.image ? 'Изменить изображение' : 'Загрузить изображение') }}
          </label>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            @change="handleImageUpload"
            class="hidden"
          />
          <span v-if="imageFile" class="ml-3 text-sm text-gray-500">
            {{ imageFile.name }}
          </span>
        </div>
        
        <p v-if="form.errors.image" class="mt-1 text-sm text-red-600">
          {{ form.errors.image }}
        </p>
        <p class="mt-1 text-sm text-gray-500">
          Максимальный размер: 2MB. Допустимые форматы: JPG, PNG, GIF, WEBP
        </p>
      </div>

      <div class="mb-6">
        <label for="content" class="block text-sm font-medium text-gray-700 mb-1">
          Содержимое *
        </label>
        <textarea
          id="content"
          v-model="form.content"
          rows="12"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono transition-colors duration-200"
          :class="{ 'border-red-500': form.errors.content }"
          placeholder="Напишите содержимое статьи..."
          required
        ></textarea>
        <p v-if="form.errors.content" class="mt-1 text-sm text-red-600">
          {{ form.errors.content }}
        </p>
        <div class="mt-2 text-sm text-gray-500">
          {{ wordCount }} слов, примерно {{ readingTime }} мин чтения
        </div>
      </div>

      <div class="mb-6">
        <label class="flex items-center">
          <input
            v-model="form.is_published"
            type="checkbox"
            class="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50 transition-colors duration-200"
          />
          <span class="ml-2 text-sm text-gray-700">
            Опубликовать сразу
          </span>
        </label>
      </div>

      <div class="flex items-center justify-between pt-6 border-t border-gray-200">
        <div>
          <Link 
            :href="article ? route('articles.show', { article: article.id }) : route('articles.index')"
            class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors duration-200"
          >
            Отмена
          </Link>
        </div>
        <div class="flex items-center space-x-3">
          <button
            type="button"
            @click="saveDraft"
            class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors duration-200"
            :disabled="form.processing"
          >
            Сохранить черновик
          </button>
          <button
            type="submit"
            class="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200 flex items-center"
            :disabled="form.processing"
          >
            <svg v-if="!form.processing" class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            <span v-if="form.processing">Сохранение...</span>
            <span v-else>{{ article ? 'Обновить статью' : 'Опубликовать' }}</span>
          </button>
        </div>
      </div>
    </form>
  </div>
</template>

<script>
import { Link, useForm } from '@inertiajs/vue3'

export default {
  components: {
    Link
  },
  
  props: {
    article: Object,
    categories: [Array, Object]
  },
  
  data() {
    return {
      imagePreview: null,
      imageFile: null,
      form: useForm({
        title: this.article?.title || '',
        content: this.article?.content || '',
        category_id: this.article?.category_id ? String(this.article.category_id) : '',
        image: null,
        delete_image: false,
        is_published: this.article?.is_published ?? true
      })
    }
  },
  
  computed: {
    normalizedCategories() {
      if (!this.categories) return []
      
      if (Array.isArray(this.categories)) {
        return this.categories
      }
      
      if (this.categories.data && Array.isArray(this.categories.data)) {
        return this.categories.data
      }
      
      return Object.values(this.categories)
    },
    
    wordCount() {
      const words = this.form.content.trim().split(/\s+/).filter(word => word.length > 0)
      return words.length
    },
    
    readingTime() {
      const wordsPerMinute = 200
      const words = this.wordCount
      return Math.max(1, Math.ceil(words / wordsPerMinute))
    }
  },
  
  methods: {
    handleImageUpload(event) {
      const file = event.target.files[0]
      if (file) {

        if (file.size > 2 * 1024 * 1024) {
          alert('Размер файла не должен превышать 2MB')
          event.target.value = ''
          return
        }
        
        const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
        if (!validTypes.includes(file.type)) {
          alert('Допустимые форматы: JPG, PNG, GIF, WEBP')
          event.target.value = ''
          return
        }
        
        this.imageFile = file
        this.form.image = file
        
        const reader = new FileReader()
        reader.onload = (e) => {
          this.imagePreview = e.target.result
        }
        reader.readAsDataURL(file)
        
        if (this.form.delete_image) {
          this.form.delete_image = false
        }
      }
    },
    
    removeImage() {
      this.imagePreview = null
      this.imageFile = null
      this.form.image = null
      
      const fileInput = document.getElementById('image-upload')
      if (fileInput) {
        fileInput.value = ''
      }
      
      if (this.article?.image) {
        this.form.delete_image = true
      }
    },
    
    saveDraft() {
      this.form.is_published = false
      this.submit()
    },
    
    submit() {
      if (this.article) {
        this.form.put(route('articles.update', { article: this.article.id }), {
          preserveScroll: true,
          onSuccess: () => {
            this.form.reset()
          }
        })
      } else {
        this.form.post(route('articles.store'), {
          preserveScroll: true,
          onSuccess: () => {
            this.form.reset()
          }
        })
      }
    }
  }
}
</script>