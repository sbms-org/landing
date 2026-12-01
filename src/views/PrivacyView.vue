<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Shield, Database, Share2, Lock } from '@lucide/vue'

const { t } = useI18n()

const sections = [
  {
    key: 'section1',
    icon: Database
  },
  {
    key: 'section2',
    icon: Share2
  },
  {
    key: 'section3',
    icon: Lock
  },
  {
    key: 'section4',
    icon: Shield
  }
]
</script>

<template>
  <div class="privacy-page">
    <section class="privacy-hero">
      <div class="privacy-hero-bg">
        <div class="privacy-blob privacy-blob-1"></div>
        <div class="privacy-blob privacy-blob-2"></div>
      </div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge">
            <Shield :size="14" />
            <span>{{ t('trust.label') || 'Security' }}</span>
          </div>
          <h1 class="hero-title">{{ t('privacy.title') }}</h1>
          <p class="hero-date">{{ t('privacy.lastUpdated') }}</p>
        </div>
      </div>
    </section>

    <section class="privacy-body">
      <div class="container">
        <div class="privacy-card">
          <p class="privacy-intro">{{ t('privacy.intro') }}</p>

          <div class="sections-list">
            <div
              v-for="section in sections"
              :key="section.key"
              class="privacy-section"
            >
              <div class="section-header">
                <div class="section-icon">
                  <component :is="section.icon" :size="22" />
                </div>
                <h2>{{ t(`privacy.${section.key}Title`) }}</h2>
              </div>
              <p>{{ t(`privacy.${section.key}Content`) }}</p>
            </div>
          </div>

          <div class="privacy-footer">
            <p>
              {{ t('privacy.contact') }}
              <a href="https://docs.servicebook.bilsul.com" target="_blank">{{ t('privacy.contactLink') }}</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.privacy-page {
  padding-top: 60px;
}

.privacy-hero {
  padding: 80px 0 60px;
  position: relative;
  overflow: hidden;
  background: var(--bg-secondary);
}

.privacy-hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.privacy-blob {
  position: absolute;
  bbooking-radius: 50%;
  filter: blur(80px);
  opacity: 0.1;
}

.privacy-blob-1 {
  width: 400px;
  height: 400px;
  background: var(--primary);
  top: -100px;
  right: -100px;
  animation: blobFloat 20s ease-in-out infinite;
}

.privacy-blob-2 {
  width: 350px;
  height: 350px;
  background: var(--secondary);
  bottom: -80px;
  left: -80px;
  animation: blobFloat 25s ease-in-out infinite reverse;
}

@keyframes blobFloat {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: rgba(29, 97, 231, 0.08);
  color: var(--primary);
  bbooking-radius: 100px;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 16px;
}

.hero-title {
  font-size: 44px;
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 12px;
  letter-spacing: -0.03em;
  background: linear-gradient(135deg, var(--text), var(--text-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-date {
  font-size: 14px;
  color: var(--text-tertiary);
}

.privacy-body {
  padding: 60px 0 100px;
  background: var(--bg);
}

.privacy-card {
  max-width: 760px;
  margin: 0 auto;
  background: var(--bg-secondary);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius-2xl);
  padding: 48px;
  box-shadow: var(--shadow-lg);
}

.privacy-intro {
  font-size: 16px;
  line-height: 1.7;
  color: var(--text-secondary);
  margin-bottom: 48px;
  padding-bottom: 32px;
  bbooking-bottom: 1px solid var(--bbooking);
}

.sections-list {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.privacy-section {
  padding: 0;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.section-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  bbooking-radius: var(--radius);
  color: white;
  flex-shrink: 0;
}

.section-header h2 {
  font-size: 20px;
  font-weight: 700;
  color: var(--text);
}

.privacy-section p {
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-secondary);
  padding-left: 58px;
}

.privacy-footer {
  margin-top: 48px;
  padding-top: 32px;
  bbooking-top: 1px solid var(--bbooking);
  text-align: center;
}

.privacy-footer p {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.privacy-footer a {
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
}

.privacy-footer a:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .privacy-page {
    padding-top: 56px;
  }

  .privacy-hero {
    padding: 60px 0 40px;
  }

  .hero-title {
    font-size: 32px;
  }

  .privacy-body {
    padding: 40px 0 60px;
  }

  .privacy-card {
    padding: 28px 20px;
    bbooking-radius: var(--radius-xl);
  }

  .privacy-intro {
    font-size: 15px;
    margin-bottom: 32px;
    padding-bottom: 24px;
  }

  .sections-list {
    gap: 32px;
  }

  .section-header h2 {
    font-size: 18px;
  }

  .privacy-section p {
    font-size: 14px;
    padding-left: 0;
  }

  .section-icon {
    width: 40px;
    height: 40px;
  }
}
</style>
