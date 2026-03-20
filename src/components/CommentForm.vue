<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useCommentStore } from '../stores';

const props = defineProps<{
  articleId: string;
}>();

const emit = defineEmits<{
  (e: 'submit'): void;
}>();

const commentStore = useCommentStore();

const form = reactive({
  nickname: '',
  email: '',
  content: ''
});

const errors = reactive({
  nickname: '',
  content: ''
});

const isSubmitting = ref(false);

const validateForm = () => {
  let isValid = true;
  
  if (!form.nickname.trim()) {
    errors.nickname = '请输入昵称';
    isValid = false;
  } else {
    errors.nickname = '';
  }
  
  if (!form.content.trim()) {
    errors.content = '请输入评论内容';
    isValid = false;
  } else {
    errors.content = '';
  }
  
  return isValid;
};

const handleSubmit = () => {
  if (!validateForm()) return;
  
  isSubmitting.value = true;
  
  setTimeout(() => {
    commentStore.addComment(
      props.articleId,
      form.nickname.trim(),
      form.content.trim(),
      form.email.trim() || undefined
    );
    
    form.nickname = '';
    form.email = '';
    form.content = '';
    
    isSubmitting.value = false;
    emit('submit');
  }, 500);
};
</script>

<template>
  <form class="comment-form" @submit.prevent="handleSubmit">
    <h3 class="form-title">发表评论</h3>
    
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">昵称 <span class="required">*</span></label>
        <input
          v-model="form.nickname"
          type="text"
          class="form-input"
          :class="{ error: errors.nickname }"
          placeholder="请输入您的昵称"
        />
        <p v-if="errors.nickname" class="error-message">{{ errors.nickname }}</p>
      </div>
      
      <div class="form-group">
        <label class="form-label">邮箱 <span class="optional">(选填)</span></label>
        <input
          v-model="form.email"
          type="email"
          class="form-input"
          placeholder="请输入您的邮箱"
        />
      </div>
    </div>
    
    <div class="form-group">
      <label class="form-label">评论内容 <span class="required">*</span></label>
      <textarea
        v-model="form.content"
        class="form-textarea"
        :class="{ error: errors.content }"
        placeholder="请输入您的评论内容..."
        rows="4"
      ></textarea>
      <p v-if="errors.content" class="error-message">{{ errors.content }}</p>
    </div>
    
    <button type="submit" class="submit-btn" :disabled="isSubmitting">
      <span v-if="!isSubmitting">发表评论</span>
      <span v-else>提交中...</span>
    </button>
  </form>
</template>

<style scoped>
.comment-form {
  background: var(--bg-primary);
  border-radius: 12px;
  padding: 24px;
  border: 1px solid var(--border-color);
}

.form-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
}

.required {
  color: #ef4444;
}

.optional {
  color: var(--text-tertiary);
  font-weight: normal;
}

.form-input,
.form-textarea {
  padding: 10px 14px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-primary);
  background: var(--bg-secondary);
  transition: all 0.3s ease;
  font-family: inherit;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px var(--primary-light);
}

.form-input.error,
.form-textarea.error {
  border-color: #ef4444;
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.error-message {
  font-size: 12px;
  color: #ef4444;
  margin: 0;
}

.submit-btn {
  margin-top: 8px;
  padding: 10px 24px;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.submit-btn:hover:not(:disabled) {
  opacity: 0.9;
  transform: translateY(-1px);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>