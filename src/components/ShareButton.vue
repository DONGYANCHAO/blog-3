<script setup lang="ts">
import { ref, computed, nextTick, watch, onMounted, onUnmounted } from 'vue';

const props = defineProps<{
  title: string;
  url?: string;
  description?: string;
  variant?: 'icon-only' | 'with-text';
}>();

const showPanel = ref(false);
const copied = ref(false);
const buttonRef = ref<HTMLElement | null>(null);
const panelPosition = ref({ top: 0, left: 0 });

const shareUrl = computed(() => props.url || (typeof window !== 'undefined' ? window.location.href : ''));
const shareTitle = computed(() => encodeURIComponent(props.title));
// shareDesc is available for future use in additional share options
void props.description;

const updatePanelPosition = async () => {
  await nextTick();
  if (buttonRef.value && showPanel.value) {
    const rect = buttonRef.value.getBoundingClientRect();
    const panelWidth = 200;
    let left = rect.right - panelWidth;
    if (left < 10) left = 10;
    panelPosition.value = {
      top: rect.bottom + 8 + window.scrollY,
      left: left + window.scrollX
    };
  }
};

watch(showPanel, (newVal) => {
  if (newVal) {
    updatePanelPosition();
  }
});

// 处理点击外部关闭
const handleClickOutside = (event: Event) => {
  if (!showPanel.value) return;
  
  const target = event.target as HTMLElement;
  // 检查点击是否在按钮或面板内部
  const isInsideButton = buttonRef.value && (buttonRef.value === target || buttonRef.value.contains(target));
  
  // 使用更精确的选择器，包含唯一的类名来定位当前组件的面板
  const panelEl = document.querySelector(`[data-share-panel="${props.title}"]`);
  const isInsidePanel = panelEl && (panelEl === target || panelEl.contains(target));
  
  if (!isInsideButton && !isInsidePanel) {
    showPanel.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});

const shareOptions = [
  {
    name: '复制链接',
    icon: 'link',
    action: async () => {
      try {
        await navigator.clipboard.writeText(shareUrl.value);
        copied.value = true;
        setTimeout(() => copied.value = false, 2000);
      } catch (err) {
        const input = document.createElement('input');
        input.value = shareUrl.value;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        copied.value = true;
        setTimeout(() => copied.value = false, 2000);
      }
    }
  },
  {
    name: '微信',
    icon: 'wechat',
    action: () => {
      alert('请使用微信扫一扫功能分享本文');
    }
  },
  {
    name: '微博',
    icon: 'weibo',
    action: () => {
      const weiboUrl = `https://service.weibo.com/share/share.php?title=${shareTitle.value}&url=${encodeURIComponent(shareUrl.value)}`;
      window.open(weiboUrl, '_blank', 'width=600,height=400');
    }
  }
];

const togglePanel = (event: Event) => {
  event.stopPropagation();
  showPanel.value = !showPanel.value;
};

const handleShare = (action: () => void) => {
  action();
  if (!copied.value) {
    showPanel.value = false;
  }
};

</script>

