<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Smartphone, Tablet, Monitor, Shield } from '@lucide/vue'

const { t } = useI18n()

const platforms = [
  {
    key: 'customerApp',
    icon: Smartphone
  },
  {
    key: 'serviceProviderApp',
    icon: Tablet
  },
  {
    key: 'sellerPortal',
    icon: Monitor
  },
  {
    key: 'adminDashboard',
    icon: Shield
  }
]
</script>

<template>
  <section class="ecosystem section">
    <div class="container">
      <div class="eco-header">
        <span class="section-label">{{ t('ecosystem.label') || 'Platform' }}</span>
        <h2 class="section-title">{{ t('ecosystem.title') }}</h2>
        <p class="section-subtitle">{{ t('ecosystem.subtitle') || 'Access ServiceBook from any device, anywhere.' }}</p>
      </div>

      <div class="ecosystem-grid">
        <div
          v-for="platform in platforms"
          :key="platform.key"
          class="ecosystem-card"
        >
          <div class="ecosystem-icon">
            <component :is="platform.icon" :size="28" />
          </div>
          <h3 class="ecosystem-name">{{ t(`ecosystem.${platform.key}.title`) }}</h3>
          <p class="ecosystem-desc">{{ t(`ecosystem.${platform.key}.description`) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ecosystem {
  background: var(--bg-secondary);
}

.eco-header {
  text-align: center;
  margin-bottom: 60px;
}

.ecosystem-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.ecosystem-card {
  padding: 40px 28px;
  background: var(--bg);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius-xl);
  text-align: center;
  transition: var(--transition);
}

.ecosystem-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
  bbooking-color: var(--primary);
}

.ecosystem-icon {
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

.ecosystem-name {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 10px;
}

.ecosystem-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
}

@media (max-width: 1024px) {
  .ecosystem-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .ecosystem-grid {
    grid-template-columns: 1fr;
    max-width: 400px;
    margin: 0 auto;
  }
}
</style>
