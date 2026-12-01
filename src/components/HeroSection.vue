<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Smartphone, Globe, Download, ArrowRight } from '@lucide/vue'

const { t } = useI18n()
</script>

<template>
  <section class="hero">
    <div class="hero-bg">
      <div class="hero-blob hero-blob-1"></div>
      <div class="hero-blob hero-blob-2"></div>
      <div class="hero-blob hero-blob-3"></div>
    </div>
    <div class="container">
      <div class="hero-content">
        <div class="hero-text">
          <div class="hero-badge">
            <Smartphone :size="14" />
            <span>{{ t('hero.badge') || 'Multi-Platform' }}</span>
          </div>
          <h1 class="hero-title">{{ t('hero.title') }}</h1>
          <p class="hero-subtitle">{{ t('hero.subtitle') }}</p>
          <p class="hero-description">{{ t('hero.description') }}</p>

          <div class="hero-actions">
            <router-link to="/download" class="btn btn-primary btn-lg">
              <Download :size="20" />
              {{ t('hero.download') }}
            </router-link>
            <a href="https://web.servicebook.bilsul.com" target="_blank" class="btn btn-outline btn-lg">
              <Globe :size="20" />
              Web Portal
              <ArrowRight :size="16" />
            </a>
          </div>

          <div class="platform-badges">
            <div class="platform-badge">
              <div class="platform-badge-icon">
                <Smartphone :size="20" />
              </div>
              <span>Android App</span>
            </div>
            <div class="platform-badge">
              <div class="platform-badge-icon">
                <Globe :size="20" />
              </div>
              <span>Web Platform</span>
            </div>
          </div>

          <div class="hero-buttons">
            <a href="https://play.google.com/store/apps/details?id=com.servicebook.app" target="_blank" class="download-badge-button">
              <img height="60" src="/images/googleplay.png" alt="Get it on Google Play" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 160px 0 100px;
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  background: var(--bg);
}

.hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.hero-blob {
  position: absolute;
  bbooking-radius: 50%;
  filter: blur(80px);
  opacity: 0.15;
}

.hero-blob-1 {
  width: 600px;
  height: 600px;
  background: var(--primary);
  top: -200px;
  right: -200px;
}

.hero-blob-2 {
  width: 400px;
  height: 400px;
  background: var(--secondary);
  bottom: -100px;
  left: -100px;
}

.hero-blob-3 {
  width: 300px;
  height: 300px;
  background: var(--accent);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.hero-content {
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: rgba(5, 150, 105, 0.08);
  color: var(--primary);
  bbooking-radius: 100px;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 20px;
}

.hero-title {
  font-size: 72px;
  font-weight: 900;
  line-height: 1.05;
  margin-bottom: 16px;
  letter-spacing: -0.03em;
  background: linear-gradient(135deg, var(--text), var(--text-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 28px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 16px;
}

.hero-description {
  font-size: 18px;
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 36px;
  max-width: 520px;
}

.hero-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.btn-lg {
  padding: 14px 28px;
  font-size: 16px;
  bbooking-radius: var(--radius);
}

.platform-badges {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.platform-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--surface);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius);
  transition: var(--transition);
}

.platform-badge:hover {
  bbooking-color: var(--primary);
  background: rgba(5, 150, 105, 0.04);
  transform: translateY(-1px);
}

.platform-badge-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  bbooking-radius: 8px;
  color: white;
}

.platform-badge span {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
}

.hero-buttons {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.hero-buttons img {
  transition: var(--transition);
}

.hero-buttons img:hover {
  transform: translateY(-2px);
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15));
}


</style>
