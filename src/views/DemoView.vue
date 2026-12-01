<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { onErrorCaptured, ref } from 'vue'
import { Calendar, Phone, Mail, MapPin, Clock, ExternalLink, ArrowRight, CheckCircle } from '@lucide/vue'

const { t, te } = useI18n()
const hasError = ref(false)

onErrorCaptured((err) => {
  console.error('[DemoView] Error caught:', err)
  hasError.value = true
  return false
})

const steps = [
  { icon: Phone, key: 'step1' },
  { icon: Calendar, key: 'step2' },
  { icon: ArrowRight, key: 'step3' },
  { icon: CheckCircle, key: 'step4' }
]

const socials = [
  { name: 'facebook', url: 'https://www.facebook.com/profile.php?id=100065420744158', label: 'Alyah Software' },
  { name: 'telegram', url: 'https://t.me/alyahsoftware', label: '@alyahsoftware' },
  { name: 'linkedin', url: 'https://www.linkedin.com/company/alyah-software', label: 'Alyah Software' },
  { name: 'instagram', url: 'https://www.instagram.com/alyahdigital/', label: '@alyahdigital' },
  { name: 'tiktok', url: 'https://www.tiktok.com/@alyah_group', label: '@alyah_group' }
]

const socialIcons: Record<string, string> = {
  facebook: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
  telegram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
  linkedin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  instagram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913a5.885 5.885 0 001.384 2.126A5.868 5.868 0 004.14 23.37c.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558a5.898 5.898 0 002.126-1.384 5.86 5.86 0 001.384-2.126c.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913a5.89 5.89 0 00-1.384-2.126A5.847 5.847 0 0019.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227a3.81 3.81 0 01-.899 1.382 3.744 3.744 0 01-1.38.896c-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421a3.716 3.716 0 01-1.379-.899 3.644 3.644 0 01-.9-1.38c-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z"/></svg>',
  tiktok: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>'
}

const safeT = (key: string, fallback = '') => {
  try { return te(key) ? t(key) : fallback } catch { return fallback }
}
</script>

