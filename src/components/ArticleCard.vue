<script setup lang="ts">
import { useRouter } from 'vue-router';
import type { Article } from '../types';
import { useArticleStore, useLikeStore, useCommentStore } from '../stores';
import ShareButton from './ShareButton.vue';

const props = defineProps<{
  article: Article;
}>();

const router = useRouter();
const articleStore = useArticleStore();
const likeStore = useLikeStore();
const commentStore = useCommentStore();

const handleClick = () => {
  articleStore.incrementViews(props.article.id);
  router.push(`/article/${props.article.id}`);
};

const handleLike = (event: Event) => {
  event.stopPropagation();
  likeStore.toggleLike(props.article.id);
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const isLiked = () => likeStore.isLiked(props.article.id);
const getLikeCount = () => likeStore.getLikeCount(props.article.id);
const getCommentCount = () => commentStore.getCommentCountByArticleId(props.article.id);
</script>

<template>
  <article class="article-card" @click="handleClick">
    <div class="card-image">
      <img :src="article.cover" :alt="article.title" loading="lazy">
      <span class="category-badge">{{ article.category }}</span>
      <ShareButton 
        :article-id="article.id" 
        :title="article.title" 
        :show-text="false"
        position="card"
      />
    </div>
    <div class="card-content">
      <h2 class="card-title">{{ article.title }}</h2>
      <p class="card-excerpt">{{ article.excerpt }}</p>
      <div class="card-meta">
        <div class="meta-left">
          <span class="author">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            {{ article.author }}
          </span>
          <span class="date">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            {{ formatDate(article.publishDate) }}
          </span>
        </div>
        <div class="meta-right">
          <span class="read-time">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            {{ article.readTime }}分钟
          </span>
          <span class="views">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            {{ article.views }}
          </span>
        </div>
      </div>
      <div class="card-footer">
        <div class="card-tags">
          <span v-for="tag in article.tags.slice(0, 3)" :key="tag" class="tag">
            {{ tag }}
          </span>
        </div>
        <div class="card-actions">
          <button 
            class="action-btn like-btn" 
            :class="{ liked: isLiked() }"
            @click="handleLike"
            :title="isLiked() ? '取消点赞' : '点赞'"
          >
            <svg viewBox="0 0 24 24" :fill="isLiked() ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span>{{ getLikeCount() }}</span>
          </button>
          <span class="action-btn comment-count">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span>{{ getCommentCount() }}</span>
          </span>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.article-card {
  background: var(--bg-primary);
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border-color);
  cursor: pointer;
  transition: all 0.3s ease;
}

.article-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--primary-light);
}

.card-image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.article-card:hover .card-image img {
  transform: scale(1.05);
}

.category-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 12px;
  background: var(--primary-color);
  color: white;
  font-size: 12px;
  font-weight: 500;
  border-radius: 16px;
  backdrop-filter: blur(4px);
}

.card-content {
  padding: 20px;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.3s ease;
}

.article-card:hover .card-title {
  color: var(--primary-color);
}

.card-excerpt {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
}

.meta-left,
.meta-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.card-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-tertiary);
}

.card-meta svg {
  width: 14px;
  height: 14px;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.card-tags .tag {
  padding: 3px 8px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 4px;
  font-size: 11px;
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.card-tags .tag:hover {
  background: var(--primary-light);
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.card-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: transparent;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  color: var(--text-tertiary);
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn svg {
  width: 16px;
  height: 16px;
}

.like-btn:hover {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
}

.like-btn.liked {
  color: #ef4444;
}

.like-btn.liked svg {
  animation: heartBeat 0.3s ease-in-out;
}

@keyframes heartBeat {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.comment-count {
  cursor: default;
}

.article-card:hover .share-button-container.card {
  opacity: 1;
}

@media (max-width: 640px) {
  .card-image {
    height: 160px;
  }

  .card-content {
    padding: 16px;
  }

  .card-title {
    font-size: 16px;
  }

  .card-excerpt {
    font-size: 13px;
  }

  .card-meta {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
