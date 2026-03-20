<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps<{
  articleId?: string;
  articleTitle?: string;
  showText?: boolean;
}>();

const emit = defineEmits<{
  (e: 'share', platform: string): void;
}>();

const showPanel = ref(false);
const copySuccess = ref(false);
const panelDirection = ref<'down' | 'up'>('down');
const containerRef = ref<HTMLElement | null>(null);

const getShareUrl = () => {
  const baseUrl = window.location.origin;
  return props.articleId ? `${baseUrl}/article/${props.articleId}` : baseUrl;
};

const getShareTitle = () => {
  return props.articleTitle || document.title;
};

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(getShareUrl());
    copySuccess.value = true;
    setTimeout(() => {
      copySuccess.value = false;
      showPanel.value = false;
    }, 1500);
  } catch {
    alert('复制链接失败，请手动复制');
  }
};

const shareToWeibo = () => {
  const url = encodeURIComponent(getShareUrl());
  const title = encodeURIComponent(getShareTitle());
  window.open(
    `https://service.weibo.com/share/share.php?url=${url}&title=${title}`,
    '_blank',
    'width=600,height=400'
  );
  showPanel.value = false;
  emit('share', 'weibo');
};

const shareToWeChat = () => {
  alert('请使用微信扫一扫分享');
  showPanel.value = false;
  emit('share', 'wechat');
};

const checkPanelDirection = () => {
  if (containerRef.value) {
    const rect = containerRef.value.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const spaceBelow = viewportHeight - rect.bottom;
    // 如果下方空间不足200px，面板向上展开
    panelDirection.value = spaceBelow < 200 ? 'up' : 'down';
  }
};

const togglePanel = () => {
  if (!showPanel.value) {
    checkPanelDirection();
  }
  showPanel.value = !showPanel.value;
};

const closePanel = () => {
  showPanel.value = false;
};

