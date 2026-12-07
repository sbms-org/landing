<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { FileText, Shield, Users, UserCheck, Building, CreditCard, AlertTriangle, XCircle, RefreshCw, Mail } from '@lucide/vue'

const { t } = useI18n()

const sections = [
  {
    icon: FileText,
    title: '1. Acceptance of Terms',
    content: 'By accessing or using ServiceBook ("the Platform"), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Platform.'
  },
  {
    icon: Shield,
    title: '2. Description of Service',
    content: 'ServiceBook is a multi-platform network that connects clients with independent, verified service providers. The Platform supports service discovery, booking, check-in and check-out, reviews and issue reporting. ServiceBook does not process payments in this release.'
  },
  {
    icon: Users,
    title: '3. User Accounts',
    content: '',
    list: [
      'You must provide accurate and complete information when creating an account.',
      'You are responsible for maintaining the confidentiality of your account credentials.',
      'You must be at least 18 years old to use the Platform.',
      'You agree to notify us immediately of any unauthorized account use.'
    ]
  },
  {
    icon: UserCheck,
    title: '4. User Responsibilities',
    content: '',
    list: [
      'Provide accurate booking and service information when placing bookings.',
      'Not misuse the Platform for fraudulent or illegal activities.',
      'Not attempt to circumvent security measures or access restricted areas.',
      'Comply with all applicable laws and regulations.'
    ]
  },
  {
    icon: Building,
    title: '5. Service Provider Partners',
    content: 'Service Providers on ServiceBook are independently verified but operate as separate entities. ServiceBook facilitates the connection but is not responsible for the services provided by individual service providers.'
  },
  {
    icon: CreditCard,
    title: '6. Payments',
    content: 'ServiceBook does not process payments, hold funds or issue refunds in this release. The client and provider settle directly using their agreed method. Prices are set by individual service providers.'
  },
  {
    icon: AlertTriangle,
    title: '7. Limitation of Liability',
    content: 'ServiceBook is provided "as is" without warranties of any kind. We are not liable for damages arising from the use or inability to use the Platform, except as required by applicable law.'
  },
  {
    icon: XCircle,
    title: '8. Termination',
    content: 'We reserve the right to suspend or terminate accounts that violate these terms. You may stop using the Platform at any time by deleting your account.'
  },
  {
    icon: RefreshCw,
    title: '9. Changes to Terms',
    content: 'We may update these terms periodically. Continued use of the Platform after changes constitutes acceptance of the revised terms.'
  },
  {
    icon: Mail,
    title: '10. Contact',
    content: 'For questions about these terms, visit our <a href="https://docs.servicebook.bilsul.com">Help Center</a>.'
  }
]
</script>

<template>
  <div class="terms-page">
    <section class="terms-hero">
      <div class="terms-hero-bg">
        <div class="terms-blob terms-blob-1"></div>
        <div class="terms-blob terms-blob-2"></div>
      </div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge">
            <FileText :size="14" />
            <span>Terms</span>
          </div>
          <h1 class="hero-title">{{ t('terms.title') }}</h1>
          <p class="hero-date"><strong>{{ t('terms.lastUpdated') }}</strong></p>
        </div>
      </div>
    </section>

    <section class="terms-body">
      <div class="container">
        <div class="terms-card">
          <div class="sections-list">
            <div
              v-for="section in sections"
              :key="section.title"
              class="terms-section"
            >
              <div class="section-header">
                <div class="section-icon">
                  <component :is="section.icon" :size="22" />
                </div>
                <h2>{{ section.title }}</h2>
              </div>
              <p v-if="section.content" v-html="section.content"></p>
              <ul v-if="section.list">
                <li v-for="item in section.list" :key="item">{{ item }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.terms-page {
  padding-top: 60px;
}

.terms-hero {
  padding: 80px 0 60px;
  position: relative;
  overflow: hidden;
  background: var(--bg-secondary);
}

.terms-hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.terms-blob {
  position: absolute;
  bbooking-radius: 50%;
  filter: blur(80px);
  opacity: 0.1;
}

.terms-blob-1 {
  width: 400px;
  height: 400px;
  background: var(--primary);
  top: -100px;
  right: -100px;
  animation: blobFloat 20s ease-in-out infinite;
}

.terms-blob-2 {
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

.terms-body {
  padding: 60px 0 100px;
  background: var(--bg);
}

.terms-card {
  max-width: 760px;
  margin: 0 auto;
  background: var(--bg-secondary);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius-2xl);
  padding: 48px;
  box-shadow: var(--shadow-lg);
}

.sections-list {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.terms-section {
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

.terms-section p {
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-secondary);
  padding-left: 58px;
}

.terms-section ul {
  margin-top: 12px;
  padding-left: 58px;
}

.terms-section li {
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.terms-section a {
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
}

.terms-section a:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .terms-page {
    padding-top: 56px;
  }

  .terms-hero {
    padding: 60px 0 40px;
  }

  .hero-title {
    font-size: 32px;
  }

  .terms-body {
    padding: 40px 0 60px;
  }

  .terms-card {
    padding: 28px 20px;
    bbooking-radius: var(--radius-xl);
  }

  .sections-list {
    gap: 32px;
  }

  .section-header h2 {
    font-size: 18px;
  }

  .terms-section p {
    font-size: 14px;
    padding-left: 0;
  }

  .terms-section ul {
    padding-left: 20px;
  }

  .section-icon {
    width: 40px;
    height: 40px;
  }
}
</style>
