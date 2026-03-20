import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

const LIKES_STORAGE_KEY = 'blog_likes';
const LIKE_COUNTS_STORAGE_KEY = 'blog_like_counts';

export const useLikeStore = defineStore('like', () => {
  const likedArticles = ref<Set<string>>(new Set());
  const likeCounts = ref<Record<string, number>>({});

  const loadFromStorage = () => {
    try {
      const storedLikes = localStorage.getItem(LIKES_STORAGE_KEY);
      if (storedLikes) {
        const parsed = JSON.parse(storedLikes);
        likedArticles.value = new Set(parsed);
      }

      const storedCounts = localStorage.getItem(LIKE_COUNTS_STORAGE_KEY);
      if (storedCounts) {
        likeCounts.value = JSON.parse(storedCounts);
      }
    } catch (e) {
      console.error('Failed to load likes from localStorage:', e);
    }
  };

  const saveToStorage = () => {
    try {
      localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify([...likedArticles.value]));
      localStorage.setItem(LIKE_COUNTS_STORAGE_KEY, JSON.stringify(likeCounts.value));
    } catch (e) {
      console.error('Failed to save likes to localStorage:', e);
    }
  };

  const isLiked = computed(() => {
    return (articleId: string) => likedArticles.value.has(articleId);
  });

  const getLikeCount = computed(() => {
    return (articleId: string) => likeCounts.value[articleId] || 0;
  });

  const toggleLike = (articleId: string) => {
    if (likedArticles.value.has(articleId)) {
      likedArticles.value.delete(articleId);
      likeCounts.value[articleId] = Math.max(0, (likeCounts.value[articleId] || 1) - 1);
    } else {
      likedArticles.value.add(articleId);
      likeCounts.value[articleId] = (likeCounts.value[articleId] || 0) + 1;
    }
    saveToStorage();
  };

  const initializeLikeCount = (articleId: string, initialCount: number = 0) => {
    if (likeCounts.value[articleId] === undefined) {
      likeCounts.value[articleId] = initialCount;
      saveToStorage();
    }
  };

  loadFromStorage();

  return {
    likedArticles,
    likeCounts,
    isLiked,
    getLikeCount,
    toggleLike,
    initializeLikeCount
  };
});
