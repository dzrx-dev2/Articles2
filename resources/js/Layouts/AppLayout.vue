<template>
  <div>
    <nav class="bg-white shadow-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <Link :href="route('home')" class="flex items-center">
              <span class="text-2xl font-bold text-primary-600">Блог</span>
            </Link>
            
            <div class="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link 
                :href="route('articles.index')" 
                class="inline-flex items-center px-1 pt-1 text-sm font-medium border-b-2 border-transparent transition-colors duration-200"
                :class="currentRoute === '/' || currentRoute.startsWith('/articles') ? 'border-primary-500 text-gray-900' : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'"
              >
                Статьи
              </Link>
              <Link 
                v-if="authUser"
                :href="route('articles.create')" 
                class="inline-flex items-center px-1 pt-1 text-sm font-medium border-b-2 border-transparent transition-colors duration-200"
                :class="currentRoute === '/articles/create' ? 'border-primary-500 text-gray-900' : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'"
              >
                Новая статья
              </Link>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <div v-if="authUser" class="flex items-center space-x-3">
              <div class="flex items-center space-x-2">
                <div class="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                  <span class="text-primary-600 font-medium text-sm">
                    {{ authUser.name.charAt(0).toUpperCase() }}
                  </span>
                </div>
                <span class="text-sm text-gray-700 hidden md:inline">
                  {{ authUser.name }}
                </span>
              </div>
              <form @submit.prevent="logout">
                <button
                  type="submit"
                  class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors duration-200"
                >
                  Выйти
                </button>
              </form>
            </div>
            <div v-else class="flex items-center space-x-3">
              <a
                :href="route('login')" 
                class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors duration-200"
              >
                Войти
            </a>
              <a 
                :href="route('register')" 
                class="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200"
              >
                Регистрация
            </a>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <div v-if="flashSuccess" class="bg-green-100 border border-green-400 text-green-700 px-4 py-3">
      <div class="max-w-7xl mx-auto flex justify-between items-center">
        <span>{{ flashSuccess }}</span>
        <button @click="clearFlash" class="text-green-700 hover:text-green-900">
          ×
        </button>
      </div>
    </div>
    
    <div v-if="flashError" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3">
      <div class="max-w-7xl mx-auto flex justify-between items-center">
        <span>{{ flashError }}</span>
        <button @click="clearFlash" class="text-red-700 hover:text-red-900">
          ×
        </button>
      </div>
    </div>

    <main class="min-h-screen bg-gray-50 py-6">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <slot />
      </div>
    </main>
  </div>
</template>

<script>
import { Link, router } from '@inertiajs/vue3'

export default {
  name: 'AppLayout',
  
  components: {
    Link
  },
  
  computed: {
    currentRoute() {
      return this.$page?.url || window.location.pathname
    },
    
    authUser() {
      return this.$page?.props?.auth?.user
    },
    
    flashSuccess() {
      return this.$page?.props?.flash?.success
    },
    
    flashError() {
      return this.$page?.props?.flash?.error
    }
  },
  
  methods: {
    logout() {
      router.post(route('logout'))
    },
    
    clearFlash() {
      this.$inertia.visit(this.currentRoute, {
        preserveState: true,
        preserveScroll: true
      })
    }
  }
}
</script>