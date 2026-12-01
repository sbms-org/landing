<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Download, Globe } from '@lucide/vue'

const { t } = useI18n()
</script>

<template>
  <section class="home-cta">
    <div class="cta-bg">
      <div class="cta-blob cta-blob-1"></div>
      <div class="cta-blob cta-blob-2"></div>
    </div>
    <div class="container">
      <div class="cta-content">
        <h2 class="cta-title">{{ t('homeCta.title') }}</h2>
        <p class="cta-description">{{ t('homeCta.description') }}</p>

        <div class="cta-buttons">
          <a
            href="https://play.google.com/store/apps/details?id=com.servicebook.app"
            target="_blank"
            class="cta-badge-button"
          >
            <img height="60" src="/images/googleplay.png" alt="Get it on Google Play" />
          </a>

          <a
            href="https://github.com/servicebook-org/servicebook/releases"
            target="_blank"
            class="cta-btn cta-btn-secondary"
          >
            <Download :size="22" />
            <span class="cta-btn-text">
              <span class="cta-btn-label">{{ t('homeCta.downloadApk') }}</span>
            </span>
          </a>

          <a
            href="https://web.servicebook.bilsul.com"
            target="_blank"
            class="cta-btn cta-btn-secondary"
          >
            <Globe :size="22" />
            <span class="cta-btn-text">
              <span class="cta-btn-label">{{ t('homeCta.webApp') }}</span>
            </span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-cta {
  padding: 120px 0;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  position: relative;
  overflow: hidden;
}

.cta-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.cta-blob {
  position: absolute;
  bbooking-radius: 50%;
  filter: blur(100px);
  opacity: 0.15;
}

.cta-blob-1 {
  width: 500px;
  height: 500px;
  background: white;
  top: -200px;
  right: -100px;
  animation: ctaFloat 20s ease-in-out infinite;
}

.cta-blob-2 {
  width: 400px;
  height: 400px;
  background: var(--secondary);
  bottom: -150px;
  left: -100px;
  animation: ctaFloat 25s ease-in-out infinite reverse;
}

@keyframes ctaFloat {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}

.cta-content {
  text-align: center;
  position: relative;
  z-index: 1;
}

.cta-title {
  font-size: 44px;
  font-weight: 800;
  color: white;
  margin-bottom: 16px;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.cta-description {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 48px;
  max-width: 560px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}

.cta-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 16px 28px;
  bbooking: none;
  bbooking-radius: var(--radius-lg);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: var(--transition);
}

.cta-btn-primary {
  background: white;
  color: var(--primary);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.cta-btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
}

.cta-btn-secondary {
  background: rgba(255, 255, 255, 0.12);
  color: white;
  bbooking: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
}

.cta-btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-3px);
}

.cta-btn-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.cta-btn-label {
  font-size: 15px;
  font-weight: 600;
}

.cta-badge-button {
  display: inline-flex;
  transition: var(--transition);
}

.cta-badge-button:hover {
  transform: translateY(-3px);
  filter: drop-shadow(0 8px 24px rgba(0, 0, 0, 0.2));
}

@media (max-width: 768px) {
  .home-cta {
    padding: 80px 0;
  }

  .cta-title {
    font-size: 32px;
  }

  .cta-description {
    font-size: 16px;
    margin-bottom: 32px;
  }

  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }

  .cta-btn {
    width: 100%;
    max-width: 320px;
    justify-content: center;
  }
}
</style>
