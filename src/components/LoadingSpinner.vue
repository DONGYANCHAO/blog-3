<script setup lang="ts">
defineProps<{
  size?: 'small' | 'medium' | 'large';
}>();
</script>

<template>
  <div class="loading-spinner" :class="size || 'medium'">
    <div class="spinner">
      <div class="bounce1"></div>
      <div class="bounce2"></div>
      <div class="bounce3"></div>
    </div>
  </div>
</template>

<style scoped>
.loading-spinner {
  display: flex;
  align-items: center;
  justify-content: center;
}

.spinner {
  display: flex;
  gap: 4px;
}

.spinner > div {
  background: var(--primary-color);
  border-radius: 50%;
  animation: bouncedelay 1.4s infinite ease-in-out both;
}

.small .spinner > div {
  width: 8px;
  height: 8px;
}

.medium .spinner > div {
  width: 12px;
  height: 12px;
}

.large .spinner > div {
  width: 16px;
  height: 16px;
}

.spinner .bounce1 {
  animation-delay: -0.32s;
}

.spinner .bounce2 {
  animation-delay: -0.16s;
}

@keyframes bouncedelay {
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}
</style>
