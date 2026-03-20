<script setup lang="ts">
import { ref, computed } from 'vue';
import { useCommentStore } from '../stores';

const props = defineProps<{
  articleId: string;
}>();

const commentStore = useCommentStore();

const nickname = ref('');
const email = ref('');
const content = ref('');
const isSubmitting = ref(false);

const comments = computed(() => commentStore.getCommentsByArticleId(props.articleId));
const commentCount = computed(() => commentStore.getCommentCountByArticleId(props.articleId));

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  if (days < 30) return `${days}天前`;
  
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const getInitials = (name: string) => {
  return name.charAt(0).toUpperCase();
};

const handleSubmit = () => {
  if (!nickname.value.trim() || !content.value.trim()) return;
  
  isSubmitting.value = true;
  
  commentStore.addComment(
    props.articleId,
    nickname.value,
    content.value,
    email.value || undefined
  );
  
  nickname.value = '';
  email.value = '';
  content.value = '';
  isSubmitting.value = false;
};
</script>

<template>
  <section class="comment-section">
    <h3 class="comment-title">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
      </svg>
      评论 ({{ commentCount }})
    </h3>
    
    <form class="comment-form" @submit.prevent="handleSubmit">
      <div class="form-row">
        <div class="form-group">
          <input
            v-model="nickname"
            type="text"
            placeholder="昵称 *"
            required
            maxlength="20"
          />
        </div>
        <div class="form-group">
          <input
            v-model="email"
            type="email"
            placeholder="邮箱（可选）"
            maxlength="50"
          />
        </div>
      </div>
      <div class="form-group">
        <textarea
          v-model="content"
          placeholder="写下你的评论..."
          required
          rows="4"
          maxlength="500"
        ></textarea>
        <span class="char-count">{{ content.length }}/500</span>
      </div>
      <button type="submit" class="submit-btn" :disabled="isSubmitting">
        {{ isSubmitting ? '发表中...' : '发表评论' }}
      </button>
    </form>
    
    <div class="comments-list">
      <div v-if="comments.length === 0" class="no-comments">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 0 1-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
        </svg>
        <p>暂无评论，快来抢沙发吧！</p>
      </div>
      
      <div
        v-for="comment in comments"
        :key="comment.id"
        class="comment-item"
      >
        <div class="comment-avatar" :style="{ backgroundColor: comment.avatar }">
          {{ getInitials(comment.nickname) }}
        </div>
        <div class="comment-content">
          <div class="comment-header">
            <span class="comment-author">{{ comment.nickname }}</span>
            <span class="comment-time">{{ formatDate(comment.createdAt) }}</span>
          </div>
          <p class="comment-text">{{ comment.content }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.comment-section {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--border-color);
}

.comment-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 24px;
}

.comment-title svg {
  width: 24px;
  height: 24px;
  color: var(--primary-color);
}

.comment-form {
  background: var(--bg-secondary);
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 24px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 12px;
}

.form-group {
  position: relative;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 14px;
  transition: all 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px var(--primary-light);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--text-tertiary);
}

.form-group textarea {
  resize: vertical;
  min-height: 100px;
}

.char-count {
  position: absolute;
  bottom: 8px;
  right: 12px;
  font-size: 12px;
  color: var(--text-tertiary);
}

.submit-btn {
  margin-top: 12px;
  padding: 12px 24px;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.submit-btn:hover:not(:disabled) {
  background: var(--primary-dark, #4f46e5);
  transform: translateY(-1px);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.no-comments {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48px 0;
  color: var(--text-tertiary);
}

.no-comments svg {
  width: 48px;
  height: 48px;
  margin-bottom: 16px;
  opacity: 0.5;
}

.no-comments p {
  font-size: 14px;
}

.comment-item {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: var(--bg-secondary);
  border-radius: 12px;
  border: 1px solid var(--border-color);
}

.comment-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
  font-weight: 600;
  flex-shrink: 0;
}

.comment-content {
  flex: 1;
  min-width: 0;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.comment-author {
  font-weight: 600;
  color: var(--text-primary);
  font-size: 14px;
}

.comment-time {
  font-size: 12px;
  color: var(--text-tertiary);
}

.comment-text {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
  word-break: break-word;
}

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .comment-item {
    padding: 12px;
  }
  
  .comment-avatar {
    width: 36px;
    height: 36px;
    font-size: 14px;
  }
}
</style>
