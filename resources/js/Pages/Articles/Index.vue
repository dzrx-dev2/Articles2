<template>
  <AppLayout>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Статьи</h1>
        <Link 
          v-if="authUser"
          :href="route('articles.create')"
          class="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200 flex items-center"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Новая статья
        </Link>
      </div>

      <ArticleList 
        :articles="articles"
        :categories="categories"
        :filters="filters"
      />
    </div>
  </AppLayout>
</template>

<script>
import AppLayout from '@/Layouts/AppLayout.vue'
import ArticleList from '@/Components/ArticleList.vue'
import { Link } from '@inertiajs/vue3'

export default {
  name: 'ArticlesIndex',
  
  components: {
    AppLayout,
    ArticleList,
    Link
  },
  
  props: {
    articles: Object,
    categories: [Array, Object],
    filters: Object
  },
  
  computed: {
    authUser() {
      return this.$page?.props?.auth?.user
    }
  }
}
</script>