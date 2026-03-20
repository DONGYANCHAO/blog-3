import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Comment } from '../types';

const STORAGE_KEY = 'blog_comments';

export const useCommentStore = defineStore('comment', () => {
  const comments = ref<Comment[]>([]);

  const loadComments = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      comments.value = JSON.parse(stored);
    }
  };

  const saveComments = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments.value));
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

  const generateAvatar = (nickname: string): string => {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'];
    const color = colors[nickname.charCodeAt(0) % colors.length];
    return color;
  };

  const addComment = (articleId: string, nickname: string, content: string, email?: string): Comment => {
    const newComment: Comment = {
      id: Date.now().toString(),
      articleId,
      nickname: nickname.trim(),
      email: email?.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
      avatar: generateAvatar(nickname.trim())
    };

    comments.value.push(newComment);
    saveComments();
    return newComment;
  };

  const deleteComment = (commentId: string) => {
    const index = comments.value.findIndex(c => c.id === commentId);
    if (index > -1) {
      comments.value.splice(index, 1);
      saveComments();
    }
  };

  loadComments();

  return {
    comments,
    getCommentsByArticleId,
    getCommentCountByArticleId,
    addComment,
    deleteComment
  };
});
