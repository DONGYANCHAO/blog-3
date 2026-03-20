import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Comment } from '../types';

const STORAGE_KEY = 'blog_comments';

const loadCommentsFromStorage = (): Comment[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveCommentsToStorage = (comments: Comment[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
  } catch {
    console.error('Failed to save comments to localStorage');
  }
};

export const useCommentStore = defineStore('comment', () => {
  const comments = ref<Comment[]>(loadCommentsFromStorage());

  const getCommentsByArticleId = computed(() => {
    return (articleId: string) => {
      return comments.value
        .filter(comment => comment.articleId === articleId)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    };
  });

  const getCommentCountByArticleId = computed(() => {
    return (articleId: string) => {
      return comments.value.filter(comment => comment.articleId === articleId).length;
    };
  });

  const addComment = (articleId: string, nickname: string, content: string, email?: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      articleId,
      nickname,
      email,
      content,
      createdAt: new Date().toISOString()
    };
    comments.value.push(newComment);
    saveCommentsToStorage(comments.value);
  };

  const deleteComment = (commentId: string) => {
    comments.value = comments.value.filter(comment => comment.id !== commentId);
    saveCommentsToStorage(comments.value);
  };

  return {
    comments,
    getCommentsByArticleId,
    getCommentCountByArticleId,
    addComment,
    deleteComment
  };
});