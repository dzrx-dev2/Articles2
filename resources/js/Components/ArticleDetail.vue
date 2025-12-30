<template>
  <div>
    <nav class="mb-6">
      <ol class="flex items-center space-x-2 text-sm text-gray-600">
        <li>
          <Link :href="route('articles.index')" class="hover:text-primary-600 transition-colors duration-200">
            Статьи
          </Link>
        </li>
        <li>/</li>
        <li class="text-gray-900 font-medium truncate">
          {{ article.title }}
        </li>
      </ol>
    </nav>

    <article class="bg-white rounded-lg shadow-md overflow-hidden mb-8">
      <div v-if="article.image" class="h-96 overflow-hidden">
        <img 
          :src="article.image" 
          :alt="article.title"
          class="w-full h-full object-cover"
        />
      </div>
      <div v-else class="h-48 bg-gray-200 flex items-center justify-center">
        <svg class="w-20 h-20 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>

      <div class="p-8">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          {{ article.title }}
        </h1>
        
        <div class="flex flex-wrap items-center gap-4 mb-8 pb-8 border-b border-gray-200">
          <div class="flex items-center">
            <div class="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mr-3">
              <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <p class="font-medium text-gray-900">{{ article.author?.name || 'Неизвестный автор' }}</p>
              <p class="text-sm text-gray-500">{{ formattedDate }}</p>
            </div>
          </div>

          <div v-if="article.category" class="flex items-center">
            <svg class="w-5 h-5 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <span class="text-primary-600 font-medium">
              {{ article.category.name }}
            </span>
          </div>

          <div class="flex items-center space-x-4">
            <div class="flex items-center text-gray-600">
              <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span>{{ article.views || 0 }}</span>
            </div>
            
            <div class="flex items-center text-gray-600">
              <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span>{{ article.comments_count || 0 }}</span>
            </div>
          </div>
        </div>

        <div class="mb-8">
          <div class="text-gray-700 leading-relaxed whitespace-pre-line prose max-w-none">
            {{ article.content }}
          </div>
        </div>

        <div v-if="canEdit" class="flex items-center space-x-3 pt-6 border-t border-gray-200">
          <Link 
            :href="route('articles.edit', { article: article.id })"
            class="px-4 py-2 bg-yellow-500 text-white rounded-lg font-medium hover:bg-yellow-600 transition-colors duration-200 flex items-center"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Редактировать
          </Link>
          <button
            @click="deleteArticle"
            class="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors duration-200 flex items-center"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Удалить
          </button>
        </div>
      </div>
    </article>
  </div>
</template>

<script>
import { Link, router } from '@inertiajs/vue3'

export default {
  name: 'ArticleDetail',
  
  components: {
    Link
  },
  
  props: {
    article: {
      type: Object,
      required: true
    }
  },
  
  computed: {
    formattedDate() {
      if (!this.article.created_at) return ''
      const date = new Date(this.article.created_at)
      return date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    },
    
    canEdit() {
      const user = this.$page?.props?.auth?.user
      if (!user) return false
      
      return user.id === this.article.author_id || (user.is_admin === true)
    }
  },
  
  methods: {
    deleteArticle() {
      if (confirm('Вы уверены, что хотите удалить эту статью?')) {
        router.delete(route('articles.destroy', { article: this.article.id }), {
          onSuccess: () => {
            route('articles.index')
          }
        })
      }
    }
  }
}
</script>