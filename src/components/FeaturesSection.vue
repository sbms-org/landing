<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ShieldCheck, Pill, Package, CreditCard, MessageCircle, MapPin } from '@lucide/vue'

const { t } = useI18n()

const features = [
  {
    key: 'verified_serviceProviders',
    icon: ShieldCheck,
    image: '/images/verified.png'
  },
  {
    key: 'services',
    icon: Pill,
    image: '/images/find.png'
  },
  {
    key: 'bookings',
    icon: Package,
    image: '/images/booking.png'
  },
  {
    key: 'payments',
    icon: CreditCard,
    image: '/images/payments.png'
  },
  {
    key: 'chat',
    icon: MessageCircle,
    image: '/images/chat.png'
  },
  {
    key: 'nearby',
    icon: MapPin,
    image: '/images/nearby.png'
  }
]
</script>

<template>
  <section class="features section">
    <div class="container">
      <div class="features-header">
        <span class="section-label">{{ t('features.label') || 'Features' }}</span>
        <h2 class="section-title">{{ t('features.title') }}</h2>
        <p class="section-subtitle">{{ t('features.subtitle') || 'Everything you need to manage your health and services.' }}</p>
      </div>

      <div class="features-list">
        <div
          v-for="(feature, index) in features"
          :key="feature.key"
          class="feature-row"
          :class="{ 'feature-row-reverse': index % 2 === 1 }"
        >
          <div class="feature-image-col">
            <div class="feature-image-card">
              <div class="feature-icon-badge">
                <component :is="feature.icon" :size="20" />
              </div>
              <img :src="feature.image" :alt="t(`features.${feature.key}.title`)" />
            </div>
          </div>

          <div class="feature-text-col">
            <span class="feature-step">0{{ index + 1 }}</span>
            <h3 class="feature-title">{{ t(`features.${feature.key}.title`) }}</h3>
            <p class="feature-description">{{ t(`features.${feature.key}.description`) }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.features {
  background: var(--bg);
  overflow: hidden;
}

.features-header {
  text-align: center;
  margin-bottom: 80px;
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 100px;
}

.feature-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

.feature-row-reverse {
  direction: rtl;
}

.feature-row-reverse > * {
  direction: ltr;
}

.feature-image-col {
  position: relative;
  display: flex;
  justify-content: center;
}

.feature-image-card {
  position: relative;
  width: 100%;
  max-width: 480px;
  background: var(--bg-secondary);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius-2xl);
  padding: 20px;
  box-shadow: var(--shadow-lg);
  transition: var(--transition);
}

.feature-image-card:hover {
  transform: translateY(-4px) scale(1.01);
  box-shadow: var(--shadow-xl);
  bbooking-color: var(--primary);
}

.feature-image-card img {
  width: 100%;
  height: auto;
  bbooking-radius: var(--radius-xl);
  display: block;
}

.feature-icon-badge {
  position: absolute;
  top: -12px;
  right: -12px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  bbooking-radius: var(--radius);
  color: white;
  box-shadow: 0 4px 12px rgba(5, 150, 105, 0.3);
  z-index: 2;
}

.feature-text-col {
  padding: 0 16px;
}

.feature-step {
  font-size: 13px;
  font-weight: 700;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-bottom: 12px;
  display: block;
}

.feature-title {
  font-size: 34px;
  font-weight: 800;
  color: var(--text);
  margin-bottom: 16px;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.feature-description {
  font-size: 17px;
  color: var(--text-secondary);
  line-height: 1.7;
}

@media (max-width: 1024px) {
  .features-list {
    gap: 60px;
  }

  .feature-row {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .feature-row-reverse {
    direction: ltr;
  }

  .feature-text-col {
    text-align: center;
    padding: 0;
  }

  .feature-image-card {
    max-width: 400px;
  }

  .feature-title {
    font-size: 28px;
  }

  .feature-description {
    font-size: 16px;
  }

  .feature-icon-badge {
    right: auto;
    left: -12px;
  }
}

@media (max-width: 768px) {
  .features-list {
    gap: 48px;
  }

  .feature-row {
    gap: 32px;
  }

  .feature-title {
    font-size: 24px;
  }

  .feature-description {
    font-size: 15px;
  }

  .feature-image-card {
    padding: 12px;
  }
}
</style>
