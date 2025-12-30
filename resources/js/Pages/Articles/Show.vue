<template>
  <AppLayout>
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ArticleDetail :article="article" />
    </div>
  </AppLayout>
</template>

<script>
import AppLayout from '@/Layouts/AppLayout.vue'
import ArticleDetail from '@/Components/ArticleDetail.vue'

export default {
  components: {
    AppLayout,
    ArticleDetail
  },
  
  props: {
    article: Object
  }
}
</script>