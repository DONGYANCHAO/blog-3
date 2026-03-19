import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Article, Category, Tag, FilterState } from '../types';
import { articles as mockArticles, categories as mockCategories, tags as mockTags } from '../data/articles';

export const useArticleStore = defineStore('article', () => {
  // State
  const articles = ref<Article[]>(mockArticles);
  const categories = ref<Category[]>(mockCategories);
  const tags = ref<Tag[]>(mockTags);
  const currentArticle = ref<Article | null>(null);
  const filter = ref<FilterState>({
    searchQuery: '',
    selectedCategory: null,
    selectedTag: null
  });
  const isLoading = ref(false);

  // Getters
  const filteredArticles = computed(() => {
    let result = articles.value;

    // 搜索筛选
    if (filter.value.searchQuery) {
      const query = filter.value.searchQuery.toLowerCase();
      result = result.filter(article =>
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // 分类筛选
    if (filter.value.selectedCategory) {
      result = result.filter(article =>
        article.category === filter.value.selectedCategory
      );
    }

    // 标签筛选
    if (filter.value.selectedTag) {
      result = result.filter(article =>
        article.tags.includes(filter.value.selectedTag!)
      );
    }

    return result;
  });

  const articlesCount = computed(() => filteredArticles.value.length);

  // Actions
  const setSearchQuery = (query: string) => {
    filter.value.searchQuery = query;
  };

  const setCategory = (category: string | null) => {
    filter.value.selectedCategory = category;
  };

  const setTag = (tag: string | null) => {
    filter.value.selectedTag = tag;
  };

  const clearFilters = () => {
    filter.value = {
      searchQuery: '',
      selectedCategory: null,
      selectedTag: null
    };
  };

  const fetchArticleById = async (id: string): Promise<Article | null> => {
    isLoading.value = true;
    // 模拟异步加载
    await new Promise(resolve => setTimeout(resolve, 300));
    const article = articles.value.find(a => a.id === id) || null;
    currentArticle.value = article;
    isLoading.value = false;
    return article;
  };

  const incrementViews = (id: string) => {
    const article = articles.value.find(a => a.id === id);
    if (article) {
      article.views++;
    }
  };

  return {
    articles,
    categories,
    tags,
    currentArticle,
    filter,
    isLoading,
    filteredArticles,
    articlesCount,
    setSearchQuery,
    setCategory,
    setTag,
    clearFilters,
    fetchArticleById,
    incrementViews
  };
});