<template>
  <div ref="buttonRef" class="share-button-wrapper">
    <button
      class="share-btn"
      :class="{ 'icon-only': variant === 'icon-only' }"
      @click="togglePanel"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="18" cy="5" r="3"/>
        <circle cx="6" cy="12" r="3"/>
        <circle cx="18" cy="19" r="3"/>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
      </svg>
      <span v-if="variant !== 'icon-only'">分享</span>
    </button>
    
    <Teleport to="body">
      <Transition name="fade-scale">
        <div v-if="showPanel" :data-share-panel="props.title" class="share-panel" :style="{ top: panelPosition.top + 'px', left: panelPosition.left + 'px' }">
          <div class="share-panel-header">
            <span>分享到</span>
            <button class="close-btn" @click="showPanel = false">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <div class="share-options">
            <button
              v-for="option in shareOptions"
              :key="option.name"
              class="share-option"
              @click="handleShare(option.action)"
            >
              <div class="share-icon" :class="option.icon">
                <svg v-if="option.icon === 'link'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                </svg>
                <svg v-else-if="option.icon === 'wechat'" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.032zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
                </svg>
                <svg v-else-if="option.icon === 'weibo'" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443zM9.05 17.219c-.384.616-1.208.884-1.829.602-.612-.279-.793-.991-.406-1.593.379-.595 1.176-.861 1.793-.601.622.263.82.972.442 1.592zm1.27-1.627c-.141.237-.449.353-.689.253-.236-.09-.313-.361-.177-.586.138-.227.436-.346.672-.24.239.09.315.36.194.573zm.176-2.719c-1.893-.493-4.033.45-4.857 2.118-.836 1.704-.026 3.591 1.886 4.21 1.983.64 4.318-.341 5.132-2.179.8-1.793-.201-3.642-2.161-4.149zm7.563-1.224c-.346-.105-.579-.18-.401-.649.386-1.02.425-1.899.003-2.525-.789-1.168-2.947-1.108-5.388-.031 0 0-.772.338-.575-.274.381-1.206.324-2.213-.27-2.8-1.346-1.327-4.928.047-8.001 3.07C1.353 10.476 0 12.555 0 14.359c0 3.457 4.439 5.56 8.783 5.56 5.691 0 9.479-3.307 9.479-5.939 0-1.587-1.339-2.486-2.203-2.731zm1.381-3.473c-.607-.661-1.506-.982-2.42-.907-.322.027-.536.309-.509.618.027.309.313.518.635.491.586-.048 1.171.146 1.576.586.405.44.558 1.041.419 1.614-.074.302.115.604.426.678.31.074.627-.11.701-.412.222-.912.003-1.862-.828-2.668zm2.169-2.341c-1.222-1.326-3.026-1.963-4.863-1.819-.323.025-.561.299-.535.607.026.309.305.541.628.516 1.459-.113 2.92.393 3.913 1.47.993 1.077 1.352 2.506 1.028 3.882-.077.302.113.607.426.682.313.074.63-.11.707-.412.417-1.779-.04-3.634-1.304-4.926z"/>
                </svg>
              </div>
              <span class="share-name">{{ option.name }}</span>
              <span v-if="option.name === '复制链接' && copied" class="copied-tip">已复制!</span>
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.share-button-wrapper {
  position: relative;
  display: inline-block;
  z-index: 1000;
}

.share-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--text-secondary);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.share-btn:hover {
  background: var(--primary-light);
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.share-btn.icon-only {
  padding: 8px;
  border-radius: 50%;
}

.share-btn svg {
  width: 18px;
  height: 18px;
}

.share-panel {
  position: fixed;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  box-shadow: var(--shadow-lg);
  min-width: 200px;
  z-index: 9999;
  overflow: hidden;
}

.share-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-color);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
}

.close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  background: transparent;
  border: none;
  color: var(--text-tertiary);
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.close-btn svg {
  width: 16px;
  height: 16px;
}

.share-options {
  padding: 8px;
}

.share-option {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 12px;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: var(--text-secondary);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
}

.share-option:hover {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.share-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.share-icon svg {
  width: 20px;
  height: 20px;
}

.share-icon.link {
  background: #f3f4f6;
  color: #6b7280;
}

.share-icon.wechat {
  background: #07c160;
  color: white;
}

.share-icon.weibo {
  background: #e6162d;
  color: white;
}

.share-name {
  flex: 1;
  text-align: left;
}

.copied-tip {
  font-size: 12px;
  color: var(--primary-color);
  font-weight: 500;
}

/* Transitions */
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.2s ease;
}

.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
}

/* Card overlay variant */
:deep(.card-overlay) {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 10;
}

:deep(.card-overlay) .share-btn {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(4px);
  border: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

:deep(.card-overlay) .share-btn:hover {
  background: white;
}
</style>
