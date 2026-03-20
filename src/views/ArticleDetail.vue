<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useArticleStore, useCommentStore, useLikeStore } from '../stores';
import type { Article } from '../types';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import CommentSection from '../components/CommentSection.vue';
import ShareButton from '../components/ShareButton.vue';

const props = defineProps<{
  id: string;
}>();

const router = useRouter();
const articleStore = useArticleStore();
const commentStore = useCommentStore();
const likeStore = useLikeStore();

const article = ref<Article | null>(null);
const isLoading = ref(true);

const commentCount = computed(() => commentStore.getCommentCountByArticleId(props.id));
const likeInfo = computed(() => likeStore.getLikeInfo(props.id));

const relatedArticles = computed(() => {
  if (!article.value) return [];
  return articleStore.articles
    .filter(a =>
      a.id !== article.value!.id &&
      (a.category === article.value!.category ||
       a.tags.some(tag => article.value!.tags.includes(tag)))
    )
    .slice(0, 3);
});

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const goBack = () => {
  router.back();
};

const goToArticle = (id: string) => {
  router.push(`/article/${id}`);
};

const handleLike = () => {
  likeStore.toggleLike(props.id);
};

onMounted(async () => {
  isLoading.value = true;
  const result = await articleStore.fetchArticleById(props.id);
  if (result) {
    article.value = result;
    articleStore.incrementViews(props.id);
  } else {
    router.push('/');
  }
  isLoading.value = false;
});
</script>

<template>
  <div class="article-detail">
    <div class="detail-container">
      <button class="back-btn" @click="goBack">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
        返回
      </button>

      <div v-if="isLoading" class="loading-container">
        <LoadingSpinner size="large" />
        <p>加载文章中...</p>
      </div>

      <article v-else-if="article" class="article-content">
        <header class="article-header">
          <div class="article-meta-top">
            <span class="category">{{ article.category }}</span>
            <span class="divider">·</span>
            <span class="read-time">{{ article.readTime }} 分钟阅读</span>
          </div>
          <div class="title-row">
            <h1 class="article-title">{{ article.title }}</h1>
            <ShareButton
              :title="article.title"
              :description="article.excerpt"
              variant="with-text"
            />
          </div>
          <div class="article-meta">
            <div class="author-info">
              <div class="author-avatar">{{ article.author[0] }}</div>
              <div class="author-details">
                <span class="author-name">{{ article.author }}</span>
                <span class="publish-date">{{ formatDate(article.publishDate) }}</span>
              </div>
            </div>
            <div class="article-stats">
              <span class="stat">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                {{ article.views }} 阅读
              </span>
              <span class="stat">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
                {{ commentCount }} 评论
              </span>
            </div>
          </div>
        </header>

        <div class="article-cover">
          <img :src="article.cover" :alt="article.title">
        </div>

        <div class="article-body" v-html="article.content"></div>

        <footer class="article-footer">
          <div class="article-tags">
            <span class="tags-label">标签:</span>
            <span
              v-for="tag in article.tags"
              :key="tag"
              class="tag"
            >
              {{ tag }}
            </span>
          </div>
          <div class="article-actions">
            <button
              class="like-action"
              :class="{ 'liked': likeInfo.isLiked }"
              @click="handleLike"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <span class="like-count">{{ likeInfo.count }}</span>
              <span class="like-text">{{ likeInfo.isLiked ? '已点赞' : '点赞' }}</span>
            </button>
            <ShareButton
              :title="article.title"
              :description="article.excerpt"
              variant="with-text"
            />
          </div>
        </footer>
      </article>

      <CommentSection :article-id="props.id" />

      <section v-if="relatedArticles.length > 0" class="related-articles">
        <h2 class="section-title">相关文章</h2>
        <div class="related-grid">
          <article
            v-for="related in relatedArticles"
            :key="related.id"
            class="related-card"
            @click="goToArticle(related.id)"
          >
            <div class="related-image">
              <img :src="related.cover" :alt="related.title">
            </div>
            <div class="related-content">
              <h3>{{ related.title }}</h3>
              <p>{{ related.excerpt }}</p>
            </div>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.article-detail {
  padding: 24px;
}

