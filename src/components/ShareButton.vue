<script setup lang="ts">
import { ref, computed, nextTick, onUnmounted } from 'vue';

const props = withDefaults(defineProps<{
  articleId: string;
  title: string;
  showText?: boolean;
  position?: 'card' | 'detail-top' | 'detail-bottom';
}>(), {
  showText: true,
  position: 'detail-bottom'
});

const showPanel = ref(false);
const copied = ref(false);
const panelStyle = ref({});

const shareUrl = computed(() => {
  return `${window.location.origin}/article/${props.articleId}`;
});

const shareOptions = [
  {
    name: '复制链接',
    icon: 'link',
    action: async () => {
      try {
        await navigator.clipboard.writeText(shareUrl.value);
        copied.value = true;
        setTimeout(() => {
          copied.value = false;
        }, 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    }
  },
  {
    name: '微信',
    icon: 'wechat',
    action: () => {
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(shareUrl.value)}`;
      window.open(qrUrl, '_blank', 'width=400,height=400');
    }
  },
  {
    name: '微博',
    icon: 'weibo',
    action: () => {
      const weiboUrl = `https://service.weibo.com/share/share.php?url=${encodeURIComponent(shareUrl.value)}&title=${encodeURIComponent(props.title)}`;
      window.open(weiboUrl, '_blank', 'width=600,height=400');
    }
  }
];

const updatePanelPosition = () => {
  const trigger = document.querySelector('.share-trigger-' + props.position + '-' + props.articleId);
  if (trigger) {
    const rect = trigger.getBoundingClientRect();
    panelStyle.value = {
      position: 'fixed',
      top: `${rect.bottom + 8}px`,
      right: `${window.innerWidth - rect.right}px`,
      zIndex: 9999
    };
  }
};

const togglePanel = async () => {
  showPanel.value = !showPanel.value;
  if (showPanel.value) {
    await nextTick();
    updatePanelPosition();
  }
};

const handleShare = (option: typeof shareOptions[0]) => {
  option.action();
  if (option.name !== '复制链接') {
    showPanel.value = false;
  }
};

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement;
  if (!target.closest('.share-button-container') && !target.closest('.share-panel-teleport')) {
    showPanel.value = false;
  }
};

if (typeof window !== 'undefined') {
  document.addEventListener('click', handleClickOutside);
  window.addEventListener('resize', () => {
    if (showPanel.value) {
      updatePanelPosition();
    }
  });
}

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    document.removeEventListener('click', handleClickOutside);
  }
});
</script>

<template>
  <div class="share-button-container" :class="[position]">
    <button 
      class="share-trigger"
      :class="['share-trigger-' + position + '-' + articleId, { active: showPanel }]"
      @click.stop="togglePanel"
      :title="showText ? '' : '分享'"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="18" cy="5" r="3"/>
        <circle cx="6" cy="12" r="3"/>
        <circle cx="18" cy="19" r="3"/>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
      </svg>
      <span v-if="showText">分享</span>
    </button>

    <Teleport to="body">
      <transition name="panel">
        <div v-if="showPanel" class="share-panel share-panel-teleport" :style="panelStyle" @click.stop>
          <div class="panel-header">
            <span>分享到</span>
          </div>
          <div class="share-options">
            <button
              v-for="option in shareOptions"
              :key="option.name"
              class="share-option"
              :class="{ success: option.name === '复制链接' && copied }"
              @click="handleShare(option)"
            >
              <span class="option-icon" :class="option.icon">
                <svg v-if="option.icon === 'link'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                </svg>
                <svg v-else-if="option.icon === 'wechat'" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.269-.03-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
                </svg>
                <svg v-else-if="option.icon === 'weibo'" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443zM9.05 17.219c-.384.616-1.208.884-1.829.602-.612-.279-.793-.991-.406-1.593.379-.595 1.176-.861 1.793-.601.622.263.82.972.442 1.592zm1.27-1.627c-.141.237-.449.353-.689.253-.236-.09-.313-.361-.177-.586.138-.227.436-.346.672-.24.239.09.315.36.194.573zm.176-2.719c-1.893-.493-4.033.45-4.857 2.118-.836 1.704-.026 3.591 1.886 4.21 1.983.64 4.318-.341 5.132-2.179.8-1.793-.201-3.642-2.161-4.149zm7.563-1.224c-.346-.105-.579-.18-.405-.649.381-1.017.422-1.896-.002-2.523-.791-1.173-2.952-1.108-5.387-.03 0 0-.772.334-.575-.271.383-1.217.324-2.236-.27-2.82-1.35-1.327-4.927.047-7.996 3.066C1.759 10.871.367 13.167.367 15.14c0 3.787 4.857 6.091 9.608 6.091 6.224 0 10.367-3.619 10.367-6.496 0-1.744-1.47-2.732-2.283-2.976zm1.601-4.603c-.378-.447-.938-.671-1.5-.608-.562.063-1.062.357-1.375.802-.313.445-.375.99-.169 1.484.206.494.637.859 1.156.979.519.12 1.069-.011 1.475-.351.406-.34.619-.834.575-1.344-.044-.51-.306-.972-.663-1.362h.001zm2.688-.719c-.844-1.001-2.094-1.5-3.375-1.375-1.281.125-2.406.875-3 1.969-.594 1.094-.625 2.375-.094 3.469.531 1.094 1.531 1.875 2.719 2.094 1.188.219 2.406-.156 3.281-.969.875-.813 1.313-1.969 1.188-3.156-.125-1.188-.688-2.25-1.531-3.031h-.188z"/>
                </svg>
              </span>
              <span class="option-name">{{ option.name === '复制链接' && copied ? '已复制!' : option.name }}</span>
            </button>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<style scoped>
.share-button-container {
  position: relative;
  display: inline-flex;
}

.share-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--text-secondary);
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
}

.share-trigger:hover {
  background: var(--bg-tertiary, var(--bg-primary));
  color: var(--primary-color);
  border-color: var(--primary-light);
}

.share-trigger.active {
  background: var(--primary-light);
  color: var(--primary-color);
  border-color: var(--primary-color);
}

.share-trigger svg {
  width: 18px;
  height: 18px;
}

.share-button-container.card {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 10;
  opacity: 0;
  transition: opacity 0.2s;
}

.share-button-container.card .share-trigger {
  padding: 8px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.share-button-container.card .share-trigger span {
  display: none;
}

.share-panel {
  min-width: 180px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  overflow: hidden;
}

.panel-header {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-color);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.share-options {
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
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
  color: var(--text-primary);
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
}

.share-option:hover {
  background: var(--bg-secondary);
}

.share-option.success {
  color: #10b981;
}

.option-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--bg-secondary);
}

.option-icon svg {
  width: 18px;
  height: 18px;
}

.option-icon.link {
  color: var(--primary-color);
}

.option-icon.wechat {
  color: #07c160;
}

.option-icon.weibo {
  color: #e6162d;
}

.option-name {
  flex: 1;
  text-align: left;
}

.panel-enter-active,
.panel-leave-active {
  transition: all 0.2s ease;
}

.panel-enter-from,
.panel-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
