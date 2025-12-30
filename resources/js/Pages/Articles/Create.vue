<template>
  <AppLayout>
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Создать статью</h1>
      <ArticleForm :categories="categories" />
    </div>
  </AppLayout>
</template>

<script>
import AppLayout from '@/Layouts/AppLayout.vue'
import ArticleForm from '@/Components/ArticleForm.vue'

export default {
  components: {
    AppLayout,
    ArticleForm
  },
  
  props: {
    categories: [Array, Object]
  }
}
</script>