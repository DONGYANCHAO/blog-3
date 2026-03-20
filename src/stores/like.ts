import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { ArticleLikes } from '../types';

const STORAGE_KEY = 'blog_likes';
const USER_ID_KEY = 'blog_user_id';

export const useLikeStore = defineStore('like', () => {
  const likes = ref<ArticleLikes[]>([]);

  const getUserId = (): string => {
    let userId = localStorage.getItem(USER_ID_KEY);
    if (!userId) {
      userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem(USER_ID_KEY, userId);
    }
    return userId;
  };

  const loadLikes = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      likes.value = JSON.parse(stored);
    }
  };

  const saveLikes = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(likes.value));
  };

  const getLikeInfo = computed(() => {
    return (articleId: string) => {
      const likeInfo = likes.value.find(l => l.articleId === articleId);
      const userId = getUserId();
      return {
        count: likeInfo?.count || 0,
        isLiked: likeInfo?.likedBy.includes(userId) || false
      };
    };
  });

  const toggleLike = (articleId: string): { count: number; isLiked: boolean } => {
    const userId = getUserId();
    const index = likes.value.findIndex(l => l.articleId === articleId);

    if (index === -1) {
      likes.value.push({
        articleId,
        count: 1,
        likedBy: [userId]
      });
    } else {
      const likeInfo = likes.value[index];
      const userIndex = likeInfo.likedBy.indexOf(userId);

      if (userIndex === -1) {
        likeInfo.count++;
        likeInfo.likedBy.push(userId);
      } else {
        likeInfo.count--;
        likeInfo.likedBy.splice(userIndex, 1);
      }
    }

    saveLikes();
    return getLikeInfo.value(articleId);
  };

  const getAllLikeCounts = computed(() => {
    const counts: Record<string, number> = {};
    likes.value.forEach(like => {
      counts[like.articleId] = like.count;
    });
    return counts;
  });

  loadLikes();

  return {
    likes,
    getLikeInfo,
    toggleLike,
    getAllLikeCounts
  };
});