<template>
  <div v-if="hasError" class="demo-page">
    <section class="demo-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">Request a Demo</h1>
          <p class="hero-description">Contact us to schedule a demo of ServiceBook.</p>
          <a href="#contact" class="btn btn-primary btn-lg">Contact Us</a>
        </div>
      </div>
    </section>
  </div>
  <div v-else class="demo-page">
    <section class="demo-hero">
      <div class="hero-bg">
        <div class="hero-blob hero-blob-1"></div>
        <div class="hero-blob hero-blob-2"></div>
      </div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge">
            <Calendar :size="14" />
            <span>{{ safeT('demo.subtitle') }}</span>
          </div>
          <h1 class="hero-title">{{ safeT('demo.title') }}</h1>
          <p class="hero-description">{{ safeT('demo.description') }}</p>
          <a href="#contact" class="btn btn-primary btn-lg">
            {{ safeT('demo.cta') }}
            <ArrowRight :size="18" />
          </a>
        </div>
      </div>
    </section>

    <section class="demo-intro section">
      <div class="container">
        <div class="intro-header">
          <span class="section-label">{{ safeT('demo.introTitle') }}</span>
        </div>
        <div class="intro-grid">
          <div v-for="i in 4" :key="i" class="intro-card">
            <div class="intro-icon">
              <CheckCircle :size="22" />
            </div>
            <p>{{ safeT(`demo.intro${i}`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="demo-steps section">
      <div class="container">
        <div class="steps-header">
          <span class="section-label">{{ safeT('demo.stepsTitle') }}</span>
        </div>
        <div class="steps-track">
          <div
            v-for="(step, index) in steps"
            :key="step.key"
            class="step-node"
          >
            <div class="step-node-icon">
              <component :is="step.icon" :size="22" />
            </div>
            <div class="step-node-text">
              <strong>{{ safeT(`demo.${step.key}Title`) }}</strong>
              <span>{{ safeT(`demo.${step.key}Desc`) }}</span>
            </div>
            <div v-if="index < steps.length - 1" class="step-node-line"></div>
          </div>
        </div>
      </div>
    </section>

    <section id="contact" class="demo-contact section">
      <div class="container">
        <div class="contact-card">
          <div class="contact-brand">
            <img src="/images/sponsor.png" alt="Alyah Technologies" />
            <p class="contact-desc">{{ safeT('demo.contactDesc') }}</p>
          </div>

          <div class="contact-details">
            <div class="contact-item">
              <Phone :size="18" />
              <div>
                <span class="contact-label">{{ safeT('demo.phone') }}</span>
                <a :href="'tel:' + safeT('demo.phone')">{{ safeT('demo.phone') }}</a>
              </div>
            </div>
            <div class="contact-item">
              <Mail :size="18" />
              <div>
                <span class="contact-label">{{ safeT('demo.email') }}</span>
                <a :href="'mailto:' + safeT('demo.email')">{{ safeT('demo.email') }}</a>
              </div>
            </div>
            <div class="contact-item">
              <MapPin :size="18" />
              <div>
                <span class="contact-label">{{ safeT('demo.address') }}</span>
                <span>{{ safeT('demo.address') }}</span>
              </div>
            </div>
            <div class="contact-item">
              <Clock :size="18" />
              <div>
                <span class="contact-label">{{ safeT('demo.hours') }}</span>
                <span>{{ safeT('demo.hours') }}</span>
              </div>
            </div>
            <div class="contact-item">
              <ExternalLink :size="18" />
              <div>
                <span class="contact-label">{{ safeT('demo.website') }}</span>
                <a href="https://www.alyahsoftware.com" target="_blank">alyahsoftware.com</a>
              </div>
            </div>
          </div>

          <div class="contact-social">
            <h4>{{ safeT('demo.socialTitle') }}</h4>
            <div class="social-links">
              <a
                v-for="s in socials"
                :key="s.name"
                :href="s.url"
                target="_blank"
                class="social-link"
                :title="s.label"
              >
                <span v-html="socialIcons[s.name] || ''"></span>
                <span>{{ safeT(`demo.${s.name}`) }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo-page {
  padding-top: 60px;
}

.demo-hero {
  padding: 100px 0 80px;
  position: relative;
  overflow: hidden;
  background: var(--bg-secondary);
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
  opacity: 0.12;
}

.hero-blob-1 {
  width: 500px;
  height: 500px;
  background: var(--primary);
  top: -150px;
  right: -150px;
  animation: blobFloat 20s ease-in-out infinite;
}

.hero-blob-2 {
  width: 400px;
  height: 400px;
  background: var(--secondary);
  bottom: -100px;
  left: -100px;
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
  background: rgba(5, 150, 105, 0.08);
  color: var(--primary);
  bbooking-radius: 100px;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 20px;
}

.hero-title {
  font-size: 52px;
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 16px;
  letter-spacing: -0.03em;
  background: linear-gradient(135deg, var(--text), var(--text-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-description {
  font-size: 18px;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto 36px;
  line-height: 1.7;
}

.btn-lg {
  padding: 14px 28px;
  font-size: 16px;
  bbooking-radius: var(--radius);
}

.demo-intro {
  background: var(--bg);
}

.intro-header {
  text-align: center;
  margin-bottom: 48px;
}

.intro-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.intro-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 24px;
  background: var(--bg-secondary);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius-lg);
  transition: var(--transition);
}

.intro-card:hover {
  bbooking-color: var(--primary);
  box-shadow: var(--shadow);
}

.intro-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  bbooking-radius: var(--radius-sm);
  color: white;
  flex-shrink: 0;
}

.intro-card p {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.demo-steps {
  background: var(--bg-secondary);
}

.steps-header {
  text-align: center;
  margin-bottom: 48px;
}

.steps-track {
  display: flex;
  gap: 0;
  max-width: 800px;
  margin: 0 auto;
  position: relative;
}

.step-node {
  flex: 1;
  text-align: center;
  position: relative;
  padding: 0 16px;
}

.step-node-icon {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  bbooking-radius: 50%;
  color: white;
  box-shadow: 0 6px 20px rgba(5, 150, 105, 0.25);
}

.step-node-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.step-node-text strong {
  font-size: 16px;
  font-weight: 700;
  color: var(--text);
}

.step-node-text span {
  font-size: 13px;
  color: var(--text-tertiary);
  line-height: 1.4;
}

.step-node-line {
  position: absolute;
  top: 28px;
  right: -50%;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  opacity: 0.2;
}

.demo-contact {
  background: var(--bg);
}

.contact-card {
  max-width: 680px;
  margin: 0 auto;
  background: var(--bg-secondary);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius-2xl);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.contact-brand {
  padding: 40px 40px 0;
  text-align: center;
}

.contact-brand img {
  height: 200px;
  width: auto;
  margin-bottom: 16px;
}

.contact-desc {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 32px;
}

.contact-details {
  padding: 0 40px 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  bbooking-bottom: 1px solid var(--bbooking);
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  color: var(--primary);
}

.contact-item div {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.contact-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.contact-item span:last-child,
.contact-item a {
  font-size: 15px;
  color: var(--text);
  text-decoration: none;
  transition: var(--transition);
}

.contact-item a:hover {
  color: var(--primary);
}

.contact-social {
  padding: 32px 40px;
}

.contact-social h4 {
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 16px;
  text-align: center;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: var(--bg);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius);
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: var(--transition);
}

.social-link:hover {
  bbooking-color: var(--primary);
  color: var(--primary);
  background: rgba(5, 150, 105, 0.04);
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .demo-page {
    padding-top: 56px;
  }

  .demo-hero {
    padding: 80px 0 60px;
  }

  .hero-title {
    font-size: 36px;
  }

  .hero-description {
    font-size: 16px;
  }

  .intro-grid {
    grid-template-columns: 1fr;
  }

  .steps-track {
    flex-direction: column;
    gap: 24px;
    align-items: center;
  }

  .step-node {
    max-width: 280px;
  }

  .step-node-line {
    display: none;
  }

  .contact-brand,
  .contact-details,
  .contact-social {
    padding-left: 24px;
    padding-right: 24px;
  }

  .social-links {
    flex-direction: column;
    align-items: center;
  }

  .social-link {
    width: 100%;
    max-width: 260px;
    justify-content: center;
  }
}
</style>
