<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useArticleStore, useLikeStore, useCommentStore } from '../stores';
import type { Article } from '../types';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import ShareButton from '../components/ShareButton.vue';
import CommentForm from '../components/CommentForm.vue';
import CommentList from '../components/CommentList.vue';

const props = defineProps<{
  id: string;
}>();

const router = useRouter();
const articleStore = useArticleStore();
const likeStore = useLikeStore();
const commentStore = useCommentStore();

const article = ref<Article | null>(null);
const isLoading = ref(true);

const isLiked = computed(() => {
  if (!article.value) return false;
  try {
    return likeStore.isLiked(article.value.id);
  } catch {
    return false;
  }
});

const likeCount = computed(() => {
  if (!article.value) return 0;
  try {
    return likeStore.getLikeCount(article.value.id);
  } catch {
    return 0;
  }
});

const commentCount = computed(() => {
  if (!article.value) return 0;
  try {
    return commentStore.getCommentCountByArticleId(article.value.id);
  } catch {
    return 0;
  }
});

const toggleLike = () => {
  if (article.value) {
    likeStore.toggleLike(article.value.id);
  }
};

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
  // 使用更安全的方式返回首页，避免跳转到其他站点
  if (window.history.length > 1 && document.referrer.includes(window.location.origin)) {
    router.back();
  } else {
    router.push('/');
  }
};

const goToArticle = (id: string) => {
  router.push(`/article/${id}`);
};

const loadArticle = async (id: string) => {
  isLoading.value = true;
  const result = await articleStore.fetchArticleById(id);
  if (result) {
    article.value = result;
    articleStore.incrementViews(id);
  } else {
    router.push('/');
  }
  isLoading.value = false;
};

onMounted(() => {
  loadArticle(props.id);
});

watch(() => props.id, (newId) => {
  loadArticle(newId);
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

      <!-- 加载状态 -->
      <div v-if="isLoading" class="loading-container">
        <LoadingSpinner size="large" />
        <p>加载文章中...</p>
      </div>

      <!-- 文章内容 -->
      <template v-if="!isLoading && article">
        <article class="article-content">
        <header class="article-header">
          <div class="article-meta-top">
            <span class="category">{{ article.category }}</span>
            <span class="divider">·</span>
            <span class="read-time">{{ article.readTime }} 分钟阅读</span>
          </div>
          <div class="title-row">
            <h1 class="article-title">{{ article.title }}</h1>
            <ShareButton
              :article-id="article.id"
              :article-title="article.title"
              :show-text="true"
            />
          </div>
          <div class="article-meta">
            <div class="author-info">
              <div class="author-avatar">{{ article.author && article.author.length > 0 ? article.author[0] : '?' }}</div>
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
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                {{ commentCount }} 评论
              </span>
              <button
                class="stat like-btn"
                :class="{ liked: isLiked }"
                @click="toggleLike"
              >
                <svg viewBox="0 0 24 24" :fill="isLiked ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                {{ likeCount }} 点赞
              </button>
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
          <div class="article-footer-actions">
            <button
              class="action-btn like-btn-large"
              :class="{ liked: isLiked }"
              @click="toggleLike"
            >
              <svg viewBox="0 0 24 24" :fill="isLiked ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {{ isLiked ? '已点赞' : '点赞' }} ({{ likeCount }})
            </button>
            <ShareButton
              :article-id="article.id"
              :article-title="article.title"
              :show-text="true"
            />
          </div>
        </footer>
      </article>

      <section class="comments-section">
        <CommentForm :article-id="article.id" />
        <CommentList :article-id="article.id" />
      </section>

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
      </template>

      <!-- 文章不存在 -->
      <div v-if="!isLoading && !article" class="error-container">
        <p class="error-message">文章不存在或已被删除</p>
        <button class="back-home-btn" @click="() => router.push('/')">返回首页</button>
      </div>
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

.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 64px 0;
  gap: 20px;
  text-align: center;
}

.error-message {
  font-size: 16px;
  color: var(--text-secondary);
}

.back-home-btn {
  padding: 10px 24px;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.back-home-btn:hover {
  background: var(--primary-hover);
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
  margin: 0;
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
  cursor: pointer;
  transition: color 0.3s ease;
  background: none;
  border: none;
  padding: 0;
  font-family: inherit;
}

.stat:hover {
  color: var(--primary-color);
}

.stat.liked {
  color: #ef4444;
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

.article-footer-actions {
  display: flex;
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid var(--border-color);
  background: var(--bg-primary);
  color: var(--text-secondary);
}

.action-btn:hover {
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.action-btn.liked {
  background: #fef2f2;
  border-color: #fecaca;
  color: #ef4444;
}

.action-btn svg {
  width: 18px;
  height: 18px;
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

.comments-section {
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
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
    align-items: flex-start;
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
}
</style>
