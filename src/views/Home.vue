<script setup lang="ts">
import { computed } from 'vue';
import { useArticleStore } from '../stores';
import ArticleCard from '../components/ArticleCard.vue';
import Sidebar from '../components/layout/Sidebar.vue';
import LoadingSpinner from '../components/LoadingSpinner.vue';

const articleStore = useArticleStore();

const hasActiveFilters = computed(() => {
  return articleStore.filter.searchQuery ||
         articleStore.filter.selectedCategory ||
         articleStore.filter.selectedTag;
});

const filterText = computed(() => {
  const filters: string[] = [];
  if (articleStore.filter.searchQuery) {
    filters.push(`搜索: "${articleStore.filter.searchQuery}"`);
  }
  if (articleStore.filter.selectedCategory) {
    filters.push(`分类: ${articleStore.filter.selectedCategory}`);
  }
  if (articleStore.filter.selectedTag) {
    filters.push(`标签: ${articleStore.filter.selectedTag}`);
  }
  return filters.join(' | ');
});
</script>

<template>
  <div class="home">
    <div class="home-container">
      <main class="main-content">
        <div class="content-header">
          <h1 class="page-title">
            <template v-if="hasActiveFilters">
              筛选结果
              <span class="result-count">({{ articleStore.articlesCount }} 篇)</span>
            </template>
            <template v-else>
              最新文章
              <span class="result-count">({{ articleStore.articlesCount }} 篇)</span>
            </template>
          </h1>
          <p v-if="hasActiveFilters" class="filter-info">
            {{ filterText }}
            <button class="clear-btn" @click="articleStore.clearFilters">
              清除筛选
            </button>
          </p>
        </div>

        <div v-if="articleStore.isLoading" class="loading-container">
          <LoadingSpinner size="large" />
          <p>加载中...</p>
        </div>

        <div v-else-if="articleStore.filteredArticles.length === 0" class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
            <line x1="8" y1="11" x2="14" y2="11"/>
          </svg>
          <h3>没有找到相关文章</h3>
          <p>试试其他关键词或清除筛选条件</p>
          <button class="clear-btn" @click="articleStore.clearFilters">
            清除筛选
          </button>
        </div>

        <div v-else class="articles-grid">
          <ArticleCard
            v-for="article in articleStore.filteredArticles"
            :key="article.id"
            :article="article"
          />
        </div>
      </main>

      <Sidebar />
    </div>
  </div>
</template>

<style scoped>
.home {
  padding: 24px;
}

.home-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  gap: 32px;
}

.main-content {
  flex: 1;
  min-width: 0;
}

.content-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.result-count {
  font-size: 16px;
  font-weight: 400;
  color: var(--text-tertiary);
}

.filter-info {
  font-size: 14px;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.clear-btn {
  padding: 4px 12px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 4px;
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.clear-btn:hover {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: white;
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

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 64px 0;
  text-align: center;
}

.empty-state svg {
  width: 64px;
  height: 64px;
  color: var(--text-tertiary);
  margin-bottom: 16px;
}

.empty-state h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.empty-state p {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 16px;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

@media (max-width: 1024px) {
  .home-container {
    flex-direction: column;
  }

  .articles-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }
}

@media (max-width: 640px) {
  .home {
    padding: 16px;
  }

  .home-container {
    gap: 24px;
  }

  .page-title {
    font-size: 20px;
  }

  .articles-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
