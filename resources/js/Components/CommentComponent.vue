<template>
  <div class="comment bg-gray-50 rounded-lg p-4" :class="{ 'ml-8': depth > 0 }">
    <div class="flex items-start justify-between mb-3">
      <div class="flex items-center">
        <div class="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mr-3">
          <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>

        <div>
          <h4 class="font-medium text-gray-900">{{ comment.author?.name || 'Аноним' }}</h4>
          <div class="flex items-center text-sm text-gray-500">
            <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {{ formattedDate }}
            <span v-if="comment.is_edited" class="ml-2 text-xs text-gray-400">
              (ред.)
            </span>
          </div>
        </div>
      </div>

      <div v-if="canEdit" class="flex items-center space-x-2">
        <button
          @click="toggleEdit"
          class="p-1 text-gray-500 hover:text-gray-700 transition-colors duration-200"
          :title="isEditing ? 'Отменить' : 'Редактировать'"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          @click="deleteComment"
          class="p-1 text-gray-500 hover:text-red-600 transition-colors duration-200"
          title="Удалить"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="isEditing" class="mb-3">
      <textarea
        v-model="editForm.content"
        rows="3"
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
        :class="{ 'border-red-500': editForm.errors.content }"
      ></textarea>
      <p v-if="editForm.errors.content" class="mt-1 text-sm text-red-600">
        {{ editForm.errors.content }}
      </p>
      <div class="mt-2 flex justify-end space-x-2">
        <button
          @click="cancelEdit"
          class="px-3 py-1 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
        >
          Отмена
        </button>
        <button
          @click="updateComment"
          class="px-3 py-1 text-sm rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors duration-200"
          :disabled="editForm.processing"
        >
          {{ editForm.processing ? 'Сохранение...' : 'Сохранить' }}
        </button>
      </div>
    </div>

    <div v-else>
      <p class="text-gray-700 whitespace-pre-wrap">{{ comment.content }}</p>
    </div>

    <div v-if="!isReplying && !isEditing" class="mt-3 flex items-center space-x-4">
      <button
        @click="toggleReply"
        class="text-sm text-primary-600 hover:text-primary-700 flex items-center transition-colors duration-200"
      >
        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
        </svg>
        Ответить
      </button>
    </div>

    <div v-if="isReplying" class="mt-4">
      <textarea
        v-model="replyForm.content"
        rows="3"
        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
        :class="{ 'border-red-500': replyForm.errors.content }"
        placeholder="Напишите ваш ответ..."
      ></textarea>
      <p v-if="replyForm.errors.content" class="mt-1 text-sm text-red-600">
        {{ replyForm.errors.content }}
      </p>
      <div class="mt-2 flex justify-end space-x-2">
        <button
          @click="cancelReply"
          class="px-3 py-1 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
        >
          Отмена
        </button>
        <button
          @click="submitReply"
          class="px-3 py-1 text-sm rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors duration-200"
          :disabled="replyForm.processing"
        >
          {{ replyForm.processing ? 'Отправка...' : 'Отправить' }}
        </button>
      </div>
    </div>

    <div v-if="comment.replies && comment.replies.length > 0" class="mt-4 space-y-4">
      <CommentComponent
        v-for="reply in comment.replies"
        :key="reply.id"
        :comment="reply"
        :depth="depth + 1"
        @deleted="$emit('deleted')"
        @updated="$emit('updated')"
      />
    </div>
  </div>
</template>

<script>
import { useForm } from '@inertiajs/vue3'

export default {
  name: 'CommentComponent',
  
  props: {
    comment: {
      type: Object,
      required: true
    },
    depth: {
      type: Number,
      default: 0
    }
  },
  
  emits: ['deleted', 'updated'],
  
  data() {
    return {
      isEditing: false,
      isReplying: false,
      editForm: useForm({
        content: this.comment.content
      }),
      replyForm: useForm({
        content: '',
        parent_id: this.comment.id
      })
    }
  },
  
  computed: {
    formattedDate() {
      if (!this.comment.created_at) return ''
      
      const date = new Date(this.comment.created_at)
      const now = new Date()
      const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
      const diffInDays = Math.floor(diffInHours / 24)
      
      if (diffInHours < 1) {
        return 'только что'
      } else if (diffInHours < 24) {
        return `${diffInHours} ч. назад`
      } else if (diffInDays < 7) {
        return `${diffInDays} д. назад`
      } else {
        return date.toLocaleDateString('ru-RU', {
          day: 'numeric',
          month: 'long',
          hour: '2-digit',
          minute: '2-digit'
        })
      }
    },
    
    canEdit() {
      const user = this.$page?.props?.auth?.user
      if (!user) return false
      
      return user.id === this.comment.user_id || (user.is_admin === true)
    }
  },
  
  methods: {
    toggleEdit() {
      this.isEditing = !this.isEditing
      if (this.isEditing) {
        this.editForm.content = this.comment.content
      }
    },
    
    cancelEdit() {
      this.isEditing = false
      this.editForm.reset()
    },
    
    updateComment() {
      this.editForm.put(route('comments.update', { comment: this.comment.id }), {
        preserveScroll: true,
        onSuccess: () => {
          this.isEditing = false
          this.$emit('updated')
        }
      })
    },
    
    deleteComment() {
      if (confirm('Вы уверены, что хотите удалить этот комментарий?')) {
        useForm({}).delete(route('comments.destroy', { comment: this.comment.id }), {
          preserveScroll: true,
          onSuccess: () => this.$emit('deleted')
        })
      }
    },
    
    toggleReply() {
      this.isReplying = !this.isReplying
      if (!this.isReplying) {
        this.replyForm.reset()
      }
    },
    
    cancelReply() {
      this.isReplying = false
      this.replyForm.reset()
    },
    
    submitReply() {
      const articleId = this.comment.article_id
      if (!articleId) {
        console.error('Article ID not found in comment')
        return
      }
      
      this.replyForm.post(route('comments.store', { article: articleId }), {
        preserveScroll: true,
        onSuccess: () => {
          this.isReplying = false
          this.replyForm.reset()
          this.$emit('updated')
        }
      })
    }
  }
}
</script>

<style scoped>
.comment {
  transition: all 0.2s ease;
}
</style>