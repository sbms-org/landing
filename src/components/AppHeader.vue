<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Sun, Moon, Menu, X, ChevronDown } from '@lucide/vue'
import { availableLocales } from '../i18n'

const props = defineProps<{
  isDark: boolean
}>()

const emit = defineEmits<{
  toggleTheme: []
}>()

const { locale, t } = useI18n()
const isMenuOpen = ref(false)
const isLangMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const toggleLangMenu = () => {
  isLangMenuOpen.value = !isLangMenuOpen.value
}

const setLocale = (code: string) => {
  locale.value = code
  localStorage.setItem('locale', code)
  isLangMenuOpen.value = false
}

const logoSrc = '/images/icon.png'
</script>

<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <RouterLink to="/" class="logo">
          <img :src="logoSrc" alt="ServiceBook" />
          <span>ServiceBook</span>
        </RouterLink>

        <nav class="nav" :class="{ 'nav-open': isMenuOpen }">
          <div class="nav-inner">
            <RouterLink to="/" class="nav-link" @click="isMenuOpen = false">
              {{ t('nav.home') }}
            </RouterLink>
            <RouterLink to="/download" class="nav-link" @click="isMenuOpen = false">
              {{ t('nav.download') }}
            </RouterLink>
            <RouterLink to="/demo" class="nav-link nav-link-demo" @click="isMenuOpen = false">
              {{ t('nav.demo') }}
            </RouterLink>
            <a href="https://docs.servicebook.bilsul.com" target="_blank" class="nav-link" @click="isMenuOpen = false">
              {{ t('nav.docs') }}
            </a>
            <RouterLink to="/privacy" class="nav-link" @click="isMenuOpen = false">
              {{ t('nav.privacy') }}
            </RouterLink>
            <RouterLink to="/terms" class="nav-link" @click="isMenuOpen = false">
              {{ t('nav.terms') }}
            </RouterLink>
          </div>
        </nav>

        <div class="header-actions">
          <div class="lang-selector" :class="{ 'active': isLangMenuOpen }">
            <button @click="toggleLangMenu" class="lang-button">
              <span>{{ availableLocales.find(l => l.code === locale)?.name }}</span>
              <ChevronDown :size="14" class="chevron" />
            </button>
            <transition name="dropdown">
              <div v-show="isLangMenuOpen" class="lang-menu">
                <button
                  v-for="lang in availableLocales"
                  :key="lang.code"
                  @click="setLocale(lang.code)"
                  class="lang-option"
                  :class="{ 'active': locale === lang.code }"
                >
                  {{ lang.name }}
                </button>
              </div>
            </transition>
          </div>

          <button @click="$emit('toggleTheme')" class="icon-btn" :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'">
            <Sun v-if="!isDark" :size="18" />
            <Moon v-else :size="18" />
          </button>

          <button @click="toggleMenu" class="icon-btn menu-toggle" :title="isMenuOpen ? 'Close menu' : 'Open menu'">
            <X v-if="isMenuOpen" :size="20" />
            <Menu v-else :size="20" />
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  z-index: 1000;
  transition: var(--transition);
}

:root.dark .header {
  background: rgba(2, 6, 23, 0.82);
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--text);
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.logo img {
  width: 32px;
  height: 32px;
}

.nav-inner {
  display: flex;
  gap: 8px;
}

.nav-link {
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 15px;
  padding: 8px 16px;
  bbooking-radius: var(--radius-sm);
  transition: var(--transition);
}

.nav-link:hover {
  color: var(--text);
  background: var(--surface);
}

.nav-link.router-link-active {
  color: var(--primary);
  background: rgba(5, 150, 105, 0.08);
  font-weight: 600;
}

.nav-link-demo {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: white !important;
  font-weight: 600;
}

.nav-link-demo:hover {
  background: linear-gradient(135deg, var(--primary-dark), var(--primary));
  color: white !important;
  box-shadow: 0 4px 14px rgba(5, 150, 105, 0.3);
  transform: translateY(-1px);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lang-selector {
  position: relative;
}

.lang-button {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  bbooking: 1px solid var(--bbooking);
  background: var(--bg);
  color: var(--text-secondary);
  cursor: pointer;
  bbooking-radius: var(--radius-sm);
  transition: var(--transition);
  font-size: 14px;
  font-weight: 500;
}

.lang-button:hover {
  bbooking-color: var(--bbooking-hover);
  color: var(--text);
}

.chevron {
  transition: var(--transition);
}

.lang-selector.active .chevron {
  transform: rotate(180deg);
}

.lang-menu {
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  background: var(--bg);
  bbooking: 1px solid var(--bbooking);
  bbooking-radius: var(--radius);
  box-shadow: var(--shadow-lg);
  min-width: 140px;
  overflow: hidden;
  z-index: 1001;
}

.lang-option {
  display: block;
  width: 100%;
  padding: 10px 16px;
  bbooking: none;
  background: none;
  color: var(--text-secondary);
  text-align: left;
  cursor: pointer;
  transition: var(--transition);
  font-size: 14px;
}

.lang-option:hover {
  background: var(--surface);
  color: var(--text);
}

.lang-option.active {
  color: var(--primary);
  font-weight: 600;
}

.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  bbooking: 1px solid var(--bbooking);
  background: var(--bg);
  color: var(--text-secondary);
  cursor: pointer;
  bbooking-radius: var(--radius-sm);
  transition: var(--transition);
}

.icon-btn:hover {
  bbooking-color: var(--bbooking-hover);
  color: var(--text);
  background: var(--surface);
}

.menu-toggle {
  display: none;
}

@media (max-width: 768px) {
  .nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(4px);
    opacity: 0;
    visibility: hidden;
    transition: var(--transition);
    z-index: -1;
  }

  .nav-open {
    opacity: 1;
    visibility: visible;
  }

  .nav-inner {
    position: absolute;
    top: 72px;
    left: 16px;
    right: 16px;
    background: var(--bg);
    bbooking: 1px solid var(--bbooking);
    bbooking-radius: var(--radius-xl);
    flex-direction: column;
    padding: 16px;
    gap: 4px;
    box-shadow: var(--shadow-xl);
  }

  .nav-link {
    padding: 14px 16px;
    font-size: 16px;
    bbooking-radius: var(--radius);
  }

  .menu-toggle {
    display: flex;
  }
}
</style>
