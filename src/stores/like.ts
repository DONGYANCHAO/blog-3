import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

const LIKES_STORAGE_KEY = 'blog_likes';
const LIKE_COUNT_STORAGE_KEY = 'blog_like_counts';

interface LikeCount {
  articleId: string;
  count: number;
}

const loadLikesFromStorage = (): Set<string> => {
  try {
    const stored = localStorage.getItem(LIKES_STORAGE_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
};

const saveLikesToStorage = (likes: Set<string>) => {
  try {
    localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify([...likes]));
  } catch {
    console.error('Failed to save likes to localStorage');
  }
};

const loadLikeCountsFromStorage = (): LikeCount[] => {
  try {
    const stored = localStorage.getItem(LIKE_COUNT_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveLikeCountsToStorage = (counts: LikeCount[]) => {
  try {
    localStorage.setItem(LIKE_COUNT_STORAGE_KEY, JSON.stringify(counts));
  } catch {
    console.error('Failed to save like counts to localStorage');
  }
};

export const useLikeStore = defineStore('like', () => {
  const likedArticles = ref<Set<string>>(loadLikesFromStorage());
  const likeCounts = ref<LikeCount[]>(loadLikeCountsFromStorage());

  const isLiked = computed(() => {
    return (articleId: string) => likedArticles.value.has(articleId);
  });

  const getLikeCount = computed(() => {
    return (articleId: string) => {
      const countObj = likeCounts.value.find(c => c.articleId === articleId);
      return countObj ? countObj.count : 0;
    };
  });

  const toggleLike = (articleId: string) => {
    if (likedArticles.value.has(articleId)) {
      likedArticles.value.delete(articleId);
      decrementLikeCount(articleId);
    } else {
      likedArticles.value.add(articleId);
      incrementLikeCount(articleId);
    }
    saveLikesToStorage(likedArticles.value);
  };

  const incrementLikeCount = (articleId: string) => {
    const countObj = likeCounts.value.find(c => c.articleId === articleId);
    if (countObj) {
      countObj.count++;
    } else {
      likeCounts.value.push({ articleId, count: 1 });
    }
    saveLikeCountsToStorage(likeCounts.value);
  };

  const decrementLikeCount = (articleId: string) => {
    const countObj = likeCounts.value.find(c => c.articleId === articleId);
    if (countObj && countObj.count > 0) {
      countObj.count--;
    }
    saveLikeCountsToStorage(likeCounts.value);
  };

  return {
    likedArticles,
    likeCounts,
    isLiked,
    getLikeCount,
    toggleLike
  };
});