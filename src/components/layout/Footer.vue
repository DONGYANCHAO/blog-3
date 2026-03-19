<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-brand">
          <span class="logo">📝</span>
          <span class="brand-text">我的博客</span>
          <p class="brand-desc">记录学习，分享知识，探索技术的无限可能</p>
        </div>

        <div class="footer-links">
          <div class="link-group">
            <h4>导航</h4>
            <ul>
              <li><router-link to="/">首页</router-link></li>
              <li><a href="#" @click.prevent>关于我</a></li>
              <li><a href="#" @click.prevent>友情链接</a></li>
            </ul>
          </div>
          <div class="link-group">
            <h4>联系</h4>
            <ul>
              <li><a href="mailto:blog@example.com">邮箱</a></li>
              <li><a href="#" @click.prevent>GitHub</a></li>
              <li><a href="#" @click.prevent>Twitter</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">© {{ currentYear }} 我的博客. All rights reserved.</p>
        <p class="powered">Powered by Vue 3 + TypeScript + Vite</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  padding: 48px 24px 24px;
  margin-top: auto;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  gap: 48px;
  padding-bottom: 32px;
  border-bottom: 1px solid var(--border-color);
}

.footer-brand {
  flex: 1;
  max-width: 300px;
}

.footer-brand .logo {
  font-size: 32px;
  margin-right: 8px;
}

.footer-brand .brand-text {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.brand-desc {
  margin-top: 12px;
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.footer-links {
  display: flex;
  gap: 64px;
}

.link-group h4 {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.link-group ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.link-group li {
  margin-bottom: 10px;
}

.link-group a {
  font-size: 14px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.3s ease;
}

.link-group a:hover {
  color: var(--primary-color);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 24px;
  flex-wrap: wrap;
  gap: 12px;
}

.copyright,
.powered {
  font-size: 13px;
  color: var(--text-tertiary);
}

@media (max-width: 768px) {
  .footer {
    padding: 32px 16px 16px;
  }

  .footer-content {
    flex-direction: column;
    gap: 32px;
  }

  .footer-brand {
    max-width: 100%;
    text-align: center;
  }

  .footer-links {
    justify-content: center;
    gap: 48px;
  }

  .link-group {
    text-align: center;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
    gap: 8px;
  }
}
</style>
