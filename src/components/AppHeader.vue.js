import { ref, computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { availableLocales } from '../i18n';
const __VLS_props = defineProps();
const __VLS_emit = defineEmits();
const { locale, t } = useI18n();
const isMenuOpen = ref(false);
const isLangMenuOpen = ref(false);
const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value;
};
const toggleLangMenu = () => {
    isLangMenuOpen.value = !isLangMenuOpen.value;
};
const setLocale = (code) => {
    locale.value = code;
    localStorage.setItem('locale', code);
    isLangMenuOpen.value = false;
};
const logoSrc = computed(() => `/images/${isDark.value ? 'logo-dark' : 'logo'}.svg`);
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['header']} */ ;
/** @type {__VLS_StyleScopedClasses['logo']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
/** @type {__VLS_StyleScopedClasses['router-link-active']} */ ;
/** @type {__VLS_StyleScopedClasses['lang-button']} */ ;
/** @type {__VLS_StyleScopedClasses['lang-selector']} */ ;
/** @type {__VLS_StyleScopedClasses['chevron']} */ ;
/** @type {__VLS_StyleScopedClasses['lang-option']} */ ;
/** @type {__VLS_StyleScopedClasses['lang-option']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['theme-toggle']} */ ;
/** @type {__VLS_StyleScopedClasses['github-link']} */ ;
/** @type {__VLS_StyleScopedClasses['menu-toggle']} */ ;
/** @type {__VLS_StyleScopedClasses['nav']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
/** @type {__VLS_StyleScopedClasses['router-link-active']} */ ;
/** @type {__VLS_StyleScopedClasses['menu-toggle']} */ ;
/** @type {__VLS_StyleScopedClasses['header-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['lang-button']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
    ...{ class: "header" },
});
/** @type {__VLS_StyleScopedClasses['header']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "container" },
});
/** @type {__VLS_StyleScopedClasses['container']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "header-content" },
});
/** @type {__VLS_StyleScopedClasses['header-content']} */ ;
let __VLS_0;
/** @ts-ignore @type { | typeof __VLS_components.RouterLink | typeof __VLS_components.RouterLink} */
RouterLink;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    to: "/",
    ...{ class: "logo" },
}));
const __VLS_2 = __VLS_1({
    to: "/",
    ...{ class: "logo" },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
/** @type {__VLS_StyleScopedClasses['logo']} */ ;
const { default: __VLS_5 } = __VLS_3.slots;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: (__VLS_ctx.logoSrc),
    alt: "ServiceBook",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
// @ts-ignore
[logoSrc,];
var __VLS_3;
__VLS_asFunctionalElement1(__VLS_intrinsics.nav, __VLS_intrinsics.nav)({
    ...{ class: "nav" },
    ...{ class: ({ 'nav-open': __VLS_ctx.isMenuOpen }) },
});
/** @type {__VLS_StyleScopedClasses['nav']} */ ;
/** @type {__VLS_StyleScopedClasses['nav-open']} */ ;
let __VLS_6;
/** @ts-ignore @type { | typeof __VLS_components.RouterLink | typeof __VLS_components.RouterLink} */
RouterLink;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent1(__VLS_6, new __VLS_6({
    ...{ 'onClick': {} },
    to: "/",
    ...{ class: "nav-link" },
}));
const __VLS_8 = __VLS_7({
    ...{ 'onClick': {} },
    to: "/",
    ...{ class: "nav-link" },
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
let __VLS_11;
const __VLS_12 = {
    ...{ click: {} },
    onClick: (...[$event]) => {
        __VLS_ctx.isMenuOpen = false;
        // @ts-ignore
        [isMenuOpen, isMenuOpen,];
    },
};
/** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
const { default: __VLS_13 } = __VLS_9.slots;
(__VLS_ctx.t('nav.home'));
// @ts-ignore
[t,];
var __VLS_9;
var __VLS_10;
let __VLS_14;
/** @ts-ignore @type { | typeof __VLS_components.RouterLink | typeof __VLS_components.RouterLink} */
RouterLink;
// @ts-ignore
const __VLS_15 = __VLS_asFunctionalComponent1(__VLS_14, new __VLS_14({
    ...{ 'onClick': {} },
    to: "/download",
    ...{ class: "nav-link" },
}));
const __VLS_16 = __VLS_15({
    ...{ 'onClick': {} },
    to: "/download",
    ...{ class: "nav-link" },
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
let __VLS_19;
const __VLS_20 = {
    ...{ click: {} },
    onClick: (...[$event]) => {
        __VLS_ctx.isMenuOpen = false;
        // @ts-ignore
        [isMenuOpen,];
    },
};
/** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
const { default: __VLS_21 } = __VLS_17.slots;
(__VLS_ctx.t('nav.download'));
// @ts-ignore
[t,];
var __VLS_17;
var __VLS_18;
__VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.isMenuOpen = false;
            // @ts-ignore
            [isMenuOpen,];
        } },
    href: "https://docs.servicebook.bilsul.com",
    target: "_blank",
    ...{ class: "nav-link" },
});
/** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
(__VLS_ctx.t('nav.docs'));
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "header-actions" },
});
/** @type {__VLS_StyleScopedClasses['header-actions']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "lang-selector" },
    ...{ class: ({ 'active': __VLS_ctx.isLangMenuOpen }) },
});
/** @type {__VLS_StyleScopedClasses['lang-selector']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (__VLS_ctx.toggleLangMenu) },
    ...{ class: "lang-button" },
});
/** @type {__VLS_StyleScopedClasses['lang-button']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "currentColor",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.path)({
    d: "M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z",
});
(__VLS_ctx.availableLocales.find(l => l.code === __VLS_ctx.locale)?.name);
__VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    ...{ class: "chevron" },
});
/** @type {__VLS_StyleScopedClasses['chevron']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.path)({
    d: "M7 10l5 5 5-5z",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "lang-menu" },
});
__VLS_asFunctionalDirective(__VLS_directives.vShow, {})(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.isLangMenuOpen) }, null, null);
/** @type {__VLS_StyleScopedClasses['lang-menu']} */ ;
for (const [lang] of __VLS_vFor((__VLS_ctx.availableLocales))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.setLocale(lang.code);
                // @ts-ignore
                [t, isLangMenuOpen, isLangMenuOpen, toggleLangMenu, availableLocales, availableLocales, locale, setLocale,];
            } },
        key: (lang.code),
        ...{ class: "lang-option" },
        ...{ class: ({ 'active': __VLS_ctx.locale === lang.code }) },
    });
    /** @type {__VLS_StyleScopedClasses['lang-option']} */ ;
    /** @type {__VLS_StyleScopedClasses['active']} */ ;
    (lang.name);
    // @ts-ignore
    [locale,];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.$emit('toggleTheme');
            // @ts-ignore
            [$emit,];
        } },
    ...{ class: "theme-toggle" },
});
/** @type {__VLS_StyleScopedClasses['theme-toggle']} */ ;
if (!__VLS_ctx.isDark) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "currentColor",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.path)({
        d: "M12 2.25l2.25 2.25-2.25 2.25L9.75 4.5 12 2.25zm0 4.5c3.15 0 5.7 2.55 5.7 5.7s-2.55 5.7-5.7 5.7-5.7-2.55-5.7-5.7 2.55-5.7 5.7-5.7zM21 11.25h-3v1.5h3v-1.5zm-15 0H3v1.5h3v-1.5zm13.5 7.5l-1.5-1.5-1.5 1.5 1.5 1.5 1.5-1.5zm-12 0L6 17.25 4.5 18.75 6 20.25 7.5 18.75zm12-12L19.5 5.25 18 3.75 16.5 5.25 18 6.75zm-12 0L7.5 5.25 6 3.75 4.5 5.25 6 6.75zM12 21.75l-2.25-2.25L12 17.25l2.25 2.25L12 21.75z",
    });
}
else {
    __VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "currentColor",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.path)({
        d: "M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-5.52-4.48-10-10-10z",
    });
}
__VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
    href: "https://github.com/servicebook-org",
    target: "_blank",
    ...{ class: "github-link" },
});
/** @type {__VLS_StyleScopedClasses['github-link']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "currentColor",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.path)({
    d: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492 .997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (__VLS_ctx.toggleMenu) },
    ...{ class: "menu-toggle" },
});
/** @type {__VLS_StyleScopedClasses['menu-toggle']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
// @ts-ignore
[isDark, toggleMenu,];
const __VLS_export = (await import('vue')).defineComponent({
    __typeEmits: {},
    __typeProps: {},
});
export default {};
