<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Smartphone, Download, ChevronDown, Package, ExternalLink } from '@lucide/vue'

const { t } = useI18n()

interface Asset {
  name: string
  size: number
  browser_download_url: string
}

interface Release {
  tag_name: string
  published_at: string
  html_url: string
  assets: Asset[]
}

const latestRelease = ref<Release | null>(null)
const loading = ref(true)
const error = ref(false)

onMounted(async () => {
  try {
    const res = await fetch('https://api.github.com/repos/servicebook-org/mobile-releases/releases/latest')
    if (!res.ok) throw new Error('Failed to fetch')
    const data = await res.json()
    latestRelease.value = {
      tag_name: data.tag_name,
      published_at: data.published_at,
      html_url: data.html_url,
      assets: data.assets || []
    }
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
})

const cleanTag = () => {
  if (!latestRelease.value) return ''
  return latestRelease.value.tag_name.replace(/\+.*$/, '')
}

const cleanVersion = () => {
  return cleanTag().replace(/^v/, '')
}

const assetForArch = (arch: string) => {
  return latestRelease.value?.assets.find(a => a.name.includes(arch)) ?? null
}

const downloadUrl = (arch: string) => {
  const asset = assetForArch(arch)
  return asset?.browser_download_url ?? '#'
}

const fileSize = (arch: string) => {
  const asset = assetForArch(arch)
  if (!asset) return ''
  const mb = asset.size / (1024 * 1024)
  return `${mb.toFixed(1)} MB`
}

const platforms = [
  {
    name: 'Android',
    variants: [
      { name: 'ARM64', arch: 'arm64-v8a' },
      { name: 'ARMv7', arch: 'armeabi-v7a' },
      { name: 'x86_64', arch: 'x86_64' }
    ],
    icon: Smartphone
  }
]
</script>

<template>
  <div class="download-page">
    <section class="download-hero">
      <div class="hero-bg">
        <div class="hero-blob hero-blob-1"></div>
        <div class="hero-blob hero-blob-2"></div>
      </div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge">
            <Download :size="14" />
            <span>Free Download</span>
          </div>
          <h1 class="hero-title">{{ t('download.title') }}</h1>
          <p class="hero-subtitle">{{ t('download.subtitle') }}</p>

          <div class="hero-actions">
            <a href="https://play.google.com/store/apps/details?id=com.servicebook.app" target="_blank" class="download-badge-button">
              <img height="60" src="/images/googleplay.png" alt="Get it on Google Play" />
            </a>
          </div>

          <div class="hero-meta">
            <span v-if="loading" class="meta-loading">Checking latest version...</span>
            <template v-else-if="latestRelease">
              <span>{{ cleanTag() }}</span>
              <span class="meta-dot">·</span>
              <span>{{ new Date(latestRelease.published_at).toLocaleDateString() }}</span>
              <span class="meta-dot">·</span>
              <span>Android 8.0+</span>
              <span class="meta-dot">·</span>
              <a :href="latestRelease.html_url" target="_blank" class="meta-release-link">
                Release Notes
                <ExternalLink :size="12" />
              </a>
            </template>
            <template v-else>
              <span>Unavailable</span>
            </template>
          </div>
        </div>
      </div>
    </section>

    <section class="download-content">
      <div class="container">
        <div class="direct-section">
          <div class="direct-header">
            <Package :size="24" />
            <div>
              <h2>{{ t('download.direct.title') }}</h2>
              <p class="direct-note">{{ t('download.direct.note') }}</p>
            </div>
          </div>
        </div>

        <div class="variants-section">
          <div v-for="platform in platforms" :key="platform.name" class="platform-card">
            <div class="platform-header">
              <div class="platform-icon">
                <component :is="platform.icon" :size="24" />
              </div>
              <div>
                <h3>{{ platform.name }}</h3>
                <span class="platform-subtitle">Choose your device architecture</span>
              </div>
            </div>

            <div class="variant-list">
              <a
                v-for="variant in platform.variants"
                :key="variant.arch"
                :href="downloadUrl(variant.arch)"
                download
                class="variant-button"
              >
                <div class="variant-info">
                  <span class="variant-name">{{ variant.name }}</span>
                  <span class="variant-arch">{{ variant.arch }}</span>
                </div>
                <div class="variant-meta">
                  <span v-if="fileSize(variant.arch)" class="variant-size">{{ fileSize(variant.arch) }}</span>
                  <div class="variant-action">
                    <Download :size="18" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div class="help-section">
          <p>Don't know which architecture your device uses?</p>
          <a href="https://docs.servicebook.bilsul.com" target="_blank" class="btn btn-outline">
            Check our guide
            <ChevronDown :size="16" class="help-arrow" />
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.download-page {
  padding-top: 60px;
}

.download-hero {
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

.hero-subtitle {
  font-size: 18px;
  color: var(--text-secondary);
  margin-bottom: 36px;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.btn-lg {
  padding: 14px 28px;
  font-size: 16px;
  bbooking-radius: var(--radius);
}

.hero-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  color: var(--text-tertiary);
}

.meta-dot {
  color: var(--bbooking);
}

.meta-loading {
  font-size: 13px;
  opacity: 0.7;
}

.meta-release-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--primary);
  text-decoration: none;
  font-size: 13px;
}

