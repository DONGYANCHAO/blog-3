<script setup lang="ts">
import { ref, computed } from 'vue';
import { useCommentStore } from '../stores';
import type { Comment } from '../types';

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

const generateAvatar = (name: string) => {
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'];
  const colorIndex = name.charCodeAt(0) % colors.length;
  return {
    backgroundColor: colors[colorIndex],
    initial: name.charAt(0).toUpperCase()
  };
};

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
  if (days < 7) return `${days}天前`;
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const handleSubmit = async () => {
  if (!nickname.value.trim() || !content.value.trim()) {
    return;
  }

  isSubmitting.value = true;
  
  await new Promise(resolve => setTimeout(resolve, 300));
  
  commentStore.addComment(
    props.articleId,
    nickname.value,
    content.value,
    email.value || undefined
  );

  content.value = '';
  isSubmitting.value = false;
};
</script>

<template>
  <section class="comment-section">
    <div class="comment-header">
      <h3>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        评论 ({{ commentCount }})
      </h3>
    </div>

    <form class="comment-form" @submit.prevent="handleSubmit">
      <div class="form-row">
        <div class="form-group">
          <label for="nickname">昵称 *</label>
          <input
            id="nickname"
            v-model="nickname"
            type="text"
            placeholder="请输入昵称"
            required
            maxlength="20"
          />
        </div>
        <div class="form-group">
          <label for="email">邮箱 (可选)</label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="请输入邮箱"
            maxlength="50"
          />
        </div>
      </div>
      <div class="form-group">
        <label for="content">评论内容 *</label>
        <textarea
          id="content"
          v-model="content"
          placeholder="写下你的想法..."
          required
          rows="4"
          maxlength="500"
        ></textarea>
        <span class="char-count">{{ content.length }}/500</span>
      </div>
      <button type="submit" class="submit-btn" :disabled="isSubmitting || !nickname.trim() || !content.trim()">
        <svg v-if="isSubmitting" class="spinner" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" stroke-dasharray="30 70"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="22" y1="2" x2="11" y2="13"/>
          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
        {{ isSubmitting ? '发表中...' : '发表评论' }}
      </button>
    </form>

    <div class="comment-list">
      <div v-if="comments.length === 0" class="empty-comments">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <p>暂无评论，来发表第一条评论吧！</p>
      </div>
      <transition-group name="comment" tag="div">
        <div v-for="comment in comments" :key="comment.id" class="comment-item">
          <div class="comment-avatar" :style="generateAvatar(comment.nickname)">
            {{ generateAvatar(comment.nickname).initial }}
          </div>
          <div class="comment-body">
            <div class="comment-meta">
              <span class="comment-author">{{ comment.nickname }}</span>
              <span class="comment-time">{{ formatDate(comment.createdAt) }}</span>
            </div>
            <p class="comment-content">{{ comment.content }}</p>
          </div>
        </div>
      </transition-group>
    </div>
  </section>
</template>

<style scoped>
.comment-section {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--border-color);
}

.comment-header h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.25rem;
  color: var(--text-primary);
  margin-bottom: 24px;
}

.comment-header h3 svg {
  width: 24px;
  height: 24px;
  color: var(--primary-color);
}

.comment-form {
  background: var(--bg-secondary);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  margin-bottom: 16px;
  position: relative;
}

.form-group label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 0.9375rem;
  transition: all 0.2s;
  resize: vertical;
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

.char-count {
  position: absolute;
  right: 12px;
  bottom: 8px;
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.submit-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.9375rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.submit-btn:hover:not(:disabled) {
  background: var(--primary-hover);
  transform: translateY(-1px);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.submit-btn svg {
  width: 18px;
  height: 18px;
}

.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.comment-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.empty-comments {
  text-align: center;
  padding: 48px 24px;
  color: var(--text-tertiary);
}

.empty-comments svg {
  width: 64px;
  height: 64px;
  margin-bottom: 16px;
  opacity: 0.5;
}

.empty-comments p {
  font-size: 0.9375rem;
}

.comment-item {
  display: flex;
  gap: 16px;
  padding: 20px;
  background: var(--bg-secondary);
  border-radius: 12px;
  transition: transform 0.2s;
}

.comment-item:hover {
  transform: translateX(4px);
}

.comment-avatar {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  font-weight: 600;
  color: white;
}

.comment-body {
  flex: 1;
  min-width: 0;
}

.comment-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.comment-author {
  font-weight: 600;
  color: var(--text-primary);
}

.comment-time {
  font-size: 0.8125rem;
  color: var(--text-tertiary);
}

.comment-content {
  color: var(--text-secondary);
  line-height: 1.6;
  word-break: break-word;
}

.comment-enter-active,
.comment-leave-active {
  transition: all 0.3s ease;
}

.comment-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}

.comment-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .comment-item {
    flex-direction: column;
  }
  
  .comment-avatar {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }
}
</style>