.detail-container {
  max-width: 800px;
  margin: 0 auto;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 24px;
  padding: 8px 16px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.back-btn:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.back-btn svg {
  width: 16px;
  height: 16px;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 64px 0;
  gap: 16px;
  color: var(--text-secondary);
}

.article-content {
  background: var(--bg-primary);
  border-radius: 16px;
  border: 1px solid var(--border-color);
  overflow: hidden;
}

.article-header {
  padding: 32px;
  border-bottom: 1px solid var(--border-color);
}

.article-meta-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  font-size: 14px;
}

.category {
  padding: 4px 12px;
  background: var(--primary-light);
  color: var(--primary-color);
  border-radius: 16px;
  font-weight: 500;
}

.divider {
  color: var(--text-tertiary);
}

.read-time {
  color: var(--text-secondary);
}

.title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 24px;
}

.article-title {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.3;
  flex: 1;
}

.article-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.author-avatar {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--primary-color);
  color: white;
  font-size: 18px;
  font-weight: 600;
  border-radius: 50%;
}

.author-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.author-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.publish-date {
  font-size: 13px;
  color: var(--text-tertiary);
}

.article-stats {
  display: flex;
  gap: 16px;
}

.stat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--text-secondary);
}

.stat svg {
  width: 16px;
  height: 16px;
}

.article-cover {
  width: 100%;
  height: 400px;
  overflow: hidden;
}

.article-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.article-body {
  padding: 32px;
  font-size: 16px;
  line-height: 1.8;
  color: var(--text-primary);
}

.article-body :deep(h2) {
  font-size: 24px;
  font-weight: 600;
  margin: 32px 0 16px;
  color: var(--text-primary);
}

.article-body :deep(p) {
  margin-bottom: 16px;
}

.article-footer {
  padding: 24px 32px;
  border-top: 1px solid var(--border-color);
  background: var(--bg-secondary);
}

.article-tags {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.article-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.like-action {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--text-secondary);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.like-action:hover {
  background: #fef2f2;
  border-color: #fecaca;
  color: #ef4444;
}

.like-action.liked {
  background: #fef2f2;
  border-color: #fecaca;
  color: #ef4444;
}

.like-action.liked svg {
  fill: #ef4444;
  stroke: #ef4444;
}

.like-action svg {
  width: 20px;
  height: 20px;
}

.like-count {
  font-weight: 600;
}

.tags-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
}

.tag {
  padding: 6px 14px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  font-size: 13px;
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.tag:hover {
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.related-articles {
  margin-top: 48px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.related-card {
  background: var(--bg-primary);
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border-color);
  cursor: pointer;
  transition: all 0.3s ease;
}

.related-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: var(--primary-light);
}

.related-image {
  width: 100%;
  height: 140px;
  overflow: hidden;
}

.related-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.related-card:hover .related-image img {
  transform: scale(1.05);
}

.related-content {
  padding: 16px;
}

.related-content h3 {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.related-content p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 768px) {
  .article-detail {
    padding: 16px;
  }

  .article-header {
    padding: 24px;
  }

  .title-row {
    flex-direction: column;
    gap: 12px;
  }

  .article-title {
    font-size: 24px;
  }

  .article-cover {
    height: 240px;
  }

  .article-body {
    padding: 24px;
    font-size: 15px;
  }

  .article-body :deep(h2) {
    font-size: 20px;
  }

  .article-footer {
    padding: 20px 24px;
  }

  .article-meta {
    flex-direction: column;
    align-items: flex-start;
  }

  .article-actions {
    flex-direction: column;
    width: 100%;
  }

  .like-action {
    width: 100%;
    justify-content: center;
  }
}
</style>
