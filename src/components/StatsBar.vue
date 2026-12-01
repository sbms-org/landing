<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Package, Monitor, Languages, MapPin } from '@lucide/vue'

const { t } = useI18n()

const stats = [
  { key: 'categories', value: 32, suffix: '+', icon: Package },
  { key: 'access', value: 4, suffix: '', icon: Monitor },
  { key: 'languages', value: 2, suffix: '', icon: Languages },
  { key: 'tracking', value: 7, suffix: '', icon: MapPin }
]

const counters = ref<{ current: number; target: number }[]>(
  stats.map(s => ({ current: 0, target: s.value }))
)

const sectionRef = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null
let animationFrame: number | null = null

const startCounting = () => {
  const duration = 1500
  const startTime = performance.now()

  const animate = (now: number) => {
    const elapsed = now - startTime
    const progress = Math.min(elapsed / duration, 1)
    const easeOut = 1 - Math.pow(1 - progress, 3)

    counters.value.forEach((c, i) => {
      c.current = Math.round(easeOut * stats[i].value)
    })

    if (progress < 1) {
      animationFrame = requestAnimationFrame(animate)
    } else {
      counters.value.forEach((c, i) => {
        c.current = stats[i].value
      })
    }
  }

  animationFrame = requestAnimationFrame(animate)
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCounting()
          observer?.disconnect()
        }
      })
    },
    { threshold: 0.3 }
  )

  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }
})

onUnmounted(() => {
  observer?.disconnect()
  if (animationFrame) cancelAnimationFrame(animationFrame)
})
</script>

<template>
  <section ref="sectionRef" class="stats-section">
    <div class="container">
      <div class="stats-header">
        <span class="section-label">{{ t('stats.title') }}</span>
      </div>
      <div class="stats-grid">
        <div
          v-for="(stat, index) in stats"
          :key="stat.key"
          class="stat-card"
        >
          <div class="stat-icon">
            <component :is="stat.icon" :size="24" />
          </div>
          <span class="stat-value">
            {{ counters[index]?.current || 0 }}{{ stat.suffix }}
          </span>
          <span class="stat-label">{{ t(`stats.${stat.key}`) }}</span>
          <span class="stat-desc">{{ t(`stats.${stat.key}Desc`) }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stats-section {
  padding: 80px 0;
  background: var(--bg-secondary);
  position: relative;
}

.stats-header {
  text-align: center;
  margin-bottom: 48px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.stat-card {
  text-align: center;
  padding: 32px 20px;
  background: var(--bg);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius-lg);
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  opacity: 0;
  transition: var(--transition);
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  bbooking-color: var(--primary);
}

.stat-card:hover::before {
  opacity: 1;
}

.stat-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  background: linear-gradient(135deg, rgba(5, 150, 105, 0.1), rgba(2, 132, 199, 0.1));
  bbooking-radius: var(--radius);
  color: var(--primary);
}

.stat-value {
  display: block;
  font-size: 44px;
  font-weight: 800;
  line-height: 1;
  margin-bottom: 8px;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 6px;
}

.stat-desc {
  display: block;
  font-size: 13px;
  color: var(--text-tertiary);
  line-height: 1.5;
}

@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stats-section {
    padding: 60px 0;
  }

  .stats-grid {
    gap: 16px;
  }

  .stat-value {
    font-size: 36px;
  }

  .stat-card {
    padding: 24px 16px;
  }
}
</style>
