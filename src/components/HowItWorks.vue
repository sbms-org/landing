<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Search, ShoppingCart, PackageCheck, ArrowRight } from '@lucide/vue'

const { t } = useI18n()

const steps = [
  {
    number: '01',
    key: 'step1',
    icon: Search
  },
  {
    number: '02',
    key: 'step2',
    icon: ShoppingCart
  },
  {
    number: '03',
    key: 'step3',
    icon: PackageCheck
  }
]
</script>

<template>
  <section class="how-it-works section">
    <div class="container">
      <div class="how-header">
        <span class="section-label">{{ t('howItWorks.label') || 'Simple Process' }}</span>
        <h2 class="section-title">{{ t('howItWorks.title') }}</h2>
        <p class="section-subtitle">{{ t('howItWorks.subtitle') || 'Getting your services delivered is easy with ServiceBook.' }}</p>
      </div>

      <div class="steps-container">
        <template v-for="(step, index) in steps" :key="step.key">
          <div class="step-card">
            <div class="step-number">{{ step.number }}</div>
            <div class="step-icon-wrapper">
              <component :is="step.icon" :size="28" />
            </div>
            <h3 class="step-title">{{ t(`howItWorks.${step.key}.title`) }}</h3>
            <p class="step-description">{{ t(`howItWorks.${step.key}.description`) }}</p>
          </div>
          <div v-if="index < steps.length - 1" class="step-connector">
            <ArrowRight :size="24" />
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how-it-works {
  background: var(--bg);
}

.how-header {
  text-align: center;
  margin-bottom: 60px;
}

.steps-container {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 0;
  position: relative;
  max-width: 1000px;
  margin: 0 auto;
}

.step-card {
  flex: 1;
  text-align: center;
  padding: 40px 28px;
  background: var(--bg-secondary);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius-xl);
  transition: var(--transition);
  position: relative;
}

.step-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
  bbooking-color: var(--primary);
}

.step-number {
  font-size: 40px;
  font-weight: 900;
  line-height: 1;
  margin-bottom: 16px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  opacity: 0.25;
}

.step-icon-wrapper {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  bbooking-radius: var(--radius-lg);
  color: white;
  box-shadow: 0 8px 24px rgba(5, 150, 105, 0.25);
}

.step-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 12px;
}

.step-description {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.step-connector {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 48px;
  padding-top: 60px;
  color: var(--primary);
  opacity: 0.4;
}

@media (max-width: 1024px) {
  .steps-container {
    flex-direction: column;
    align-items: center;
    gap: 16px;
    max-width: 480px;
  }

  .step-card {
    width: 100%;
    padding: 32px 24px;
  }

  .step-connector {
    width: auto;
    padding-top: 0;
    transform: rotate(90deg);
  }
}
</style>
