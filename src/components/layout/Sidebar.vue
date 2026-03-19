<script setup lang="ts">
import { useArticleStore } from '../../stores';

const articleStore = useArticleStore();

const handleCategoryClick = (category: string) => {
  if (articleStore.filter.selectedCategory === category) {
    articleStore.setCategory(null);
  } else {
    articleStore.setCategory(category);
    articleStore.setTag(null);
  }
};

const handleTagClick = (tag: string) => {
  if (articleStore.filter.selectedTag === tag) {
    articleStore.setTag(null);
  } else {
    articleStore.setTag(tag);
    articleStore.setCategory(null);
  }
};
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-section">
      <h3 class="section-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
        </svg>
        文章分类
      </h3>
      <ul class="category-list">
        <li
          v-for="category in articleStore.categories"
          :key="category.name"
          class="category-item"
          :class="{ active: articleStore.filter.selectedCategory === category.name }"
          @click="handleCategoryClick(category.name)"
        >
          <span class="category-name">{{ category.name }}</span>
          <span class="category-count">{{ category.count }}</span>
        </li>
      </ul>
    </div>

    <div class="sidebar-section">
      <h3 class="section-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
          <line x1="7" y1="7" x2="7.01" y2="7"/>
        </svg>
        热门标签
      </h3>
      <div class="tag-cloud">
        <span
          v-for="tag in articleStore.tags.slice(0, 15)"
          :key="tag.name"
          class="tag-item"
          :class="{ active: articleStore.filter.selectedTag === tag.name }"
          @click="handleTagClick(tag.name)"
        >
          {{ tag.name }}
        </span>
      </div>
    </div>

    <div class="sidebar-section">
      <h3 class="section-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
        博客信息
      </h3>
      <div class="blog-info">
        <div class="info-item">
          <span class="info-label">文章总数</span>
          <span class="info-value">{{ articleStore.articles.length }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">分类数量</span>
          <span class="info-value">{{ articleStore.categories.length }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">标签数量</span>
          <span class="info-value">{{ articleStore.tags.length }}</span>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 280px;
  flex-shrink: 0;
}

.sidebar-section {
  background: var(--bg-primary);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
}

.sidebar-section:hover {
  box-shadow: var(--shadow-md);
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
}

.section-title svg {
  width: 18px;
  height: 18px;
  color: var(--primary-color);
}

.category-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.category-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 4px;
}

.category-item:hover {
  background: var(--bg-secondary);
}

.category-item.active {
  background: var(--primary-light);
  color: var(--primary-color);
}

.category-name {
  font-size: 14px;
  font-weight: 500;
}

.category-count {
  font-size: 12px;
  padding: 2px 8px;
  background: var(--bg-tertiary);
  border-radius: 10px;
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.category-item.active .category-count {
  background: var(--primary-color);
  color: white;
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-item {
  padding: 6px 12px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.tag-item:hover {
  background: var(--bg-tertiary);
  border-color: var(--primary-color);
  color: var(--primary-color);
  transform: translateY(-2px);
}

.tag-item.active {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: white;
}

.blog-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px dashed var(--border-color);
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.info-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--primary-color);
}

@media (max-width: 1024px) {
  .sidebar {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 16px;
  }

  .sidebar-section {
    margin-bottom: 0;
  }
}

@media (max-width: 640px) {
  .sidebar {
    grid-template-columns: 1fr;
  }
}
</style>
