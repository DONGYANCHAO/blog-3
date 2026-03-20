<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import type { Article } from '../types';
import { useArticleStore, useCommentStore, useLikeStore } from '../stores';
import ShareButton from './ShareButton.vue';

const props = defineProps<{
  article: Article;
}>();

const router = useRouter();
const articleStore = useArticleStore();
const commentStore = useCommentStore();
const likeStore = useLikeStore();

const commentCount = computed(() => commentStore.getCommentCountByArticleId(props.article.id));
const likeInfo = computed(() => likeStore.getLikeInfo(props.article.id));

const handleClick = () => {
  articleStore.incrementViews(props.article.id);
  router.push(`/article/${props.article.id}`);
};

const handleLike = (e: Event) => {
  e.stopPropagation();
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
</script>

<template>
  <article class="article-card">
    <div class="card-image" @click="handleClick">
      <img :src="article.cover" :alt="article.title" loading="lazy">
      <span class="category-badge">{{ article.category }}</span>
      <div class="card-overlay" @click.stop>
        <ShareButton
          :title="article.title"
          :description="article.excerpt"
          variant="icon-only"
        />
      </div>
    </div>
    <div class="card-content" @click="handleClick">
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
      <div class="card-actions">
        <div class="card-tags">
          <span v-for="tag in article.tags.slice(0, 3)" :key="tag" class="tag">
            {{ tag }}
          </span>
        </div>
        <div class="action-buttons">
          <button
            class="action-btn like-btn"
            :class="{ 'liked': likeInfo.isLiked }"
            @click.stop="handleLike"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span>{{ likeInfo.count }}</span>
          </button>
          <span class="action-btn comment-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
            <span>{{ commentCount }}</span>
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

.card-overlay {
  position: absolute;
  top: 12px;
  right: 12px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.article-card:hover .card-overlay {
  opacity: 1;
}

.card-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.action-buttons {
  display: flex;
  align-items: center;
  gap: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-size: 12px;
  color: var(--text-tertiary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn svg {
  width: 14px;
  height: 14px;
}

.like-btn:hover {
  background: #fef2f2;
  border-color: #fecaca;
  color: #ef4444;
}

.like-btn.liked {
  background: #fef2f2;
  border-color: #fecaca;
  color: #ef4444;
}

.like-btn.liked svg {
  fill: #ef4444;
  stroke: #ef4444;
}

.comment-btn {
  cursor: default;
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
