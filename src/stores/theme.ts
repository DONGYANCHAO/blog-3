import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';
import type { Theme } from '../types';

const STORAGE_KEY = 'blog-theme';

export const useThemeStore = defineStore('theme', () => {
  // State
  const theme = ref<Theme>('light');

  // Getters
  const isDark = computed(() => theme.value === 'dark');
  const currentTheme = computed(() => theme.value);

  // Actions
  const initTheme = () => {
    const savedTheme = localStorage.getItem(STORAGE_KEY) as Theme | null;
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      theme.value = savedTheme;
    } else {
      // 检测系统偏好
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      theme.value = prefersDark ? 'dark' : 'light';
    }
    applyTheme();
  };

  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light';
    applyTheme();
  };

  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme;
    applyTheme();
  };

  const applyTheme = () => {
    const html = document.documentElement;
    if (theme.value === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEY, theme.value);
  };

  // 监听主题变化
  watch(theme, applyTheme);

  return {
    theme,
    isDark,
    currentTheme,
    initTheme,
    toggleTheme,
    setTheme
  };
});
