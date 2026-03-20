import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Comment } from '../types';

const COMMENTS_STORAGE_KEY = 'blog_comments';

export const useCommentStore = defineStore('comment', () => {
  const comments = ref<Comment[]>([]);

  const loadFromStorage = () => {
    try {
      const stored = localStorage.getItem(COMMENTS_STORAGE_KEY);
      if (stored) {
        comments.value = JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load comments from localStorage:', e);
    }
  };

  const saveToStorage = () => {
    try {
      localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments.value));
    } catch (e) {
      console.error('Failed to save comments to localStorage:', e);
    }
  };

  const getCommentsByArticleId = computed(() => {
    return (articleId: string) => {
      return comments.value
        .filter(c => c.articleId === articleId)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    };
  });

  const getCommentCountByArticleId = computed(() => {
    return (articleId: string) => {
      return comments.value.filter(c => c.articleId === articleId).length;
    };
  });

  const addComment = (articleId: string, nickname: string, content: string, email?: string) => {
    const newComment: Comment = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      articleId,
      nickname: nickname.trim(),
      email: email?.trim() || undefined,
      content: content.trim(),
      createdAt: new Date().toISOString()
    };
    comments.value.push(newComment);
    saveToStorage();
    return newComment;
  };

  const deleteComment = (commentId: string) => {
    const index = comments.value.findIndex(c => c.id === commentId);
    if (index !== -1) {
      comments.value.splice(index, 1);
      saveToStorage();
    }
  };

  loadFromStorage();

  return {
    comments,
    getCommentsByArticleId,
    getCommentCountByArticleId,
    addComment,
    deleteComment
  };
});
