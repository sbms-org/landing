import { useI18n } from 'vue-i18n';
const { t } = useI18n();
const platforms = [
    {
        name: 'Android',
        variants: [
            { name: 'ARM64', endpoint: 'servicebook-arm64-v8a.apk' },
            { name: 'ARMv7', endpoint: 'servicebook-armeabi-v7a.apk' },
            { name: 'x86_64', endpoint: 'servicebook-x86_64.apk' }
        ],
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.523 15.3414c-.5665 0-1.0253-.4588-1.0253-1.0253s.4588-1.0253 1.0253-1.0253 1.0253.4588 1.0253 1.0253-.4588 1.0253-1.0253 1.0253zm-11.046 0c-.5665 0-1.0253-.4588-1.0253-1.0253s.4588-1.0253 1.0253-1.0253 1.0253.4588 1.0253 1.0253-.4588 1.0253-1.0253 1.0253zm11.405-6.539l1.994-3.467c.1094-.1896.0447-.4313-.1449-.5407-.1896-.1094-.4313-.0447-.5407.1449l-2.0187 3.5062c-.8038-.3735-1.7107-.5841-2.6637-.5841s-1.8599.2106-2.6637.5841L9.6558 5.8756c-.1094-.1896-.3511-.2543-.5407-.1449-.1896.1094-.2543.3511-.1449.5407l1.994 3.467c-3.156 1.3137-5.36 4.5441-5.36 8.226h16.7078c0-3.6819-2.204-6.9123-5.36-8.226z"/></svg>`
    }
];
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['download-badge-button']} */ ;
/** @type {__VLS_StyleScopedClasses['direct-download-section']} */ ;
/** @type {__VLS_StyleScopedClasses['platform-card']} */ ;
/** @type {__VLS_StyleScopedClasses['platform-header']} */ ;
/** @type {__VLS_StyleScopedClasses['download-button']} */ ;
/** @type {__VLS_StyleScopedClasses['download-title']} */ ;
/** @type {__VLS_StyleScopedClasses['download-subtitle']} */ ;
/** @type {__VLS_StyleScopedClasses['download-buttons-section']} */ ;
/** @type {__VLS_StyleScopedClasses['platforms-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['direct-download-section']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "download-page" },
});
/** @type {__VLS_StyleScopedClasses['download-page']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "download-hero" },
});
/** @type {__VLS_StyleScopedClasses['download-hero']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "container" },
});
/** @type {__VLS_StyleScopedClasses['container']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({
    ...{ class: "download-title" },
});
/** @type {__VLS_StyleScopedClasses['download-title']} */ ;
(__VLS_ctx.t('download.title'));
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "download-subtitle" },
});
/** @type {__VLS_StyleScopedClasses['download-subtitle']} */ ;
(__VLS_ctx.t('download.subtitle'));
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "download-buttons-section" },
});
/** @type {__VLS_StyleScopedClasses['download-buttons-section']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
    href: "https://play.google.com/store/apps/details?id=com.servicebook.app",
    target: "_blank",
    ...{ class: "download-badge-button" },
});
/** @type {__VLS_StyleScopedClasses['download-badge-button']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.img)({
    src: "/images/googleplay.png",
    alt: "Get it on Google Play",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "download-content" },
});
/** @type {__VLS_StyleScopedClasses['download-content']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "container" },
});
/** @type {__VLS_StyleScopedClasses['container']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "direct-download-section" },
});
/** @type {__VLS_StyleScopedClasses['direct-download-section']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
(__VLS_ctx.t('download.direct.title'));
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "direct-note" },
});
/** @type {__VLS_StyleScopedClasses['direct-note']} */ ;
(__VLS_ctx.t('download.direct.note'));
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "platforms-grid" },
});
/** @type {__VLS_StyleScopedClasses['platforms-grid']} */ ;
for (const [platform] of __VLS_vFor((__VLS_ctx.platforms))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        key: (platform.name),
        ...{ class: "platform-card" },
    });
    /** @type {__VLS_StyleScopedClasses['platform-card']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "platform-header" },
    });
    /** @type {__VLS_StyleScopedClasses['platform-header']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "platform-icon" },
    });
    __VLS_asFunctionalDirective(__VLS_directives.vHtml, {})(null, { ...__VLS_directiveBindingRestFields, value: (platform.icon) }, null, null);
    /** @type {__VLS_StyleScopedClasses['platform-icon']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
    (platform.name);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "platform-variants" },
    });
    /** @type {__VLS_StyleScopedClasses['platform-variants']} */ ;
    for (const [variant] of __VLS_vFor((platform.variants))) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
            key: (variant.endpoint),
            href: (`https://github.com/servicebook-org/servicebook/releases/download/${variant.endpoint}`),
            download: true,
            ...{ class: "download-button" },
        });
        /** @type {__VLS_StyleScopedClasses['download-button']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "currentColor",
        });
        __VLS_asFunctionalElement1(__VLS_intrinsics.path)({
            d: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z",
        });
        (variant.name);
        // @ts-ignore
        [t, t, t, t, platforms,];
    }
    // @ts-ignore
    [];
}
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
