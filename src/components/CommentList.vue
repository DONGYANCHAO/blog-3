<script setup lang="ts">
import { computed } from 'vue';
import { useCommentStore } from '../stores';
import type { Comment } from '../types';
import CommentItem from './CommentItem.vue';

const props = defineProps<{
  articleId: string;
}>();

const commentStore = useCommentStore();

const comments = computed(() => {
  return commentStore.getCommentsByArticleId(props.articleId);
});

const commentCount = computed(() => {
  return commentStore.getCommentCountByArticleId(props.articleId);
});
</script>

<template>
  <div class="comment-list">
    <div class="list-header">
      <h3 class="list-title">
        评论
        <span class="comment-count">{{ commentCount }}</span>
      </h3>
    </div>
    
    <div v-if="comments.length > 0" class="comments-container">
      <CommentItem
        v-for="comment in comments"
        :key="comment.id"
        :comment="comment"
      />
    </div>
    
    <div v-else class="empty-state">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
      <p>暂无评论，快来发表第一条评论吧~</p>
    </div>
  </div>
</template>

<style scoped>
.comment-list {
  background: var(--bg-primary);
  border-radius: 12px;
  padding: 24px;
  border: 1px solid var(--border-color);
}

.list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-color);
}

.list-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.comment-count {
  padding: 2px 10px;
  background: var(--primary-light);
  color: var(--primary-color);
  font-size: 13px;
  font-weight: 500;
  border-radius: 12px;
}

.comments-container {
  display: flex;
  flex-direction: column;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  color: var(--text-tertiary);
}

.empty-state svg {
  width: 48px;
  height: 48px;
  margin-bottom: 16px;
  opacity: 0.5;
}

.empty-state p {
  font-size: 14px;
  margin: 0;
}
</style>