const handleClickOutside = (event: MouseEvent) => {
  if (containerRef.value && !containerRef.value.contains(event.target as Node)) {
    closePanel();
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<template>
  <div class="share-button-container" ref="containerRef">
    <button
      class="share-btn"
      :class="{ 'with-text': showText }"
      @click="togglePanel"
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

    <div 
      v-if="showPanel" 
      class="share-panel"
      :class="panelDirection"
    >
      <div class="share-option" @click="copyLink">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
        </svg>
        <span>{{ copySuccess ? '已复制!' : '复制链接' }}</span>
      </div>
      <div class="share-option" @click="shareToWeChat">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.95-6.313 1.12-.835 2.513-1.268 3.87-1.452.405-.055.778-.093 1.109-.11-.66-3.888-4.69-6.708-9.64-6.708z"/>
          <path d="M23.998 15.67c0-3.373-3.2-6.111-7.142-6.111-3.943 0-7.144 2.738-7.144 6.11 0 3.374 3.201 6.113 7.144 6.113.695 0 1.363-.078 2-.221.193-.043.39.025.503.156l1.296 1.524a.252.252 0 0 0 .176.076.22.22 0 0 0 .165-.076.24.24 0 0 0 .062-.176l-.266-1.914a.49.49 0 0 1 .135-.366c1.448-1.17 2.371-2.857 2.371-4.694z"/>
        </svg>
        <span>微信分享</span>
      </div>
      <div class="share-option" @click="shareToWeibo">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443z"/>
          <path d="M15.073 17.213c-.259-.065-.452-.157-.607-.291-.074-.064-.143-.135-.205-.213-.074-.093-.143-.19-.193-.295-.043-.108-.081-.22-.096-.334-.014-.108-.014-.223 0-.338.029-.216.093-.43.186-.63.157-.334.388-.622.68-.854.291-.243.643-.43 1.029-.55.386-.123.802-.182 1.232-.182.304 0 .599.03.881.084.28.054.533.135.75.236.216.1.405.223.555.366.153.143.264.31.334.494.069.182.113.38.133.586.02.207.014.417-.014.627-.054.417-.178.807-.372 1.162-.193.353-.458.667-.794.926-.334.26-.729.456-1.176.594-.445.138-.923.203-1.426.203-.502 0-.99-.07-1.45-.203-.213-.064-.413-.14-.594-.233-.182-.093-.338-.203-.47-.328-.133-.123-.236-.264-.315-.414-.078-.153-.128-.315-.153-.483-.024-.166-.029-.338-.014-.507.019-.168.053-.337.105-.505.048-.168.113-.327.195-.474.078-.143.173-.273.285-.39.108-.116.236-.216.372-.3.138-.084.29-.153.458-.207.163-.053.338-.09.523-.113.178-.024.357-.024.543 0 .186.024.367.073.543.143.176.07.343.166.495.285.153.12.285.26.394.418.11.158.195.33.25.514.055.185.084.377.084.572 0 .391-.07.759-.213 1.095-.14.334-.33.627-.567.872-.236.243-.51.435-.812.573-.304.14-.633.22-.99.243-.357.024-.707-.01-1.038-.106-.166-.047-.323-.11-.47-.187-.145-.077-.275-.17-.388-.28-.11-.108-.2-.233-.266-.371-.064-.138-.105-.285-.123-.44-.015-.153-.01-.307.014-.458.025-.153.069-.302.133-.446.064-.144.148-.28.25-.41.103-.13.225-.25.367-.36.143-.11.303-.208.483-.293.18-.085.378-.154.593-.206.216-.051.446-.077.688-.077.243 0 .476.026.696.077.22.052.422.127.602.22.18.093.338.208.47.343.13.135.226.29.285.46.06.17.09.348.09.538 0 .378-.073.728-.22 1.043-.148.316-.35.588-.607.813-.257.226-.558.404-.895.53-.336.127-.7.19-1.088.19-.391 0-.764-.064-1.118-.19-.178-.064-.348-.148-.507-.252-.163-.103-.304-.226-.425-.37-.12-.143-.213-.304-.278-.476-.064-.173-.1-.358-.103-.556 0-.203.029-.401.084-.593.054-.192.138-.37.25-.533.113-.163.25-.312.416-.446.166-.134.358-.246.575-.334.218-.088.454-.148.71-.18.256-.031.517-.036.784-.015.267.022.527.072.774.148.248.076.478.18.688.31.21.13.392.286.543.463.151.178.27.38.357.601.087.221.132.457.132.705 0 .49-.093.938-.28 1.333-.187.394-.446.733-.772 1.012-.326.28-.709.494-1.138.64-.43.146-.891.22-1.377.22-.49 0-.962-.073-1.412-.218l-.145-.048c.31.327.677.606 1.093.831.416.226.877.392 1.377.496.5.103 1.024.154 1.563.154.542 0 1.068-.051 1.573-.153.505-.103.981-.26 1.422-.465.44-.206.84-.464 1.192-.767.353-.304.65-.66.889-1.063.24-.404.398-.857.476-1.352.08-.495.08-1.005 0-1.501-.078-.496-.236-.95-.474-1.354-.24-.405-.557-.756-.94-1.048-.384-.292-.825-.518-1.303-.67-.478-.153-.99-.229-1.524-.229-.535 0-1.047.076-1.525.228-.478.153-.919.379-1.303.672-.384.293-.7.645-.94 1.05-.24.405-.395.86-.473 1.356-.078.497-.078 1.008 0 1.504.039.247.088.49.148.729z"/>
        </svg>
        <span>微博分享</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.share-button-container {
  position: relative;
  display: inline-block;
}

.share-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.share-btn:hover {
  background: var(--bg-tertiary);
  color: var(--primary-color);
  border-color: var(--primary-light);
}

.share-btn.with-text {
  padding: 8px 16px;
}

.share-btn svg {
  width: 18px;
  height: 18px;
}

.share-panel {
  position: absolute;
  right: 0;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  box-shadow: var(--shadow-lg);
  padding: 8px 0;
  min-width: 140px;
  z-index: 100;
  animation: fadeInDown 0.2s ease;
}

.share-panel.down {
  top: 100%;
  margin-top: 8px;
  animation: fadeInDown 0.2s ease;
}

.share-panel.up {
  bottom: 100%;
  margin-bottom: 8px;
  animation: fadeInUp 0.2s ease;
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.share-option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.share-option:hover {
  background: var(--bg-secondary);
  color: var(--primary-color);
}

.share-option svg {
  width: 20px;
  height: 20px;
}
</style>