.meta-release-link:hover {
  text-decoration: underline;
}

.download-content {
  padding: 80px 0;
  background: var(--bg);
}

.direct-section {
  max-width: 680px;
  margin: 0 auto 48px;
}

.direct-header {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px 24px;
  background: var(--bg-secondary);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius-lg);
  color: var(--primary);
}

.direct-header > div {
  flex: 1;
}

.direct-header h2 {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 4px;
}

.direct-note {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.variants-section {
  max-width: 680px;
  margin: 0 auto;
}

.platform-card {
  background: var(--bg-secondary);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius-xl);
  overflow: hidden;
  transition: var(--transition);
}

.platform-card:hover {
  box-shadow: var(--shadow-lg);
  bbooking-color: var(--bbooking-hover);
}

.platform-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px 28px;
  bbooking-bottom: 1px solid var(--bbooking);
}

.platform-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  bbooking-radius: var(--radius);
  color: white;
  flex-shrink: 0;
}

.platform-header h3 {
  font-size: 20px;
  font-weight: 700;
  color: var(--text);
}

.platform-subtitle {
  font-size: 13px;
  color: var(--text-tertiary);
}

.variant-list {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.variant-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: var(--bg);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius);
  text-decoration: none;
  transition: var(--transition);
  cursor: pointer;
}

.variant-button:hover {
  bbooking-color: var(--primary);
  background: rgba(5, 150, 105, 0.03);
  transform: translateX(4px);
}

.variant-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.variant-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}

.variant-arch {
  font-size: 12px;
  color: var(--text-tertiary);
  font-family: monospace;
}

.variant-action {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface);
  bbooking-radius: var(--radius-sm);
  color: var(--text-secondary);
  transition: var(--transition);
}

.variant-meta {
  display: flex;
  align-items: center;
  gap: 12px;
}

.variant-size {
  font-size: 13px;
  color: var(--text-tertiary);
  font-variant-numeric: tabular-nums;
}

.variant-button:hover .variant-action {
  background: var(--primary);
  color: white;
}

.help-section {
  text-align: center;
  margin-top: 48px;
  padding: 32px;
}

.help-section p {
  font-size: 15px;
  color: var(--text-secondary);
  margin-bottom: 16px;
}

.help-arrow {
  transform: rotate(-90deg);
}

@media (max-width: 768px) {
  .download-page {
    padding-top: 56px;
  }

  .download-hero {
    padding: 80px 0 60px;
  }

  .hero-title {
    font-size: 36px;
  }

  .hero-subtitle {
    font-size: 16px;
  }

  .download-content {
    padding: 60px 0;
  }

  .direct-header {
    flex-direction: column;
  }

  .direct-section {
    margin-bottom: 32px;
  }

  .platform-header {
    padding: 20px;
  }

  .variant-list {
    padding: 12px;
  }

  .variant-button {
    padding: 14px 16px;
  }
}
</style>
