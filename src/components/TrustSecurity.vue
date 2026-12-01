<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ShieldCheck, Lock, Eye, LifeBuoy } from '@lucide/vue'

const { t } = useI18n()

const pillars = [
  {
    key: 'verified',
    icon: ShieldCheck
  },
  {
    key: 'payments',
    icon: Lock
  },
  {
    key: 'privacy',
    icon: Eye
  },
  {
    key: 'support',
    icon: LifeBuoy
  }
]
</script>

<template>
  <section class="trust section">
    <div class="container">
      <div class="trust-header">
        <span class="section-label">{{ t('trust.label') || 'Security' }}</span>
        <h2 class="section-title">{{ t('trust.title') }}</h2>
        <p class="section-subtitle">{{ t('trust.subtitle') || 'Your safety and trust are our top priority.' }}</p>
      </div>

      <div class="trust-grid">
        <div
          v-for="pillar in pillars"
          :key="pillar.key"
          class="trust-card"
        >
          <div class="trust-icon">
            <component :is="pillar.icon" :size="28" />
          </div>
          <h3 class="trust-name">{{ t(`trust.${pillar.key}.title`) }}</h3>
          <p class="trust-desc">{{ t(`trust.${pillar.key}.description`) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust {
  background: var(--bg);
}

.trust-header {
  text-align: center;
  margin-bottom: 60px;
}

.trust-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.trust-card {
  padding: 40px 28px;
  background: var(--bg-secondary);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius-xl);
  text-align: center;
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.trust-card::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  opacity: 0;
  transition: var(--transition);
}

.trust-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
  bbooking-color: var(--primary);
}

.trust-card:hover::after {
  opacity: 1;
}

.trust-icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  bbooking-radius: var(--radius-lg);
  color: white;
  box-shadow: 0 8px 24px rgba(5, 150, 105, 0.25);
}

.trust-name {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 10px;
}

.trust-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
}

@media (max-width: 1024px) {
  .trust-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .trust-grid {
    grid-template-columns: 1fr;
    max-width: 400px;
    margin: 0 auto;
  }
}
</style>
