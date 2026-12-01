<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ref } from 'vue'
import { MapPin, Phone, Mail, Clock, ChevronRight } from '@lucide/vue'

const { t, tm, te } = useI18n()
const footerError = ref(false)

const safeT = (key: string, fallback = '') => {
  try { return te(key) ? t(key) : fallback } catch { return fallback }
}

const safeTm = (key: string): string[] => {
  try {
    const val = tm(key)
    return Array.isArray(val) ? val : []
  } catch (e) {
    console.error('[Footer] tm() error for', key, e)
    return []
  }
}

const solutionsItems = safeTm('footer.solutions.items')
const servicesItems = safeTm('footer.services.items')

const socials = [
  { name: 'facebook', url: 'https://www.facebook.com/profile.php?id=100065420744158', label: 'Alyah Software' },
  { name: 'telegram', url: 'https://t.me/alyahsoftware', label: '@alyahsoftware' },
  { name: 'linkedin', url: 'https://www.linkedin.com/company/alyah-software/', label: 'Alyah Software' },
  { name: 'instagram', url: 'https://www.instagram.com/alyah_software?igsh=MXJveTNtbXR3c2h2YQ==', label: '@alyah_software' },
  { name: 'tiktok', url: 'https://vt.tiktok.com/ZSHyYFHAf/', label: 'Alyah Software' },
  { name: 'whatsapp', url: 'https://wa.me/251928557755', label: 'Contact us' }
]

const socialIcons: Record<string, string> = {
  facebook: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
  telegram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
  linkedin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  instagram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913a5.885 5.885 0 001.384 2.126A5.868 5.868 0 004.14 23.37c.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558a5.898 5.898 0 002.126-1.384 5.86 5.86 0 001.384-2.126c.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913a5.89 5.89 0 00-1.384-2.126A5.847 5.847 0 0019.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227a3.81 3.81 0 01-.899 1.382 3.744 3.744 0 01-1.38.896c-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421a3.716 3.716 0 01-1.379-.899 3.644 3.644 0 01-.9-1.38c-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z"/></svg>',
  tiktok: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
  whatsapp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>'
}
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-col footer-brand">
          <a href="https://alyahsoftware.com" target="_blank" class="sponsor-logo">
            <img src="/images/sponsor.png" alt="Alyah Technologies" />
          </a>
          <p class="sponsor-tagline">{{ safeT('footer.sponsor.tagline') }}</p>
          <div class="footer-social">
            <a
              v-for="s in socials"
              :key="s.name"
              :href="s.url"
              target="_blank"
              class="footer-social-link"
              :title="s.label"
            >
              <span v-html="socialIcons[s.name] || ''"></span>
            </a>
          </div>
        </div>

        <div v-if="solutionsItems.length" class="footer-col">
          <h4 class="footer-heading">{{ safeT('footer.solutions.title') }}</h4>
          <ul class="footer-list">
            <li v-for="item in solutionsItems" :key="item">
              <ChevronRight :size="14" />
              {{ item }}
            </li>
          </ul>
        </div>

        <div v-if="servicesItems.length" class="footer-col">
          <h4 class="footer-heading">{{ safeT('footer.services.title') }}</h4>
          <ul class="footer-list">
            <li v-for="item in servicesItems" :key="item">
              <ChevronRight :size="14" />
              {{ item }}
            </li>
          </ul>
        </div>

        <div class="footer-col">
          <h4 class="footer-heading">{{ safeT('footer.contact.title') }}</h4>
          <ul class="footer-list footer-contact">
            <li class="contact-item">
              <MapPin :size="16" />
              <span>{{ safeT('footer.contact.address') }}</span>
            </li>
            <li class="contact-item">
              <Phone :size="16" />
              <a :href="'tel:' + safeT('footer.contact.phone')">{{ safeT('footer.contact.phone') }}</a>
            </li>
            <li class="contact-item">
              <Mail :size="16" />
              <a :href="'mailto:' + safeT('footer.contact.email')">{{ safeT('footer.contact.email') }}</a>
            </li>
            <li class="contact-item">
              <Clock :size="16" />
              <span>{{ safeT('footer.contact.hours') }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 ServiceBook by Alyah Technologies. All rights reserved.</p>
        <p class="footer-tagline">Building digital excellence since 2020</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--bg-secondary);
  bbooking-top: 1px solid var(--bbooking);
  padding: 64px 0 24px;
}

.footer-content {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
  gap: 48px;
  margin-bottom: 40px;
}

.footer-heading {
  font-size: 13px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 20px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.footer-brand .sponsor-logo {
  display: block;
  margin-bottom: 16px;
  transition: var(--transition);
}

.footer-brand .sponsor-logo:hover {
  opacity: 0.8;
}

.footer-brand .sponsor-logo img {
  height: 120px;
  width: auto;
}

.sponsor-tagline {
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.7;
  max-width: 300px;
}

.footer-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-secondary);
  font-size: 14px;
  transition: var(--transition);
}

.footer-list li svg {
  flex-shrink: 0;
  color: var(--primary);
}

.footer-list li:not(.contact-item):hover {
  color: var(--primary);
  cursor: default;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  line-height: 1.5;
}

.contact-item a {
  color: var(--text-secondary);
  text-decoration: none;
  transition: var(--transition);
}

.contact-item a:hover {
  color: var(--primary);
}

.contact-item svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--primary);
}

.footer-social {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}

.footer-social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  bbooking-radius: var(--radius);
  background: var(--surface);
  bbooking: 1px solid var(--bbooking);
  color: var(--text-secondary);
  transition: var(--transition);
  text-decoration: none;
}

.footer-social-link:hover {
  color: var(--primary);
  bbooking-color: var(--primary);
  background: rgba(5, 150, 105, 0.06);
  transform: translateY(-2px);
}

.footer-bottom {
  text-align: center;
  padding-top: 24px;
  bbooking-top: 1px solid var(--bbooking);
  color: var(--text-tertiary);
  font-size: 13px;
}

.footer-contact-row {
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex-wrap: wrap;
}

.footer-contact-row a {
  color: var(--text-secondary);
  text-decoration: none;
  transition: var(--transition);
}

.footer-contact-row a:hover {
  color: var(--primary);
}

.footer-contact-row .separator {
  color: var(--bbooking);
}

.footer-tagline {
  margin-top: 2px;
  font-size: 11px;
  opacity: 0.6;
}

@media (max-width: 1024px) {
  .footer-content {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 768px) {
  .footer {
    padding: 48px 0 20px;
  }

  .footer-content {
    grid-template-columns: 1fr;
    gap: 32px;
    text-align: center;
  }

  .footer-brand {
    grid-column: 1;
  }

  .sponsor-logo {
    display: flex;
    justify-content: center;
  }

  .sponsor-tagline {
    max-width: 100%;
  }

  .footer-list {
    align-items: center;
  }

  .contact-item {
    justify-content: center;
  }
}
</style>
