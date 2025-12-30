<template>
  <div>
    <div class="bg-white rounded-lg shadow-md p-6 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Поиск</label>
          <input 
            v-model="localFilters.search"
            type="text"
            placeholder="Поиск статей..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
            @input="debounceSearch"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Категория</label>
          <select 
            v-model="localFilters.category"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
            @change="applyFilters"
          >
            <option value="">Все категории</option>
            <option 
              v-for="category in normalizedCategories"
              :key="category.id"
              :value="category.id"
            >
              {{ category.name }}
            </option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Сортировка</label>
          <select 
            v-model="localFilters.sort"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
            @change="applyFilters"
          >
            <option value="newest">Сначала новые</option>
            <option value="oldest">Сначала старые</option>
            <option value="popular">Популярные</option>
          </select>
        </div>
      </div>
    </div>

    <div v-if="articles.data && articles.data.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="article in articles.data"
        :key="article.id"
        class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
      >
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

          <h3 class="text-xl font-bold text-gray-900 mb-3">
            <Link :href="route('articles.show', { article: article.id })" class="hover:text-primary-600 transition-colors duration-200">
              {{ article.title }}
            </Link>
          </h3>

          <p class="text-gray-600 mb-4 line-clamp-3">
            {{ article.excerpt || 'Нет описания' }}
          </p>

          <div class="flex items-center justify-between text-sm text-gray-500">
            <div class="flex items-center space-x-2">
              <span>{{ article.author?.name || 'Неизвестный автор' }}</span>
              <span>•</span>
              <span>{{ formatDate(article.created_at) }}</span>
            </div>
            <div class="flex items-center space-x-3">
              <span class="flex items-center">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {{ article.views || 0 }}
              </span>
              <span class="flex items-center">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                {{ article.comments_count || 0 }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-12">
      <svg class="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
      </svg>
      <h3 class="mt-4 text-lg font-medium text-gray-900">Статьи не найдены</h3>
      <p class="mt-2 text-gray-600">Попробуйте изменить параметры поиска</p>
      <button 
        @click="resetFilters"
        class="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200"
      >
        Сбросить фильтры
      </button>
    </div>

    <div v-if="articles.links && articles.links.length > 3" class="mt-8">
      <div class="flex flex-col sm:flex-row items-center justify-between">
        <div class="text-sm text-gray-700 mb-4 sm:mb-0">
          <span v-if="articles.from && articles.to && articles.total">
            Показано с {{ articles.from }} по {{ articles.to }} из {{ articles.total }}
          </span>
        </div>
        <div class="flex space-x-1">
          <template v-for="(link, key) in articles.links">
            <Link
              v-if="link.url"
              :key="key"
              :href="link.url"
              class="px-3 py-2 border rounded-lg transition-colors duration-200"
              :class="{
                'border-primary-500 bg-primary-50 text-primary-600': link.active,
                'border-gray-300 text-gray-700 hover:bg-gray-50': !link.active
              }"
              v-html="link.label"
            />
            <span
              v-else
              :key="'key-' + key"
              class="px-3 py-2 text-gray-500"
              v-html="link.label"
            />
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Link, router } from '@inertiajs/vue3'

export default {
  name: 'ArticleList',
  
  components: {
    Link
  },
  
  props: {
    articles: {
      type: Object,
      default: () => ({ data: [], links: [] })
    },
    categories: [Array, Object],
    filters: {
      type: Object,
      default: () => ({})
    }
  },
  
  data() {
    return {
      localFilters: {
        search: this.filters?.search || '',
        category: this.filters?.category || '',
        sort: this.filters?.sort || 'newest'
      },
      searchTimeout: null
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
    }
  },
  
  methods: {
    formatDate(dateString) {
      if (!dateString) return ''
      const date = new Date(dateString)
      const options = { day: 'numeric', month: 'short', year: 'numeric' }
      return date.toLocaleDateString('ru-RU', options)
    },
    
    debounceSearch() {
      if (this.searchTimeout) {
        clearTimeout(this.searchTimeout)
      }
      
      this.searchTimeout = setTimeout(() => {
        this.applyFilters()
      }, 500)
    },
    
    applyFilters() {
      const params = { ...this.localFilters }
      
      Object.keys(params).forEach(key => {
        if (params[key] === '' || params[key] === null || params[key] === undefined) {
          delete params[key]
        }
      })
      
      router.get(route('articles.index'), params, {
        preserveState: true,
        preserveScroll: true,
        replace: true
      })
    },
    
    resetFilters() {
      this.localFilters = { 
        search: '', 
        category: '', 
        sort: 'newest' 
      }
      this.applyFilters()
    }
  }
}
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>