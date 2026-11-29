import { createI18n } from 'vue-i18n';
import en from './locales/en.json';
import am from './locales/am.json';
const messages = {
    en,
    am
};
export const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages
});
export const availableLocales = [
    { code: 'en', name: 'English' },
    { code: 'am', name: 'አማርኛ' }
];
