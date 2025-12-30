<template>
  <article class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
    <div v-if="article.image" class="h-48 overflow-hidden">
      <img 
        :src="article.image" 
        :alt="article.title"
        class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
      />
    </div>
    <div v-else class="h-48 bg-gray-200 flex items-center justify-center">
      <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    </div>

    <div class="p-6">
      <div class="mb-3">
        <span class="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary-100 text-primary-800">
          {{ article.category?.name || 'Без категории' }}
        </span>
      </div>

      <h3 class="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
        <Link :href="route('articles.show', { article: article.id })" class="hover:text-primary-600 transition-colors">
          {{ article.title }}
        </Link>
      </h3>

      <p class="text-gray-600 mb-4 line-clamp-3">
        {{ article.excerpt || 'Нет описания' }}
      </p>

      <div class="flex items-center justify-between text-sm text-gray-500">
        <div class="flex items-center space-x-4">
          <div class="flex items-center">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>{{ article.author?.name || 'Неизвестный автор' }}</span>
          </div>

          <div class="flex items-center">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{{ formattedDate }}</span>
          </div>
        </div>

        <div class="flex items-center space-x-3">
          <div class="flex items-center" :title="`${article.views} просмотров`">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span>{{ article.views || 0 }}</span>
          </div>

          <div class="flex items-center" :title="`${article.comments_count || 0} комментариев`">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span>{{ article.comments_count || 0 }}</span>
          </div>
        </div>
      </div>

      <div v-if="canEdit" class="mt-4 pt-4 border-t border-gray-100 flex justify-end space-x-2">
        <Link 
          :href="route('articles.edit', { article: article.id })"
          class="px-3 py-1 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
        >
          Редактировать
        </Link>
        <button
          @click="deleteArticle"
          class="px-3 py-1 text-sm rounded-lg border border-red-300 text-red-700 hover:bg-red-50 transition-colors duration-200"
        >
          Удалить
        </button>
      </div>
    </div>
  </article>
</template>

<script>
import { Link, router } from '@inertiajs/vue3'

export default {
  name: 'ArticleCard',
  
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
        year: 'numeric'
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
          preserveScroll: true,
          onSuccess: () => {
            //
          }
        })
      }
    }
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>