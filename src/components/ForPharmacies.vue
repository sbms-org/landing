<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Users, Package, TrendingUp, BarChart3, CreditCard, ArrowRight } from '@lucide/vue'

const { t } = useI18n()

const benefits = [
  { key: 'reach', icon: Users },
  { key: 'inventory', icon: Package },
  { key: 'boost', icon: TrendingUp },
  { key: 'analytics', icon: BarChart3 },
  { key: 'subscription', icon: CreditCard }
]
</script>

<template>
  <section class="for-pharmacies section">
    <div class="container">
      <div class="pharmacies-content">
        <div class="pharmacies-text">
          <span class="section-label">{{ t('forPharmacies.label') || 'Partners' }}</span>
          <h2 class="pharmacies-title">{{ t('forPharmacies.title') }}</h2>
          <p class="pharmacies-description">{{ t('forPharmacies.description') }}</p>

          <div class="benefits-list">
            <div
              v-for="benefit in benefits"
              :key="benefit.key"
              class="benefit-item"
            >
              <div class="benefit-icon">
                <component :is="benefit.icon" :size="20" />
              </div>
              <span>{{ t(`forPharmacies.features.${benefit.key}`) }}</span>
            </div>
          </div>

          <a
            href="https://web.pharmanet.bilsul.com"
            target="_blank"
            class="btn btn-primary btn-lg"
          >
            {{ t('forPharmacies.cta') }}
            <ArrowRight :size="18" />
          </a>
        </div>

        <div class="pharmacies-visual">
          <div class="pharmacies-card">
            <div class="pharmacies-card-header">
              <span class="pharmacies-card-badge">Pharmacy Dashboard</span>
            </div>
            <div class="pharmacies-card-body">
              <div class="ph-card-row" v-for="i in 4" :key="i">
                <div class="ph-card-avatar" :style="{ background: ['#059669', '#0284c7', '#8b5cf6', '#f59e0b'][i-1] }"></div>
                <div class="ph-card-lines">
                  <span class="ph-card-line ph-card-line-lg"></span>
                  <span class="ph-card-line ph-card-line-sm"></span>
                </div>
                <div class="ph-card-status" :class="i % 2 === 0 ? 'status-warning' : 'status-success'"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.for-pharmacies {
  background: var(--bg);
  position: relative;
  overflow: hidden;
}

.pharmacies-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

.pharmacies-title {
  font-size: 40px;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}

.pharmacies-description {
  font-size: 17px;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 32px;
}

.benefits-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 36px;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 15px;
  color: var(--text);
  font-weight: 500;
}

.benefit-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: 10px;
  color: white;
  flex-shrink: 0;
}

.pharmacies-visual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.pharmacies-card {
  width: 100%;
  max-width: 400px;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-2xl);
  overflow: hidden;
  box-shadow: var(--shadow-xl);
  transition: var(--transition-slow);
}

.pharmacies-card:hover {
  transform: translateY(-6px) scale(1.01);
}

.pharmacies-card-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--border);
}

.pharmacies-card-badge {
  font-size: 14px;
  font-weight: 600;
  color: var(--primary);
}

.pharmacies-card-body {
  padding: 16px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ph-card-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--bg);
  border-radius: var(--radius);
  border: 1px solid var(--border);
}

.ph-card-avatar {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  flex-shrink: 0;
}

.ph-card-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ph-card-line {
  display: block;
  height: 8px;
  border-radius: 4px;
  background: var(--surface);
}

.ph-card-line-lg {
  width: 60%;
}

.ph-card-line-sm {
  width: 40%;
}

.ph-card-status {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.status-success {
  background: var(--primary);
  box-shadow: 0 0 8px rgba(5, 150, 105, 0.4);
}

.status-warning {
  background: #f59e0b;
  box-shadow: 0 0 8px rgba(245, 158, 11, 0.4);
}

.btn-lg {
  padding: 14px 28px;
  font-size: 16px;
}

@media (max-width: 1024px) {
  .pharmacies-content {
    grid-template-columns: 1fr;
    gap: 48px;
    text-align: center;
  }

  .benefits-list {
    align-items: center;
  }

  .benefit-item {
    justify-content: flex-start;
    text-align: left;
    max-width: 400px;
    width: 100%;
  }

  .pharmacies-visual {
    grid-row: 1;
  }
}

@media (max-width: 768px) {
  .pharmacies-title {
    font-size: 32px;
  }

  .pharmacies-description {
    font-size: 16px;
  }

  .benefit-item {
    font-size: 14px;
  }
}
</style>
