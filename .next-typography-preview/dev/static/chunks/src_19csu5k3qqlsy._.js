(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/about-video.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AboutVideo",
    ()=>AboutVideo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function AboutVideo() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "a4939b1be64625a5303932776458dfd6289d646e665d2d1f75febb72f571df11") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "a4939b1be64625a5303932776458dfd6289d646e665d2d1f75febb72f571df11";
    }
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "AboutVideo[useEffect()]": ()=>{
                const video = videoRef.current;
                if (!video) {
                    return;
                }
                let inView = false;
                let sourceAttached = false;
                const syncPlayback = {
                    "AboutVideo[useEffect() > syncPlayback]": ()=>{
                        if (inView && !document.hidden) {
                            if (!sourceAttached) {
                                const source = video.querySelector("source[data-src]");
                                if (source instanceof HTMLSourceElement) {
                                    source.src = source.dataset.src ?? "";
                                    video.load();
                                    sourceAttached = true;
                                }
                            }
                            video.play().catch(_AboutVideoUseEffectSyncPlaybackAnonymous);
                        } else {
                            video.pause();
                        }
                    }
                }["AboutVideo[useEffect() > syncPlayback]"];
                const observer = new IntersectionObserver((t2)=>{
                    const [entry] = t2;
                    inView = entry.isIntersecting && entry.intersectionRatio >= 0.25;
                    syncPlayback();
                }, {
                    threshold: [
                        0,
                        0.25
                    ]
                });
                observer.observe(video);
                document.addEventListener("visibilitychange", syncPlayback);
                return ()=>{
                    observer.disconnect();
                    document.removeEventListener("visibilitychange", syncPlayback);
                    video.pause();
                };
            }
        })["AboutVideo[useEffect()]"];
        t1 = [];
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "about-film-player",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                ref: videoRef,
                muted: true,
                loop: true,
                playsInline: true,
                preload: "none",
                "aria-label": "EBA anniversary film",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                        "data-src": "/videos/eba-anniversary.mp4",
                        type: "video/mp4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about-video.tsx",
                        lineNumber: 68,
                        columnNumber: 160
                    }, this),
                    "Your browser does not support video playback."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about-video.tsx",
                lineNumber: 68,
                columnNumber: 45
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/about-video.tsx",
            lineNumber: 68,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
            className: "about-film",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "about-film-label",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about-video.tsx",
                                    lineNumber: 75,
                                    columnNumber: 92
                                }, this),
                                " THE EBA STORY"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about-video.tsx",
                            lineNumber: 75,
                            columnNumber: 57
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "about-film-caption",
                            children: "People. Purpose. Possibilities."
                        }, void 0, false, {
                            fileName: "[project]/src/components/about-video.tsx",
                            lineNumber: 75,
                            columnNumber: 140
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about-video.tsx",
                    lineNumber: 75,
                    columnNumber: 45
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/about-video.tsx",
            lineNumber: 75,
            columnNumber: 10
        }, this);
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    return t3;
}
_s(AboutVideo, "PdMsmLAy5JKU3vCrhAlqGYQfKuA=");
_c = AboutVideo;
function _AboutVideoUseEffectSyncPlaybackAnonymous() {}
var _c;
__turbopack_context__.k.register(_c, "AboutVideo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/home-interactions.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AfricaMap",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2d$interactions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AfricaMap"],
    "Counters",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2d$interactions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Counters"],
    "Entrance",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$motion$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Entrance"],
    "HeroVideo",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2d$interactions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["HeroVideo"],
    "Newsletter",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Newsletter"],
    "ReferenceImage",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2d$interactions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ReferenceImage"],
    "Reveal",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$motion$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Reveal"],
    "SectorCard",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2d$interactions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["SectorCard"],
    "SectorHeading",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2d$interactions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["SectorHeading"],
    "Testimonials",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2d$interactions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Testimonials"],
    "TypedHeadline",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2d$interactions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TypedHeadline"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2d$interactions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/home-interactions.tsx [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$motion$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shared/motion.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/newsletter.tsx [app-client] (ecmascript)");
}),
"[project]/src/components/home-interactions.tsx [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AfricaMap",
    ()=>AfricaMap,
    "Counters",
    ()=>Counters,
    "HeroVideo",
    ()=>HeroVideo,
    "ReferenceImage",
    ()=>ReferenceImage,
    "SectorCard",
    ()=>SectorCard,
    "SectorHeading",
    ()=>SectorHeading,
    "Testimonials",
    ()=>Testimonials,
    "TypedHeadline",
    ()=>TypedHeadline
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/testimonials.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.mjs [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pause.mjs [app-client] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$africa$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/africa.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2d$images$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/site-images.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$motion$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shared/motion.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$newsletter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/newsletter.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
function SectorHeading() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(7);
    if ($[0] !== "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4") {
        for(let $i = 0; $i < 7; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4";
    }
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const t0 = reduce ? false : "hidden";
    const t1 = reduce ? "visible" : "hidden";
    let t2;
    let t3;
    let t4;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            once: false,
            amount: 0.5
        };
        t3 = {
            staggerChildren: 0.22
        };
        t4 = [
            "Different worlds.",
            "Real relevance."
        ].map(_SectorHeadingAnonymous);
        $[1] = t2;
        $[2] = t3;
        $[3] = t4;
    } else {
        t2 = $[1];
        t3 = $[2];
        t4 = $[3];
    }
    let t5;
    if ($[4] !== t0 || $[5] !== t1) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].h2, {
            className: "sector-animated-heading",
            initial: t0,
            animate: t1,
            whileInView: "visible",
            viewport: t2,
            transition: t3,
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 45,
            columnNumber: 10
        }, this);
        $[4] = t0;
        $[5] = t1;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    return t5;
}
_s(SectorHeading, "VqoxUmuj54Zl2QZdC/zIZVdX+nY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = SectorHeading;
function _SectorHeadingAnonymous(line) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "sector-heading-line",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
            variants: {
                hidden: {
                    y: "110%",
                    opacity: 0
                },
                visible: {
                    y: "0%",
                    opacity: 1
                }
            },
            transition: {
                duration: 0.85,
                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            },
            children: line
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 55,
            columnNumber: 59
        }, this)
    }, line, false, {
        fileName: "[project]/src/components/home-interactions.tsx",
        lineNumber: 55,
        columnNumber: 10
    }, this);
}
function SectorCard(t0) {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(15);
    if ($[0] !== "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4") {
        for(let $i = 0; $i < 15; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4";
    }
    const { children, index } = t0;
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    let t1;
    if ($[1] !== reduce) {
        t1 = reduce ? false : {
            opacity: 0,
            y: 65,
            scale: 0.96
        };
        $[1] = reduce;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== reduce) {
        t2 = reduce ? {
            opacity: 1,
            y: 0,
            scale: 1
        } : {
            opacity: 0,
            y: 65,
            scale: 0.96
        };
        $[3] = reduce;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    let t4;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = {
            opacity: 1,
            y: 0,
            scale: 1
        };
        t4 = {
            once: false,
            amount: 0.18
        };
        $[5] = t3;
        $[6] = t4;
    } else {
        t3 = $[5];
        t4 = $[6];
    }
    const t5 = index % 2 * 0.18;
    let t6;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = [
            0.22,
            1,
            0.36,
            1
        ];
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    let t7;
    if ($[8] !== t5) {
        t7 = {
            duration: 0.8,
            delay: t5,
            ease: t6
        };
        $[8] = t5;
        $[9] = t7;
    } else {
        t7 = $[9];
    }
    let t8;
    if ($[10] !== children || $[11] !== t1 || $[12] !== t2 || $[13] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].article, {
            className: "sector-card",
            initial: t1,
            animate: t2,
            whileInView: t3,
            viewport: t4,
            transition: t7,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 150,
            columnNumber: 10
        }, this);
        $[10] = children;
        $[11] = t1;
        $[12] = t2;
        $[13] = t7;
        $[14] = t8;
    } else {
        t8 = $[14];
    }
    return t8;
}
_s1(SectorCard, "VqoxUmuj54Zl2QZdC/zIZVdX+nY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c1 = SectorCard;
function ReferenceImage(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(15);
    if ($[0] !== "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4") {
        for(let $i = 0; $i < 15; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4";
    }
    const { x, y, w, h, label, className: t1 } = t0;
    const className = t1 === undefined ? "" : t1;
    let t2;
    if ($[1] !== x || $[2] !== y) {
        t2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$site$2d$images$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSourceImage"])("home", x, y);
        $[1] = x;
        $[2] = y;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    const asset = t2;
    const t3 = `reference-image ${className}`;
    const t4 = `${w}/${h}`;
    let t5;
    if ($[4] !== t4) {
        t5 = {
            aspectRatio: t4
        };
        $[4] = t4;
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    const t6 = w < 30 ? "90px" : "(max-width: 760px) 100vw, 50vw";
    let t7;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = {
            objectFit: "cover"
        };
        $[6] = t7;
    } else {
        t7 = $[6];
    }
    let t8;
    if ($[7] !== asset.src || $[8] !== label || $[9] !== t6) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
            src: asset.src,
            alt: label,
            fill: true,
            sizes: t6,
            style: t7
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 212,
            columnNumber: 10
        }, this);
        $[7] = asset.src;
        $[8] = label;
        $[9] = t6;
        $[10] = t8;
    } else {
        t8 = $[10];
    }
    let t9;
    if ($[11] !== t3 || $[12] !== t5 || $[13] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            style: t5,
            children: t8
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 222,
            columnNumber: 10
        }, this);
        $[11] = t3;
        $[12] = t5;
        $[13] = t8;
        $[14] = t9;
    } else {
        t9 = $[14];
    }
    return t9;
}
_c2 = ReferenceImage;
function TypedHeadline() {
    _s2();
    const phrases = [
        "They make Impact !!!",
        "They shape the Future.",
        "They move the World."
    ];
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(phrases[0]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TypedHeadline.useEffect": ()=>{
            if (reduce) return;
            let index = 0, length = phrases[0].length, deleting = false;
            let timer;
            const tick = {
                "TypedHeadline.useEffect.tick": ()=>{
                    const phrase = phrases[index];
                    if (!deleting && length === phrase.length) {
                        deleting = true;
                        timer = setTimeout(tick, 2600);
                        return;
                    }
                    if (deleting && length === 0) {
                        deleting = false;
                        index = (index + 1) % phrases.length;
                    }
                    length += deleting ? -1 : 1;
                    setText(phrases[index].slice(0, length));
                    timer = setTimeout(tick, deleting ? 42 : 85);
                }
            }["TypedHeadline.useEffect.tick"];
            timer = setTimeout(tick, 2600);
            return ({
                "TypedHeadline.useEffect": ()=>clearTimeout(timer)
            })["TypedHeadline.useEffect"];
        // The phrase list is intentionally fixed for the lifetime of this component.
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["TypedHeadline.useEffect"], [
        reduce
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "typed-line",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                children: [
                    text,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "typing-cursor",
                        children: "|"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home-interactions.tsx",
                        lineNumber: 262,
                        columnNumber: 70
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home-interactions.tsx",
                lineNumber: 262,
                columnNumber: 39
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: "They make impact. They shape the future. They move the world."
            }, void 0, false, {
                fileName: "[project]/src/components/home-interactions.tsx",
                lineNumber: 262,
                columnNumber: 117
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home-interactions.tsx",
        lineNumber: 262,
        columnNumber: 10
    }, this);
}
_s2(TypedHeadline, "K4MHtUWPfjdchWnFWfxBuL1VXOM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c3 = TypedHeadline;
function Counter(t0) {
    _s3();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(17);
    if ($[0] !== "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4") {
        for(let $i = 0; $i < 17; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4";
    }
    const { target, label, suffix } = t0;
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    let t1;
    let t2;
    if ($[1] !== reduce || $[2] !== target) {
        t1 = ({
            "Counter[useEffect()]": ()=>{
                let frame = 0;
                const observer = new IntersectionObserver((t3)=>{
                    const [entry] = t3;
                    cancelAnimationFrame(frame);
                    if (!entry.isIntersecting) {
                        setValue(0);
                        return;
                    }
                    const start = performance.now();
                    const update = {
                        "Counter[useEffect() > <anonymous> > update]": (time)=>{
                            const progress = reduce ? 1 : Math.min((time - start) / 4200, 1);
                            setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
                            if (progress < 1) {
                                frame = requestAnimationFrame(update);
                            }
                        }
                    }["Counter[useEffect() > <anonymous> > update]"];
                    frame = requestAnimationFrame(update);
                }, {
                    threshold: 0.45
                });
                if (ref.current) {
                    observer.observe(ref.current);
                }
                return ()=>{
                    observer.disconnect();
                    cancelAnimationFrame(frame);
                };
            }
        })["Counter[useEffect()]"];
        t2 = [
            target,
            reduce
        ];
        $[1] = reduce;
        $[2] = target;
        $[3] = t1;
        $[4] = t2;
    } else {
        t1 = $[3];
        t2 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let t3;
    if ($[5] !== suffix || $[6] !== value) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
            "aria-hidden": "true",
            children: [
                value,
                suffix
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 328,
            columnNumber: 10
        }, this);
        $[5] = suffix;
        $[6] = value;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== suffix || $[9] !== target) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "sr-only",
            children: [
                target,
                suffix
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 337,
            columnNumber: 10
        }, this);
        $[8] = suffix;
        $[9] = target;
        $[10] = t4;
    } else {
        t4 = $[10];
    }
    let t5;
    if ($[11] !== label) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 346,
            columnNumber: 10
        }, this);
        $[11] = label;
        $[12] = t5;
    } else {
        t5 = $[12];
    }
    let t6;
    if ($[13] !== t3 || $[14] !== t4 || $[15] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: ref,
            className: "stat",
            children: [
                t3,
                t4,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 354,
            columnNumber: 10
        }, this);
        $[13] = t3;
        $[14] = t4;
        $[15] = t5;
        $[16] = t6;
    } else {
        t6 = $[16];
    }
    return t6;
}
_s3(Counter, "84dxNGk92CI6zk00iGl4spWAXB0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c4 = Counter;
function Counters() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "stats",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Counter, {
                    target: 50,
                    suffix: "+",
                    label: "Successful Projects"
                }, void 0, false, {
                    fileName: "[project]/src/components/home-interactions.tsx",
                    lineNumber: 374,
                    columnNumber: 33
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Counter, {
                    target: 10,
                    suffix: "+",
                    label: "Industries Served"
                }, void 0, false, {
                    fileName: "[project]/src/components/home-interactions.tsx",
                    lineNumber: 374,
                    columnNumber: 95
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Counter, {
                    target: 10,
                    suffix: "+",
                    label: "Years in Africa and beyond"
                }, void 0, false, {
                    fileName: "[project]/src/components/home-interactions.tsx",
                    lineNumber: 374,
                    columnNumber: 155
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Counter, {
                    target: 5,
                    suffix: "+",
                    label: "Global Brand Markets"
                }, void 0, false, {
                    fileName: "[project]/src/components/home-interactions.tsx",
                    lineNumber: 374,
                    columnNumber: 224
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 374,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c5 = Counters;
function HeroVideo(t0) {
    _s4();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(17);
    if ($[0] !== "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4") {
        for(let $i = 0; $i < 17; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4";
    }
    const { src: t1 } = t0;
    const src = t1 === undefined ? "/videos/hero.mp4" : t1;
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    let t2;
    let t3;
    if ($[1] !== reduce) {
        t2 = ({
            "HeroVideo[useEffect()]": ()=>{
                const video = ref.current;
                if (!video) {
                    return;
                }
                let sourceAttached = false;
                const startPlayback = {
                    "HeroVideo[useEffect() > startPlayback]": ()=>{
                        if (reduce || document.hidden) {
                            video.pause();
                            return;
                        }
                        if (!sourceAttached) {
                            const source = video.querySelector("source[data-src]");
                            if (source instanceof HTMLSourceElement) {
                                source.src = source.dataset.src ?? "";
                                video.load();
                                sourceAttached = true;
                            }
                        }
                        video.play().catch(_HeroVideoUseEffectStartPlaybackAnonymous);
                    }
                }["HeroVideo[useEffect() > startPlayback]"];
                const observer = new IntersectionObserver((t4)=>{
                    const [entry] = t4;
                    if (entry.isIntersecting) {
                        startPlayback();
                    } else {
                        video.pause();
                    }
                });
                observer.observe(video);
                document.addEventListener("visibilitychange", startPlayback);
                return ()=>{
                    observer.disconnect();
                    document.removeEventListener("visibilitychange", startPlayback);
                    video.pause();
                };
            }
        })["HeroVideo[useEffect()]"];
        t3 = [
            reduce
        ];
        $[1] = reduce;
        $[2] = t2;
        $[3] = t3;
    } else {
        t2 = $[2];
        t3 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    let t4;
    let t5;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = ({
            "HeroVideo[<video>.onPlay]": ()=>setPaused(false)
        })["HeroVideo[<video>.onPlay]"];
        t5 = ({
            "HeroVideo[<video>.onPause]": ()=>setPaused(true)
        })["HeroVideo[<video>.onPause]"];
        $[4] = t4;
        $[5] = t5;
    } else {
        t4 = $[4];
        t5 = $[5];
    }
    let t6;
    if ($[6] !== src) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
            ref: ref,
            className: "hero-video",
            autoPlay: true,
            muted: true,
            loop: true,
            playsInline: true,
            preload: "none",
            onPlay: t4,
            onPause: t5,
            "aria-label": "EBA brand film",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                "data-src": src,
                type: "video/mp4"
            }, void 0, false, {
                fileName: "[project]/src/components/home-interactions.tsx",
                lineNumber: 466,
                columnNumber: 178
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 466,
            columnNumber: 10
        }, this);
        $[6] = src;
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    const t7 = paused ? "Play background video" : "Pause background video";
    let t8;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = ({
            "HeroVideo[<button>.onClick]": ()=>{
                const video_0 = ref.current;
                if (!video_0) {
                    return;
                }
                if (video_0.paused) {
                    video_0.play();
                    setPaused(false);
                } else {
                    video_0.pause();
                    setPaused(true);
                }
            }
        })["HeroVideo[<button>.onClick]"];
        $[8] = t8;
    } else {
        t8 = $[8];
    }
    let t9;
    if ($[9] !== paused) {
        t9 = paused ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
            size: 15
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 496,
            columnNumber: 19
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {
            size: 15
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 496,
            columnNumber: 40
        }, this);
        $[9] = paused;
        $[10] = t9;
    } else {
        t9 = $[10];
    }
    let t10;
    if ($[11] !== t7 || $[12] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "video-control",
            "aria-label": t7,
            onClick: t8,
            children: t9
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 504,
            columnNumber: 11
        }, this);
        $[11] = t7;
        $[12] = t9;
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    let t11;
    if ($[14] !== t10 || $[15] !== t6) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t6,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 513,
            columnNumber: 11
        }, this);
        $[14] = t10;
        $[15] = t6;
        $[16] = t11;
    } else {
        t11 = $[16];
    }
    return t11;
}
_s4(HeroVideo, "MsuLehd3txHL5TKrBOsPv2vgevA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c6 = HeroVideo;
function _HeroVideoUseEffectStartPlaybackAnonymous() {}
function pathFor(type, coordinates) {
    const polygons = type === "Polygon" ? [
        coordinates
    ] : coordinates;
    return polygons.map((polygon)=>polygon.map((ring)=>ring.map(([lon, lat], i)=>`${i ? "L" : "M"}${((lon + 20) * 5.25).toFixed(1)},${((39 - lat) * 5.25).toFixed(1)}`).join(" ") + "Z").join(" ")).join(" ");
}
function AfricaMap() {
    _s5();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(12);
    if ($[0] !== "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4") {
        for(let $i = 0; $i < 12; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4";
    }
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("Nigeria");
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "map-badge",
            children: "Original footprint"
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 539,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] !== active) {
        t1 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$africa$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map({
            "AfricaMap[africa.map()]": (feature, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: pathFor(feature.geometry.type, feature.geometry.coordinates),
                    fill: feature.properties.name === active ? "#FFC107" : [
                        "#666343",
                        "#7d6b43",
                        "#8b7449",
                        "#4e5740",
                        "#a18a55",
                        "#5d6549"
                    ][i % 6],
                    stroke: "#30382e",
                    strokeWidth: "1.3",
                    tabIndex: 0,
                    role: "button",
                    "aria-label": feature.properties.name,
                    onMouseEnter: {
                        "AfricaMap[africa.map() > <path>.onMouseEnter]": ()=>setActive(feature.properties.name)
                    }["AfricaMap[africa.map() > <path>.onMouseEnter]"],
                    onFocus: {
                        "AfricaMap[africa.map() > <path>.onFocus]": ()=>setActive(feature.properties.name)
                    }["AfricaMap[africa.map() > <path>.onFocus]"],
                    onClick: {
                        "AfricaMap[africa.map() > <path>.onClick]": ()=>setActive(feature.properties.name)
                    }["AfricaMap[africa.map() > <path>.onClick]"],
                    onKeyDown: {
                        "AfricaMap[africa.map() > <path>.onKeyDown]": (e)=>{
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setActive(feature.properties.name);
                            }
                        }
                    }["AfricaMap[africa.map() > <path>.onKeyDown]"],
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                        children: feature.properties.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/home-interactions.tsx",
                        lineNumber: 560,
                        columnNumber: 56
                    }, this)
                }, feature.properties.name, false, {
                    fileName: "[project]/src/components/home-interactions.tsx",
                    lineNumber: 547,
                    columnNumber: 50
                }, this)
        }["AfricaMap[africa.map()]"]);
        $[2] = active;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    let t2;
    if ($[4] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 415 405",
            role: "group",
            "aria-label": "Interactive map of Africa. Focus a country to see its name.",
            children: t1
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 569,
            columnNumber: 10
        }, this);
        $[4] = t1;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    let t3;
    if ($[6] !== active) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("output", {
            className: "map-tooltip",
            "aria-live": "polite",
            children: active
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 577,
            columnNumber: 10
        }, this);
        $[6] = active;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "map-caption",
            children: [
                "A continent of possibility.",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                    fileName: "[project]/src/components/home-interactions.tsx",
                    lineNumber: 585,
                    columnNumber: 64
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                    children: "Across the continent."
                }, void 0, false, {
                    fileName: "[project]/src/components/home-interactions.tsx",
                    lineNumber: 585,
                    columnNumber: 70
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 585,
            columnNumber: 10
        }, this);
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] !== t2 || $[10] !== t3) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "map-wrap",
            children: [
                t0,
                t2,
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 592,
            columnNumber: 10
        }, this);
        $[9] = t2;
        $[10] = t3;
        $[11] = t5;
    } else {
        t5 = $[11];
    }
    return t5;
}
_s5(AfricaMap, "lcQfT+31Ydb2IvR21gLPJcy7TQI=");
_c7 = AfricaMap;
function Testimonials() {
    _s6();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(34);
    if ($[0] !== "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4") {
        for(let $i = 0; $i < 34; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6b42252d3b5221c630a6dae38706411ca6adbfd8421a49fb7ff7923e3961f5e4";
    }
    const [index, setIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    let t0;
    let t1;
    if ($[1] !== paused || $[2] !== reduce) {
        t0 = ({
            "Testimonials[useEffect()]": ()=>{
                if (paused || reduce) {
                    return;
                }
                const timer = setInterval({
                    "Testimonials[useEffect() > setInterval()]": ()=>setIndex(_TestimonialsUseEffectSetIntervalSetIndex)
                }["Testimonials[useEffect() > setInterval()]"], 10000);
                return ()=>clearInterval(timer);
            }
        })["Testimonials[useEffect()]"];
        t1 = [
            paused,
            reduce
        ];
        $[1] = paused;
        $[2] = reduce;
        $[3] = t0;
        $[4] = t1;
    } else {
        t0 = $[3];
        t1 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    let t3;
    let t4;
    let t5;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = ({
            "Testimonials[<section>.onMouseEnter]": ()=>setPaused(true)
        })["Testimonials[<section>.onMouseEnter]"];
        t3 = ({
            "Testimonials[<section>.onMouseLeave]": ()=>setPaused(false)
        })["Testimonials[<section>.onMouseLeave]"];
        t4 = ({
            "Testimonials[<section>.onFocusCapture]": ()=>setPaused(true)
        })["Testimonials[<section>.onFocusCapture]"];
        t5 = ({
            "Testimonials[<section>.onBlurCapture]": (e)=>{
                if (!e.currentTarget.contains(e.relatedTarget)) {
                    setPaused(false);
                }
            }
        })["Testimonials[<section>.onBlurCapture]"];
        $[5] = t2;
        $[6] = t3;
        $[7] = t4;
        $[8] = t5;
    } else {
        t2 = $[5];
        t3 = $[6];
        t4 = $[7];
        t5 = $[8];
    }
    let t6;
    let t7;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            "aria-label": "Previous testimonial",
            onClick: {
                "Testimonials[<button>.onClick]": ()=>setIndex(_TestimonialsButtonOnClickSetIndex)
            }["Testimonials[<button>.onClick]"],
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {}, void 0, false, {
                fileName: "[project]/src/components/home-interactions.tsx",
                lineNumber: 672,
                columnNumber: 42
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 670,
            columnNumber: 10
        }, this);
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            children: "What Our Clients Say About Us"
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 673,
            columnNumber: 10
        }, this);
        $[9] = t6;
        $[10] = t7;
    } else {
        t6 = $[9];
        t7 = $[10];
    }
    let t8;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "testimonial-heading",
            children: [
                t6,
                t7,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    "aria-label": "Next testimonial",
                    onClick: {
                        "Testimonials[<button>.onClick]": ()=>setIndex(_TestimonialsButtonOnClickSetIndex2)
                    }["Testimonials[<button>.onClick]"],
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {}, void 0, false, {
                        fileName: "[project]/src/components/home-interactions.tsx",
                        lineNumber: 684,
                        columnNumber: 44
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home-interactions.tsx",
                    lineNumber: 682,
                    columnNumber: 55
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 682,
            columnNumber: 10
        }, this);
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    let t9;
    if ($[12] !== index) {
        t9 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].map({
            "Testimonials[testimonials.map()]": (_, i_2)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: i_2 === index ? "active" : "",
                    "aria-label": `Show testimonial ${i_2 + 1}`,
                    "aria-current": i_2 === index ? "true" : undefined,
                    onClick: {
                        "Testimonials[testimonials.map() > <button>.onClick]": ()=>setIndex(i_2)
                    }["Testimonials[testimonials.map() > <button>.onClick]"]
                }, i_2, false, {
                    fileName: "[project]/src/components/home-interactions.tsx",
                    lineNumber: 692,
                    columnNumber: 55
                }, this)
        }["Testimonials[testimonials.map()]"]);
        $[12] = index;
        $[13] = t9;
    } else {
        t9 = $[13];
    }
    let t10;
    if ($[14] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "carousel-dots",
            children: t9
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 703,
            columnNumber: 11
        }, this);
        $[14] = t9;
        $[15] = t10;
    } else {
        t10 = $[15];
    }
    let t11;
    if ($[16] !== reduce) {
        t11 = reduce ? false : {
            opacity: 0,
            x: 100
        };
        $[16] = reduce;
        $[17] = t11;
    } else {
        t11 = $[17];
    }
    let t12;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = {
            opacity: 1,
            x: 0
        };
        $[18] = t12;
    } else {
        t12 = $[18];
    }
    let t13;
    if ($[19] !== reduce) {
        t13 = reduce ? undefined : {
            opacity: 0,
            x: -100
        };
        $[19] = reduce;
        $[20] = t13;
    } else {
        t13 = $[20];
    }
    let t14;
    let t15;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = {
            duration: 0.4
        };
        t15 = [
            -1,
            0,
            1
        ];
        $[21] = t14;
        $[22] = t15;
    } else {
        t14 = $[21];
        t15 = $[22];
    }
    let t16;
    if ($[23] !== index || $[24] !== reduce) {
        t16 = t15.map({
            "Testimonials[(anonymous)()]": (offset)=>{
                const item = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"][(index + offset + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].length) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].length];
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].article, {
                    initial: reduce ? false : {
                        opacity: 0,
                        y: 95,
                        rotate: (offset || 1) * 10,
                        scale: 0.72
                    },
                    animate: reduce ? {
                        opacity: 1,
                        y: 0,
                        rotate: 0,
                        scale: 1
                    } : {
                        opacity: 0,
                        y: 95,
                        rotate: (offset || 1) * 10,
                        scale: 0.72
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0,
                        rotate: 0,
                        scale: 1
                    },
                    viewport: {
                        once: false,
                        amount: 0.15
                    },
                    transition: {
                        type: "spring",
                        stiffness: 85,
                        damping: 15,
                        delay: (offset + 1) * 0.17
                    },
                    className: `testimonial-card card-position-${offset + 1}`,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "testimonial-inner",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "avatar",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: item.portrait,
                                    alt: item.name,
                                    fill: true,
                                    sizes: "90px",
                                    style: {
                                        objectFit: "cover",
                                        objectPosition: "center 25%"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home-interactions.tsx",
                                    lineNumber: 787,
                                    columnNumber: 130
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home-interactions.tsx",
                                lineNumber: 787,
                                columnNumber: 106
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: item.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/home-interactions.tsx",
                                lineNumber: 790,
                                columnNumber: 26
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: item.role
                            }, void 0, false, {
                                fileName: "[project]/src/components/home-interactions.tsx",
                                lineNumber: 790,
                                columnNumber: 46
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "quote-mark",
                                "aria-hidden": "true",
                                children: "“"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home-interactions.tsx",
                                lineNumber: 790,
                                columnNumber: 70
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: item.text
                            }, void 0, false, {
                                fileName: "[project]/src/components/home-interactions.tsx",
                                lineNumber: 790,
                                columnNumber: 126
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home-interactions.tsx",
                        lineNumber: 787,
                        columnNumber: 71
                    }, this)
                }, `${index}-${offset}`, false, {
                    fileName: "[project]/src/components/home-interactions.tsx",
                    lineNumber: 759,
                    columnNumber: 16
                }, this);
            }
        }["Testimonials[(anonymous)()]"]);
        $[23] = index;
        $[24] = reduce;
        $[25] = t16;
    } else {
        t16 = $[25];
    }
    let t17;
    if ($[26] !== index || $[27] !== t11 || $[28] !== t13 || $[29] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
            mode: "wait",
            initial: false,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                className: "testimonial-cards",
                initial: t11,
                animate: t12,
                exit: t13,
                transition: t14,
                children: t16
            }, index, false, {
                fileName: "[project]/src/components/home-interactions.tsx",
                lineNumber: 801,
                columnNumber: 56
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 801,
            columnNumber: 11
        }, this);
        $[26] = index;
        $[27] = t11;
        $[28] = t13;
        $[29] = t16;
        $[30] = t17;
    } else {
        t17 = $[30];
    }
    let t18;
    if ($[31] !== t10 || $[32] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "testimonials section-shell",
            "aria-label": "Client testimonials",
            onMouseEnter: t2,
            onMouseLeave: t3,
            onFocusCapture: t4,
            onBlurCapture: t5,
            children: [
                t8,
                t10,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home-interactions.tsx",
            lineNumber: 812,
            columnNumber: 11
        }, this);
        $[31] = t10;
        $[32] = t17;
        $[33] = t18;
    } else {
        t18 = $[33];
    }
    return t18;
}
_s6(Testimonials, "oWugXYs9rpZA6OA6MPqO3lk50rI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c8 = Testimonials;
function _TestimonialsButtonOnClickSetIndex2(i_1) {
    return (i_1 + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].length;
}
function _TestimonialsButtonOnClickSetIndex(i_0) {
    return (i_0 + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].length - 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].length;
}
function _TestimonialsUseEffectSetIntervalSetIndex(i) {
    return (i + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].length;
}
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "SectorHeading");
__turbopack_context__.k.register(_c1, "SectorCard");
__turbopack_context__.k.register(_c2, "ReferenceImage");
__turbopack_context__.k.register(_c3, "TypedHeadline");
__turbopack_context__.k.register(_c4, "Counter");
__turbopack_context__.k.register(_c5, "Counters");
__turbopack_context__.k.register(_c6, "HeroVideo");
__turbopack_context__.k.register(_c7, "AfricaMap");
__turbopack_context__.k.register(_c8, "Testimonials");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/portfolio-map.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PortfolioMap",
    ()=>PortfolioMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$earth$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/earth.mjs [app-client] (ecmascript) <export default as Globe2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.mjs [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minus.mjs [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$world$2d$map$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/world-map.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$global$2d$footprint$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/global-footprint.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/testimonials.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
function PortfolioMap() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(111);
    if ($[0] !== "e17a1f31761045c47558e7018b49613cf998e325a20c9b7e6c82e62bcd8d583f") {
        for(let $i = 0; $i < 111; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "e17a1f31761045c47558e7018b49613cf998e325a20c9b7e6c82e62bcd8d583f";
    }
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("nigeria");
    const [voice, setVoice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [zoom, setZoom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const testimonial = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"][voice];
    let t0;
    let t1;
    let t10;
    let t11;
    let t12;
    let t13;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[1] !== active || $[2] !== testimonial.name || $[3] !== testimonial.role || $[4] !== testimonial.text || $[5] !== voice || $[6] !== zoom) {
        let t14;
        if ($[21] !== active) {
            t14 = ({
                "PortfolioMap[globalFootprint.find()]": (item)=>item.id === active
            })["PortfolioMap[globalFootprint.find()]"];
            $[21] = active;
            $[22] = t14;
        } else {
            t14 = $[22];
        }
        const location = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$global$2d$footprint$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["globalFootprint"].find(t14);
        const mapWidth = 720 / zoom;
        const mapHeight = 300 / zoom;
        const mapX = zoom === 1 ? 0 : Math.max(0, Math.min(720 - mapWidth, (location.coordinates[0] + 180) * 2 - mapWidth / 2));
        const mapY = zoom === 1 ? 0 : Math.max(0, Math.min(300 - mapHeight, (85 - location.coordinates[1]) * 2 - mapHeight / 2));
        t11 = "portfolio-footprint global-footprint section-shell";
        t12 = "footprint";
        let t15;
        if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
            t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "eyebrow",
                children: "African-born. Globally connected."
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 58,
                columnNumber: 13
            }, this);
            $[23] = t15;
        } else {
            t15 = $[23];
        }
        let t16;
        let t17;
        if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
            t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: [
                    "Great connections.",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/src/components/portfolio-map.tsx",
                        lineNumber: 66,
                        columnNumber: 35
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: "Across borders."
                    }, void 0, false, {
                        fileName: "[project]/src/components/portfolio-map.tsx",
                        lineNumber: 66,
                        columnNumber: 41
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 66,
                columnNumber: 13
            }, this);
            t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Companies, communities and personal brands. Explore the people and places connected to our work."
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 67,
                columnNumber: 13
            }, this);
            $[24] = t16;
            $[25] = t17;
        } else {
            t16 = $[24];
            t17 = $[25];
        }
        let t18;
        if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
            t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/case-studies#client-portfolio",
                className: "pill yellow",
                children: [
                    "Meet our clients ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                        size: 16
                    }, void 0, false, {
                        fileName: "[project]/src/components/portfolio-map.tsx",
                        lineNumber: 76,
                        columnNumber: 98
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 76,
                columnNumber: 13
            }, this);
            $[26] = t18;
        } else {
            t18 = $[26];
        }
        let t19;
        if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
            t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "tiny-label",
                children: "WHAT OUR CLIENTS SAY"
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 83,
                columnNumber: 13
            }, this);
            $[27] = t19;
        } else {
            t19 = $[27];
        }
        let t20;
        if ($[28] !== voice) {
            t20 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$testimonials$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["testimonials"].map({
                "PortfolioMap[testimonials.map()]": (person, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-pressed": voice === index,
                        "aria-label": `Read ${person.name}’s testimonial`,
                        onClick: {
                            "PortfolioMap[testimonials.map() > <button>.onClick]": ()=>setVoice(index)
                        }["PortfolioMap[testimonials.map() > <button>.onClick]"],
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: person.portrait,
                            alt: "",
                            width: 40,
                            height: 40
                        }, void 0, false, {
                            fileName: "[project]/src/components/portfolio-map.tsx",
                            lineNumber: 93,
                            columnNumber: 67
                        }, this)
                    }, person.name, false, {
                        fileName: "[project]/src/components/portfolio-map.tsx",
                        lineNumber: 91,
                        columnNumber: 64
                    }, this)
            }["PortfolioMap[testimonials.map()]"]);
            $[28] = voice;
            $[29] = t20;
        } else {
            t20 = $[29];
        }
        let t21;
        if ($[30] !== t20) {
            t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "footprint-voices",
                role: "group",
                "aria-label": "Choose a client testimonial",
                children: t20
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 102,
                columnNumber: 13
            }, this);
            $[30] = t20;
            $[31] = t21;
        } else {
            t21 = $[31];
        }
        let t22;
        if ($[32] !== testimonial.text) {
            t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                children: [
                    "“",
                    testimonial.text,
                    "”"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 110,
                columnNumber: 13
            }, this);
            $[32] = testimonial.text;
            $[33] = t22;
        } else {
            t22 = $[33];
        }
        let t23;
        if ($[34] !== testimonial.name) {
            let t24;
            if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
                t24 = /[^a-z0-9]+/g;
                $[36] = t24;
            } else {
                t24 = $[36];
            }
            t23 = testimonial.name.toLowerCase().replace(t24, "-");
            $[34] = testimonial.name;
            $[35] = t23;
        } else {
            t23 = $[35];
        }
        const t24 = `/services#client-${t23}`;
        let t25;
        if ($[37] !== testimonial.name) {
            t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: testimonial.name
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 134,
                columnNumber: 13
            }, this);
            $[37] = testimonial.name;
            $[38] = t25;
        } else {
            t25 = $[38];
        }
        let t26;
        if ($[39] !== testimonial.role) {
            t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: testimonial.role
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 142,
                columnNumber: 13
            }, this);
            $[39] = testimonial.role;
            $[40] = t26;
        } else {
            t26 = $[40];
        }
        let t27;
        if ($[41] !== t24 || $[42] !== t25 || $[43] !== t26) {
            t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: t24,
                children: [
                    t25,
                    t26
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 150,
                columnNumber: 13
            }, this);
            $[41] = t24;
            $[42] = t25;
            $[43] = t26;
            $[44] = t27;
        } else {
            t27 = $[44];
        }
        let t28;
        if ($[45] !== t22 || $[46] !== t27) {
            t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "footprint-quote",
                "aria-live": "polite",
                children: [
                    t22,
                    t27
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 160,
                columnNumber: 13
            }, this);
            $[45] = t22;
            $[46] = t27;
            $[47] = t28;
        } else {
            t28 = $[47];
        }
        if ($[48] !== t21 || $[49] !== t28) {
            t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "portfolio-copy",
                children: [
                    t15,
                    t16,
                    t17,
                    t18,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "footprint-testimonials",
                        "aria-label": "Client testimonials",
                        children: [
                            t19,
                            t21,
                            t28
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/portfolio-map.tsx",
                        lineNumber: 168,
                        columnNumber: 65
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 168,
                columnNumber: 13
            }, this);
            $[48] = t21;
            $[49] = t28;
            $[50] = t13;
        } else {
            t13 = $[50];
        }
        t9 = "global-footprint-layout";
        let t29;
        if ($[51] === Symbol.for("react.memo_cache_sentinel")) {
            t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "global-map-label",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$earth$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe2$3e$__["Globe2"], {
                        size: 15,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/portfolio-map.tsx",
                        lineNumber: 178,
                        columnNumber: 48
                    }, this),
                    " THE EBA FOOTPRINT"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 178,
                columnNumber: 13
            }, this);
            $[51] = t29;
        } else {
            t29 = $[51];
        }
        const t30 = zoom === 1;
        let t31;
        let t32;
        if ($[52] === Symbol.for("react.memo_cache_sentinel")) {
            t31 = ({
                "PortfolioMap[<button>.onClick]": ()=>setZoom(_PortfolioMapButtonOnClickSetZoom)
            })["PortfolioMap[<button>.onClick]"];
            t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                size: 14
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 190,
                columnNumber: 13
            }, this);
            $[52] = t31;
            $[53] = t32;
        } else {
            t31 = $[52];
            t32 = $[53];
        }
        let t33;
        if ($[54] !== t30) {
            t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-label": "Zoom out map",
                disabled: t30,
                onClick: t31,
                children: t32
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 199,
                columnNumber: 13
            }, this);
            $[54] = t30;
            $[55] = t33;
        } else {
            t33 = $[55];
        }
        let t34;
        if ($[56] !== zoom) {
            t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("output", {
                "aria-live": "polite",
                children: [
                    zoom,
                    "×"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 207,
                columnNumber: 13
            }, this);
            $[56] = zoom;
            $[57] = t34;
        } else {
            t34 = $[57];
        }
        const t35 = zoom === 4;
        let t36;
        let t37;
        if ($[58] === Symbol.for("react.memo_cache_sentinel")) {
            t36 = ({
                "PortfolioMap[<button>.onClick]": ()=>setZoom(_PortfolioMapButtonOnClickSetZoom2)
            })["PortfolioMap[<button>.onClick]"];
            t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                size: 14
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 220,
                columnNumber: 13
            }, this);
            $[58] = t36;
            $[59] = t37;
        } else {
            t36 = $[58];
            t37 = $[59];
        }
        let t38;
        if ($[60] !== t35) {
            t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-label": "Zoom in map",
                disabled: t35,
                onClick: t36,
                children: t37
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 229,
                columnNumber: 13
            }, this);
            $[60] = t35;
            $[61] = t38;
        } else {
            t38 = $[61];
        }
        const t39 = zoom === 1;
        let t40;
        let t41;
        if ($[62] === Symbol.for("react.memo_cache_sentinel")) {
            t40 = ({
                "PortfolioMap[<button>.onClick]": ()=>setZoom(1)
            })["PortfolioMap[<button>.onClick]"];
            t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                size: 13
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 242,
                columnNumber: 13
            }, this);
            $[62] = t40;
            $[63] = t41;
        } else {
            t40 = $[62];
            t41 = $[63];
        }
        let t42;
        if ($[64] !== t39) {
            t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-label": "Reset map zoom",
                disabled: t39,
                onClick: t40,
                children: t41
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 251,
                columnNumber: 13
            }, this);
            $[64] = t39;
            $[65] = t42;
        } else {
            t42 = $[65];
        }
        let t43;
        if ($[66] !== t33 || $[67] !== t34 || $[68] !== t38 || $[69] !== t42) {
            t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "global-map-controls",
                role: "group",
                "aria-label": "Map zoom controls",
                children: [
                    t33,
                    t34,
                    t38,
                    t42
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 259,
                columnNumber: 13
            }, this);
            $[66] = t33;
            $[67] = t34;
            $[68] = t38;
            $[69] = t42;
            $[70] = t43;
        } else {
            t43 = $[70];
        }
        const t44 = `${mapX} ${mapY} ${mapWidth} ${mapHeight}`;
        const t45 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$world$2d$map$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map({
            "PortfolioMap[world.map()]": (feature)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: feature.path,
                    className: feature.name === location.country ? "global-country is-active" : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$global$2d$footprint$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["globalFootprint"].some({
                        "PortfolioMap[world.map() > globalFootprint.some()]": (item_0)=>item_0.country === feature.name
                    }["PortfolioMap[world.map() > globalFootprint.some()]"]) ? "global-country has-clients" : "global-country"
                }, feature.name, false, {
                    fileName: "[project]/src/components/portfolio-map.tsx",
                    lineNumber: 270,
                    columnNumber: 47
                }, this)
        }["PortfolioMap[world.map()]"]);
        let t46;
        if ($[71] !== t45) {
            t46 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                "aria-hidden": "true",
                children: t45
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 276,
                columnNumber: 13
            }, this);
            $[71] = t45;
            $[72] = t46;
        } else {
            t46 = $[72];
        }
        let t47;
        if ($[73] !== active || $[74] !== zoom) {
            t47 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$global$2d$footprint$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["globalFootprint"].map({
                "PortfolioMap[globalFootprint.map()]": (item_1)=>{
                    const [longitude, latitude] = item_1.coordinates;
                    const x = (longitude + 180) * 2;
                    const y = (85 - latitude) * 2;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        className: "global-map-marker",
                        role: "button",
                        tabIndex: 0,
                        "aria-label": `Show clients in ${item_1.label}`,
                        "aria-pressed": active === item_1.id,
                        onClick: {
                            "PortfolioMap[globalFootprint.map() > <g>.onClick]": ()=>setActive(item_1.id)
                        }["PortfolioMap[globalFootprint.map() > <g>.onClick]"],
                        onKeyDown: {
                            "PortfolioMap[globalFootprint.map() > <g>.onKeyDown]": (event)=>{
                                if (event.key === "Enter" || event.key === " ") {
                                    event.preventDefault();
                                    setActive(item_1.id);
                                }
                            }
                        }["PortfolioMap[globalFootprint.map() > <g>.onKeyDown]"],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                                children: item_1.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/portfolio-map.tsx",
                                lineNumber: 298,
                                columnNumber: 69
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: x,
                                cy: y,
                                r: (active === item_1.id ? 8 : 5) / zoom,
                                className: "global-marker-halo"
                            }, void 0, false, {
                                fileName: "[project]/src/components/portfolio-map.tsx",
                                lineNumber: 298,
                                columnNumber: 98
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: x,
                                cy: y,
                                r: 3 / zoom,
                                className: "global-marker-dot"
                            }, void 0, false, {
                                fileName: "[project]/src/components/portfolio-map.tsx",
                                lineNumber: 298,
                                columnNumber: 195
                            }, this)
                        ]
                    }, item_1.id, true, {
                        fileName: "[project]/src/components/portfolio-map.tsx",
                        lineNumber: 289,
                        columnNumber: 18
                    }, this);
                }
            }["PortfolioMap[globalFootprint.map()]"]);
            $[73] = active;
            $[74] = zoom;
            $[75] = t47;
        } else {
            t47 = $[75];
        }
        let t48;
        if ($[76] !== t44 || $[77] !== t46 || $[78] !== t47) {
            t48 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: t44,
                role: "group",
                "aria-label": "World map of EBA client locations",
                children: [
                    t46,
                    t47
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 309,
                columnNumber: 13
            }, this);
            $[76] = t44;
            $[77] = t46;
            $[78] = t47;
            $[79] = t48;
        } else {
            t48 = $[79];
        }
        let t49;
        if ($[80] === Symbol.for("react.memo_cache_sentinel")) {
            t49 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "global-map-hint",
                children: "Choose a location. Use + to magnify that area of the map."
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 319,
                columnNumber: 13
            }, this);
            $[80] = t49;
        } else {
            t49 = $[80];
        }
        let t50;
        if ($[81] !== active) {
            t50 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$global$2d$footprint$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["globalFootprint"].map({
                "PortfolioMap[globalFootprint.map()]": (item_2)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-pressed": active === item_2.id,
                        "aria-controls": "global-location-clients",
                        onClick: {
                            "PortfolioMap[globalFootprint.map() > <button>.onClick]": ()=>setActive(item_2.id)
                        }["PortfolioMap[globalFootprint.map() > <button>.onClick]"],
                        children: [
                            item_2.label,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                size: 13,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/portfolio-map.tsx",
                                lineNumber: 329,
                                columnNumber: 84
                            }, this)
                        ]
                    }, item_2.id, true, {
                        fileName: "[project]/src/components/portfolio-map.tsx",
                        lineNumber: 327,
                        columnNumber: 58
                    }, this)
            }["PortfolioMap[globalFootprint.map()]"]);
            $[81] = active;
            $[82] = t50;
        } else {
            t50 = $[82];
        }
        let t51;
        if ($[83] !== t50) {
            t51 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "portfolio-country-buttons global-location-buttons",
                role: "group",
                "aria-label": "Explore client locations",
                children: t50
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 338,
                columnNumber: 13
            }, this);
            $[83] = t50;
            $[84] = t51;
        } else {
            t51 = $[84];
        }
        if ($[85] !== t43 || $[86] !== t48 || $[87] !== t51) {
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "global-map-panel",
                children: [
                    t29,
                    t43,
                    t48,
                    t49,
                    t51
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 345,
                columnNumber: 13
            }, this);
            $[85] = t43;
            $[86] = t48;
            $[87] = t51;
            $[88] = t10;
        } else {
            t10 = $[88];
        }
        t2 = "global-clients-panel";
        t3 = "global-location-clients";
        t4 = "polite";
        t5 = "true";
        if ($[89] === Symbol.for("react.memo_cache_sentinel")) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "tiny-label",
                children: "CLIENTS & CONNECTIONS"
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 358,
                columnNumber: 12
            }, this);
            $[89] = t6;
        } else {
            t6 = $[89];
        }
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            children: location.label
        }, void 0, false, {
            fileName: "[project]/src/components/portfolio-map.tsx",
            lineNumber: 363,
            columnNumber: 10
        }, this);
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "global-client-count",
            children: [
                location.clients.length,
                " ",
                location.clients.length === 1 ? "connection" : "connections"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/portfolio-map.tsx",
            lineNumber: 364,
            columnNumber: 10
        }, this);
        t0 = "global-client-grid";
        t1 = location.clients.map(_PortfolioMapLocationClientsMap);
        $[1] = active;
        $[2] = testimonial.name;
        $[3] = testimonial.role;
        $[4] = testimonial.text;
        $[5] = voice;
        $[6] = zoom;
        $[7] = t0;
        $[8] = t1;
        $[9] = t10;
        $[10] = t11;
        $[11] = t12;
        $[12] = t13;
        $[13] = t2;
        $[14] = t3;
        $[15] = t4;
        $[16] = t5;
        $[17] = t6;
        $[18] = t7;
        $[19] = t8;
        $[20] = t9;
    } else {
        t0 = $[7];
        t1 = $[8];
        t10 = $[9];
        t11 = $[10];
        t12 = $[11];
        t13 = $[12];
        t2 = $[13];
        t3 = $[14];
        t4 = $[15];
        t5 = $[16];
        t6 = $[17];
        t7 = $[18];
        t8 = $[19];
        t9 = $[20];
    }
    let t14;
    if ($[90] !== t0 || $[91] !== t1) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t0,
            children: t1
        }, void 0, false, {
            fileName: "[project]/src/components/portfolio-map.tsx",
            lineNumber: 405,
            columnNumber: 11
        }, this);
        $[90] = t0;
        $[91] = t1;
        $[92] = t14;
    } else {
        t14 = $[92];
    }
    let t15;
    if ($[93] !== t14 || $[94] !== t2 || $[95] !== t3 || $[96] !== t4 || $[97] !== t5 || $[98] !== t6 || $[99] !== t7 || $[100] !== t8) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t2,
            id: t3,
            "aria-live": t4,
            "aria-atomic": t5,
            children: [
                t6,
                t7,
                t8,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/portfolio-map.tsx",
            lineNumber: 414,
            columnNumber: 11
        }, this);
        $[93] = t14;
        $[94] = t2;
        $[95] = t3;
        $[96] = t4;
        $[97] = t5;
        $[98] = t6;
        $[99] = t7;
        $[100] = t8;
        $[101] = t15;
    } else {
        t15 = $[101];
    }
    let t16;
    if ($[102] !== t10 || $[103] !== t15 || $[104] !== t9) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t9,
            children: [
                t10,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/portfolio-map.tsx",
            lineNumber: 429,
            columnNumber: 11
        }, this);
        $[102] = t10;
        $[103] = t15;
        $[104] = t9;
        $[105] = t16;
    } else {
        t16 = $[105];
    }
    let t17;
    if ($[106] !== t11 || $[107] !== t12 || $[108] !== t13 || $[109] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: t11,
            id: t12,
            children: [
                t13,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/portfolio-map.tsx",
            lineNumber: 439,
            columnNumber: 11
        }, this);
        $[106] = t11;
        $[107] = t12;
        $[108] = t13;
        $[109] = t16;
        $[110] = t17;
    } else {
        t17 = $[110];
    }
    return t17;
}
_s(PortfolioMap, "Jt5avJRBZksHNsrZft10utJn3gE=");
_c = PortfolioMap;
function _PortfolioMapLocationClientsMap(person_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: "/case-studies#client-portfolio",
        className: "global-client",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `global-client-art${person_0.dark ? " is-dark" : ""}`,
                children: person_0.logo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                    src: person_0.logo,
                    alt: `${person_0.name} logo`,
                    width: 110,
                    height: 65,
                    style: {
                        objectFit: "contain"
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/portfolio-map.tsx",
                    lineNumber: 451,
                    columnNumber: 188
                }, this) : person_0.portrait ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                    src: person_0.portrait,
                    alt: person_0.name,
                    width: 65,
                    height: 65,
                    className: "global-client-portrait"
                }, void 0, false, {
                    fileName: "[project]/src/components/portfolio-map.tsx",
                    lineNumber: 453,
                    columnNumber: 35
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "global-client-name-art",
                    children: person_0.name
                }, void 0, false, {
                    fileName: "[project]/src/components/portfolio-map.tsx",
                    lineNumber: 453,
                    columnNumber: 149
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 451,
                columnNumber: 100
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: person_0.name
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 453,
                columnNumber: 219
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: person_0.category
            }, void 0, false, {
                fileName: "[project]/src/components/portfolio-map.tsx",
                lineNumber: 453,
                columnNumber: 251
            }, this)
        ]
    }, person_0.name, true, {
        fileName: "[project]/src/components/portfolio-map.tsx",
        lineNumber: 451,
        columnNumber: 10
    }, this);
}
function _PortfolioMapButtonOnClickSetZoom2(value_0) {
    return Math.min(4, value_0 + 1);
}
function _PortfolioMapButtonOnClickSetZoom(value) {
    return Math.max(1, value - 1);
}
var _c;
__turbopack_context__.k.register(_c, "PortfolioMap");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/shared/motion.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Entrance",
    ()=>Entrance,
    "Reveal",
    ()=>Reveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
function Reveal(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(13);
    if ($[0] !== "d38f7406c8def6447547c37dfb807630c514b3369d838e71163c34fd63f5ec15") {
        for(let $i = 0; $i < 13; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d38f7406c8def6447547c37dfb807630c514b3369d838e71163c34fd63f5ec15";
    }
    const { children, className: t1 } = t0;
    const className = t1 === undefined ? "" : t1;
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    let t2;
    if ($[1] !== reduce) {
        t2 = reduce ? false : {
            opacity: 0,
            y: 36
        };
        $[1] = reduce;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== reduce) {
        t3 = reduce ? {
            opacity: 1,
            y: 0
        } : {
            opacity: 0,
            y: 36
        };
        $[3] = reduce;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    let t5;
    let t6;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = {
            opacity: 1,
            y: 0
        };
        t5 = {
            once: false,
            amount: 0.12
        };
        t6 = {
            duration: 0.65,
            ease: "easeOut"
        };
        $[5] = t4;
        $[6] = t5;
        $[7] = t6;
    } else {
        t4 = $[5];
        t5 = $[6];
        t6 = $[7];
    }
    let t7;
    if ($[8] !== children || $[9] !== className || $[10] !== t2 || $[11] !== t3) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
            className: className,
            initial: t2,
            animate: t3,
            whileInView: t4,
            viewport: t5,
            transition: t6,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/shared/motion.tsx",
            lineNumber: 71,
            columnNumber: 10
        }, this);
        $[8] = children;
        $[9] = className;
        $[10] = t2;
        $[11] = t3;
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    return t7;
}
_s(Reveal, "VqoxUmuj54Zl2QZdC/zIZVdX+nY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = Reveal;
function Entrance(t0) {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(18);
    if ($[0] !== "d38f7406c8def6447547c37dfb807630c514b3369d838e71163c34fd63f5ec15") {
        for(let $i = 0; $i < 18; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d38f7406c8def6447547c37dfb807630c514b3369d838e71163c34fd63f5ec15";
    }
    const { children, className: t1, delay: t2, direction: t3, tilt: t4, as: t5 } = t0;
    const className = t1 === undefined ? "" : t1;
    const delay = t2 === undefined ? 0 : t2;
    const direction = t3 === undefined ? "up" : t3;
    const tilt = t4 === undefined ? 0 : t4;
    const as = t5 === undefined ? "div" : t5;
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const Tag = as === "article" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].article : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div;
    let t6;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = {
            opacity: 1,
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1
        };
        $[1] = t6;
    } else {
        t6 = $[1];
    }
    const visible = t6;
    const t7 = direction === "left" ? -85 : direction === "right" ? 85 : 0;
    const t8 = direction === "up" ? 75 : 25;
    let t9;
    if ($[2] !== t7 || $[3] !== t8 || $[4] !== tilt) {
        t9 = {
            opacity: 0,
            x: t7,
            y: t8,
            rotate: tilt,
            scale: 0.94
        };
        $[2] = t7;
        $[3] = t8;
        $[4] = tilt;
        $[5] = t9;
    } else {
        t9 = $[5];
    }
    const hidden = t9;
    const t10 = reduce ? false : hidden;
    const t11 = reduce ? visible : hidden;
    let t12;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = {
            once: false,
            amount: 0.16
        };
        $[6] = t12;
    } else {
        t12 = $[6];
    }
    const t13 = reduce ? 0 : 0.65;
    const t14 = reduce ? 0 : delay;
    let t15;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = [
            0.22,
            1,
            0.36,
            1
        ];
        $[7] = t15;
    } else {
        t15 = $[7];
    }
    let t16;
    if ($[8] !== t13 || $[9] !== t14) {
        t16 = {
            duration: t13,
            delay: t14,
            ease: t15
        };
        $[8] = t13;
        $[9] = t14;
        $[10] = t16;
    } else {
        t16 = $[10];
    }
    let t17;
    if ($[11] !== Tag || $[12] !== children || $[13] !== className || $[14] !== t10 || $[15] !== t11 || $[16] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
            className: className,
            initial: t10,
            animate: t11,
            whileInView: visible,
            viewport: t12,
            transition: t16,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/shared/motion.tsx",
            lineNumber: 174,
            columnNumber: 11
        }, this);
        $[11] = Tag;
        $[12] = children;
        $[13] = className;
        $[14] = t10;
        $[15] = t11;
        $[16] = t16;
        $[17] = t17;
    } else {
        t17 = $[17];
    }
    return t17;
}
_s1(Entrance, "VqoxUmuj54Zl2QZdC/zIZVdX+nY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c1 = Entrance;
var _c, _c1;
__turbopack_context__.k.register(_c, "Reveal");
__turbopack_context__.k.register(_c1, "Entrance");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/africa.json.[json].cjs [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("[{\"type\":\"Feature\",\"id\":\"AGO\",\"properties\":{\"name\":\"Angola\"},\"geometry\":{\"type\":\"MultiPolygon\",\"coordinates\":[[[[16.326528,-5.87747],[16.57318,-6.622645],[16.860191,-7.222298],[17.089996,-7.545689],[17.47297,-8.068551],[18.134222,-7.987678],[18.464176,-7.847014],[19.016752,-7.988246],[19.166613,-7.738184],[19.417502,-7.155429],[20.037723,-7.116361],[20.091622,-6.94309],[20.601823,-6.939318],[20.514748,-7.299606],[21.728111,-7.290872],[21.746456,-7.920085],[21.949131,-8.305901],[21.801801,-8.908707],[21.875182,-9.523708],[22.208753,-9.894796],[22.155268,-11.084801],[22.402798,-10.993075],[22.837345,-11.017622],[23.456791,-10.867863],[23.912215,-10.926826],[24.017894,-11.237298],[23.904154,-11.722282],[24.079905,-12.191297],[23.930922,-12.565848],[24.016137,-12.911046],[21.933886,-12.898437],[21.887843,-16.08031],[22.562478,-16.898451],[23.215048,-17.523116],[21.377176,-17.930636],[18.956187,-17.789095],[18.263309,-17.309951],[14.209707,-17.353101],[14.058501,-17.423381],[13.462362,-16.971212],[12.814081,-16.941343],[12.215461,-17.111668],[11.734199,-17.301889],[11.640096,-16.673142],[11.778537,-15.793816],[12.123581,-14.878316],[12.175619,-14.449144],[12.500095,-13.5477],[12.738479,-13.137906],[13.312914,-12.48363],[13.633721,-12.038645],[13.738728,-11.297863],[13.686379,-10.731076],[13.387328,-10.373578],[13.120988,-9.766897],[12.87537,-9.166934],[12.929061,-8.959091],[13.236433,-8.562629],[12.93304,-7.596539],[12.728298,-6.927122],[12.227347,-6.294448],[12.322432,-6.100092],[12.735171,-5.965682],[13.024869,-5.984389],[13.375597,-5.864241],[16.326528,-5.87747]]],[[[12.436688,-5.684304],[12.182337,-5.789931],[11.914963,-5.037987],[12.318608,-4.60623],[12.62076,-4.438023],[12.995517,-4.781103],[12.631612,-4.991271],[12.468004,-5.248362],[12.436688,-5.684304]]]]}},{\"type\":\"Feature\",\"id\":\"BDI\",\"properties\":{\"name\":\"Burundi\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[29.339998,-4.499983],[29.276384,-3.293907],[29.024926,-2.839258],[29.632176,-2.917858],[29.938359,-2.348487],[30.469696,-2.413858],[30.527677,-2.807632],[30.743013,-3.034285],[30.752263,-3.35933],[30.50556,-3.568567],[30.116333,-4.090138],[29.753512,-4.452389],[29.339998,-4.499983]]]}},{\"type\":\"Feature\",\"id\":\"BEN\",\"properties\":{\"name\":\"Benin\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[2.691702,6.258817],[1.865241,6.142158],[1.618951,6.832038],[1.664478,9.12859],[1.463043,9.334624],[1.425061,9.825395],[1.077795,10.175607],[0.772336,10.470808],[0.899563,10.997339],[1.24347,11.110511],[1.447178,11.547719],[1.935986,11.64115],[2.154474,11.94015],[2.490164,12.233052],[2.848643,12.235636],[3.61118,11.660167],[3.572216,11.327939],[3.797112,10.734746],[3.60007,10.332186],[3.705438,10.06321],[3.220352,9.444153],[2.912308,9.137608],[2.723793,8.506845],[2.749063,7.870734],[2.691702,6.258817]]]}},{\"type\":\"Feature\",\"id\":\"BFA\",\"properties\":{\"name\":\"Burkina Faso\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-2.827496,9.642461],[-3.511899,9.900326],[-3.980449,9.862344],[-4.330247,9.610835],[-4.779884,9.821985],[-4.954653,10.152714],[-5.404342,10.370737],[-5.470565,10.95127],[-5.197843,11.375146],[-5.220942,11.713859],[-4.427166,12.542646],[-4.280405,13.228444],[-4.006391,13.472485],[-3.522803,13.337662],[-3.103707,13.541267],[-2.967694,13.79815],[-2.191825,14.246418],[-2.001035,14.559008],[-1.066363,14.973815],[-0.515854,15.116158],[-0.266257,14.924309],[0.374892,14.928908],[0.295646,14.444235],[0.429928,13.988733],[0.993046,13.33575],[1.024103,12.851826],[2.177108,12.625018],[2.154474,11.94015],[1.935986,11.64115],[1.447178,11.547719],[1.24347,11.110511],[0.899563,10.997339],[0.023803,11.018682],[-0.438702,11.098341],[-0.761576,10.93693],[-1.203358,11.009819],[-2.940409,10.96269],[-2.963896,10.395335],[-2.827496,9.642461]]]}},{\"type\":\"Feature\",\"id\":\"BWA\",\"properties\":{\"name\":\"Botswana\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[25.649163,-18.536026],[25.850391,-18.714413],[26.164791,-19.293086],[27.296505,-20.39152],[27.724747,-20.499059],[27.727228,-20.851802],[28.02137,-21.485975],[28.794656,-21.639454],[29.432188,-22.091313],[28.017236,-22.827754],[27.11941,-23.574323],[26.786407,-24.240691],[26.485753,-24.616327],[25.941652,-24.696373],[25.765849,-25.174845],[25.664666,-25.486816],[25.025171,-25.71967],[24.211267,-25.670216],[23.73357,-25.390129],[23.312097,-25.26869],[22.824271,-25.500459],[22.579532,-25.979448],[22.105969,-26.280256],[21.605896,-26.726534],[20.889609,-26.828543],[20.66647,-26.477453],[20.758609,-25.868136],[20.165726,-24.917962],[19.895768,-24.76779],[19.895458,-21.849157],[20.881134,-21.814327],[20.910641,-18.252219],[21.65504,-18.219146],[23.196858,-17.869038],[23.579006,-18.281261],[24.217365,-17.889347],[24.520705,-17.887125],[25.084443,-17.661816],[25.264226,-17.73654],[25.649163,-18.536026]]]}},{\"type\":\"Feature\",\"id\":\"CAF\",\"properties\":{\"name\":\"Central African Republic\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[15.27946,7.421925],[16.106232,7.497088],[16.290562,7.754307],[16.456185,7.734774],[16.705988,7.508328],[17.96493,7.890914],[18.389555,8.281304],[18.911022,8.630895],[18.81201,8.982915],[19.094008,9.074847],[20.059685,9.012706],[21.000868,9.475985],[21.723822,10.567056],[22.231129,10.971889],[22.864165,11.142395],[22.977544,10.714463],[23.554304,10.089255],[23.55725,9.681218],[23.394779,9.265068],[23.459013,8.954286],[23.805813,8.666319],[24.567369,8.229188],[25.114932,7.825104],[25.124131,7.500085],[25.796648,6.979316],[26.213418,6.546603],[26.465909,5.946717],[27.213409,5.550953],[27.374226,5.233944],[27.044065,5.127853],[26.402761,5.150875],[25.650455,5.256088],[25.278798,5.170408],[25.128833,4.927245],[24.805029,4.897247],[24.410531,5.108784],[23.297214,4.609693],[22.84148,4.710126],[22.704124,4.633051],[22.405124,4.02916],[21.659123,4.224342],[20.927591,4.322786],[20.290679,4.691678],[19.467784,5.031528],[18.932312,4.709506],[18.542982,4.201785],[18.453065,3.504386],[17.8099,3.560196],[17.133042,3.728197],[16.537058,3.198255],[16.012852,2.26764],[15.907381,2.557389],[15.862732,3.013537],[15.405396,3.335301],[15.03622,3.851367],[14.950953,4.210389],[14.478372,4.732605],[14.558936,5.030598],[14.459407,5.451761],[14.53656,6.226959],[14.776545,6.408498],[15.27946,7.421925]]]}},{\"type\":\"Feature\",\"id\":\"CIV\",\"properties\":{\"name\":\"Ivory Coast\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-2.856125,4.994476],[-3.311084,4.984296],[-4.00882,5.179813],[-4.649917,5.168264],[-5.834496,4.993701],[-6.528769,4.705088],[-7.518941,4.338288],[-7.712159,4.364566],[-7.635368,5.188159],[-7.539715,5.313345],[-7.570153,5.707352],[-7.993693,6.12619],[-8.311348,6.193033],[-8.60288,6.467564],[-8.385452,6.911801],[-8.485446,7.395208],[-8.439298,7.686043],[-8.280703,7.68718],[-8.221792,8.123329],[-8.299049,8.316444],[-8.203499,8.455453],[-7.8321,8.575704],[-8.079114,9.376224],[-8.309616,9.789532],[-8.229337,10.12902],[-8.029944,10.206535],[-7.89959,10.297382],[-7.622759,10.147236],[-6.850507,10.138994],[-6.666461,10.430811],[-6.493965,10.411303],[-6.205223,10.524061],[-6.050452,10.096361],[-5.816926,10.222555],[-5.404342,10.370737],[-4.954653,10.152714],[-4.779884,9.821985],[-4.330247,9.610835],[-3.980449,9.862344],[-3.511899,9.900326],[-2.827496,9.642461],[-2.56219,8.219628],[-2.983585,7.379705],[-3.24437,6.250472],[-2.810701,5.389051],[-2.856125,4.994476]]]}},{\"type\":\"Feature\",\"id\":\"CMR\",\"properties\":{\"name\":\"Cameroon\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[13.075822,2.267097],[12.951334,2.321616],[12.35938,2.192812],[11.751665,2.326758],[11.276449,2.261051],[9.649158,2.283866],[9.795196,3.073404],[9.404367,3.734527],[8.948116,3.904129],[8.744924,4.352215],[8.488816,4.495617],[8.500288,4.771983],[8.757533,5.479666],[9.233163,6.444491],[9.522706,6.453482],[10.118277,7.03877],[10.497375,7.055358],[11.058788,6.644427],[11.745774,6.981383],[11.839309,7.397042],[12.063946,7.799808],[12.218872,8.305824],[12.753672,8.717763],[12.955468,9.417772],[13.1676,9.640626],[13.308676,10.160362],[13.57295,10.798566],[14.415379,11.572369],[14.468192,11.904752],[14.577178,12.085361],[14.181336,12.483657],[14.213531,12.802035],[14.495787,12.859396],[14.893386,12.219048],[14.960152,11.555574],[14.923565,10.891325],[15.467873,9.982337],[14.909354,9.992129],[14.627201,9.920919],[14.171466,10.021378],[13.954218,9.549495],[14.544467,8.965861],[14.979996,8.796104],[15.120866,8.38215],[15.436092,7.692812],[15.27946,7.421925],[14.776545,6.408498],[14.53656,6.226959],[14.459407,5.451761],[14.558936,5.030598],[14.478372,4.732605],[14.950953,4.210389],[15.03622,3.851367],[15.405396,3.335301],[15.862732,3.013537],[15.907381,2.557389],[16.012852,2.26764],[15.940919,1.727673],[15.146342,1.964015],[14.337813,2.227875],[13.075822,2.267097]]]}},{\"type\":\"Feature\",\"id\":\"COD\",\"properties\":{\"name\":\"Democratic Republic of the Congo\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[30.83386,3.509166],[30.773347,2.339883],[31.174149,2.204465],[30.85267,1.849396],[30.468508,1.583805],[30.086154,1.062313],[29.875779,0.59738],[29.819503,-0.20531],[29.587838,-0.587406],[29.579466,-1.341313],[29.291887,-1.620056],[29.254835,-2.21511],[29.117479,-2.292211],[29.024926,-2.839258],[29.276384,-3.293907],[29.339998,-4.499983],[29.519987,-5.419979],[29.419993,-5.939999],[29.620032,-6.520015],[30.199997,-7.079981],[30.740015,-8.340007],[30.346086,-8.238257],[29.002912,-8.407032],[28.734867,-8.526559],[28.449871,-9.164918],[28.673682,-9.605925],[28.49607,-10.789884],[28.372253,-11.793647],[28.642417,-11.971569],[29.341548,-12.360744],[29.616001,-12.178895],[29.699614,-13.257227],[28.934286,-13.248958],[28.523562,-12.698604],[28.155109,-12.272481],[27.388799,-12.132747],[27.16442,-11.608748],[26.553088,-11.92444],[25.75231,-11.784965],[25.418118,-11.330936],[24.78317,-11.238694],[24.314516,-11.262826],[24.257155,-10.951993],[23.912215,-10.926826],[23.456791,-10.867863],[22.837345,-11.017622],[22.402798,-10.993075],[22.155268,-11.084801],[22.208753,-9.894796],[21.875182,-9.523708],[21.801801,-8.908707],[21.949131,-8.305901],[21.746456,-7.920085],[21.728111,-7.290872],[20.514748,-7.299606],[20.601823,-6.939318],[20.091622,-6.94309],[20.037723,-7.116361],[19.417502,-7.155429],[19.166613,-7.738184],[19.016752,-7.988246],[18.464176,-7.847014],[18.134222,-7.987678],[17.47297,-8.068551],[17.089996,-7.545689],[16.860191,-7.222298],[16.57318,-6.622645],[16.326528,-5.87747],[13.375597,-5.864241],[13.024869,-5.984389],[12.735171,-5.965682],[12.322432,-6.100092],[12.182337,-5.789931],[12.436688,-5.684304],[12.468004,-5.248362],[12.631612,-4.991271],[12.995517,-4.781103],[13.25824,-4.882957],[13.600235,-4.500138],[14.144956,-4.510009],[14.209035,-4.793092],[14.582604,-4.970239],[15.170992,-4.343507],[15.75354,-3.855165],[16.00629,-3.535133],[15.972803,-2.712392],[16.407092,-1.740927],[16.865307,-1.225816],[17.523716,-0.74383],[17.638645,-0.424832],[17.663553,-0.058084],[17.82654,0.288923],[17.774192,0.855659],[17.898835,1.741832],[18.094276,2.365722],[18.393792,2.900443],[18.453065,3.504386],[18.542982,4.201785],[18.932312,4.709506],[19.467784,5.031528],[20.290679,4.691678],[20.927591,4.322786],[21.659123,4.224342],[22.405124,4.02916],[22.704124,4.633051],[22.84148,4.710126],[23.297214,4.609693],[24.410531,5.108784],[24.805029,4.897247],[25.128833,4.927245],[25.278798,5.170408],[25.650455,5.256088],[26.402761,5.150875],[27.044065,5.127853],[27.374226,5.233944],[27.979977,4.408413],[28.428994,4.287155],[28.696678,4.455077],[29.159078,4.389267],[29.715995,4.600805],[29.9535,4.173699],[30.83386,3.509166]]]}},{\"type\":\"Feature\",\"id\":\"COG\",\"properties\":{\"name\":\"Republic of the Congo\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[12.995517,-4.781103],[12.62076,-4.438023],[12.318608,-4.60623],[11.914963,-5.037987],[11.093773,-3.978827],[11.855122,-3.426871],[11.478039,-2.765619],[11.820964,-2.514161],[12.495703,-2.391688],[12.575284,-1.948511],[13.109619,-2.42874],[13.992407,-2.470805],[14.29921,-1.998276],[14.425456,-1.333407],[14.316418,-0.552627],[13.843321,0.038758],[14.276266,1.19693],[14.026669,1.395677],[13.282631,1.314184],[13.003114,1.830896],[13.075822,2.267097],[14.337813,2.227875],[15.146342,1.964015],[15.940919,1.727673],[16.012852,2.26764],[16.537058,3.198255],[17.133042,3.728197],[17.8099,3.560196],[18.453065,3.504386],[18.393792,2.900443],[18.094276,2.365722],[17.898835,1.741832],[17.774192,0.855659],[17.82654,0.288923],[17.663553,-0.058084],[17.638645,-0.424832],[17.523716,-0.74383],[16.865307,-1.225816],[16.407092,-1.740927],[15.972803,-2.712392],[16.00629,-3.535133],[15.75354,-3.855165],[15.170992,-4.343507],[14.582604,-4.970239],[14.209035,-4.793092],[14.144956,-4.510009],[13.600235,-4.500138],[13.25824,-4.882957],[12.995517,-4.781103]]]}},{\"type\":\"Feature\",\"id\":\"DJI\",\"properties\":{\"name\":\"Djibouti\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[43.081226,12.699639],[43.317852,12.390148],[43.286381,11.974928],[42.715874,11.735641],[43.145305,11.46204],[42.776852,10.926879],[42.55493,11.10511],[42.31414,11.0342],[41.75557,11.05091],[41.73959,11.35511],[41.66176,11.6312],[42,12.1],[42.35156,12.54223],[42.779642,12.455416],[43.081226,12.699639]]]}},{\"type\":\"Feature\",\"id\":\"DZA\",\"properties\":{\"name\":\"Algeria\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[11.999506,23.471668],[8.572893,21.565661],[5.677566,19.601207],[4.267419,19.155265],[3.158133,19.057364],[3.146661,19.693579],[2.683588,19.85623],[2.060991,20.142233],[1.823228,20.610809],[-1.550055,22.792666],[-4.923337,24.974574],[-8.6844,27.395744],[-8.665124,27.589479],[-8.66559,27.656426],[-8.674116,28.841289],[-7.059228,29.579228],[-6.060632,29.7317],[-5.242129,30.000443],[-4.859646,30.501188],[-3.690441,30.896952],[-3.647498,31.637294],[-3.06898,31.724498],[-2.616605,32.094346],[-1.307899,32.262889],[-1.124551,32.651522],[-1.388049,32.864015],[-1.733455,33.919713],[-1.792986,34.527919],[-2.169914,35.168396],[-1.208603,35.714849],[-0.127454,35.888662],[0.503877,36.301273],[1.466919,36.605647],[3.161699,36.783905],[4.815758,36.865037],[5.32012,36.716519],[6.26182,37.110655],[7.330385,37.118381],[7.737078,36.885708],[8.420964,36.946427],[8.217824,36.433177],[8.376368,35.479876],[8.140981,34.655146],[7.524482,34.097376],[7.612642,33.344115],[8.430473,32.748337],[8.439103,32.506285],[9.055603,32.102692],[9.48214,30.307556],[9.805634,29.424638],[9.859998,28.95999],[9.683885,28.144174],[9.756128,27.688259],[9.629056,27.140953],[9.716286,26.512206],[9.319411,26.094325],[9.910693,25.365455],[9.948261,24.936954],[10.303847,24.379313],[10.771364,24.562532],[11.560669,24.097909],[11.999506,23.471668]]]}},{\"type\":\"Feature\",\"id\":\"EGY\",\"properties\":{\"name\":\"Egypt\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[34.9226,29.50133],[34.64174,29.09942],[34.42655,28.34399],[34.15451,27.8233],[33.92136,27.6487],[33.58811,27.97136],[33.13676,28.41765],[32.42323,29.85108],[32.32046,29.76043],[32.73482,28.70523],[33.34876,27.69989],[34.10455,26.14227],[34.47387,25.59856],[34.79507,25.03375],[35.69241,23.92671],[35.49372,23.75237],[35.52598,23.10244],[36.69069,22.20485],[36.86623,22],[32.9,22],[29.02,22],[25,22],[25,25.6825],[25,29.238655],[24.70007,30.04419],[24.95762,30.6616],[24.80287,31.08929],[25.16482,31.56915],[26.49533,31.58568],[27.45762,31.32126],[28.45048,31.02577],[28.91353,30.87005],[29.68342,31.18686],[30.09503,31.4734],[30.97693,31.55586],[31.68796,31.4296],[31.96041,30.9336],[32.19247,31.26034],[32.99392,31.02407],[33.7734,30.96746],[34.26544,31.21936],[34.9226,29.50133]]]}},{\"type\":\"Feature\",\"id\":\"ERI\",\"properties\":{\"name\":\"Eritrea\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[42.35156,12.54223],[42.00975,12.86582],[41.59856,13.45209],[41.155194,13.77332],[40.8966,14.11864],[40.026219,14.519579],[39.34061,14.53155],[39.0994,14.74064],[38.51295,14.50547],[37.90607,14.95943],[37.59377,14.2131],[36.42951,14.42211],[36.323189,14.822481],[36.75386,16.291874],[36.85253,16.95655],[37.16747,17.26314],[37.904,17.42754],[38.41009,17.998307],[38.990623,16.840626],[39.26611,15.922723],[39.814294,15.435647],[41.179275,14.49108],[41.734952,13.921037],[42.276831,13.343992],[42.589576,13.000421],[43.081226,12.699639],[42.779642,12.455416],[42.35156,12.54223]]]}},{\"type\":\"Feature\",\"id\":\"ETH\",\"properties\":{\"name\":\"Ethiopia\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[37.90607,14.95943],[38.51295,14.50547],[39.0994,14.74064],[39.34061,14.53155],[40.02625,14.51959],[40.8966,14.11864],[41.1552,13.77333],[41.59856,13.45209],[42.00975,12.86582],[42.35156,12.54223],[42,12.1],[41.66176,11.6312],[41.73959,11.35511],[41.75557,11.05091],[42.31414,11.0342],[42.55493,11.10511],[42.776852,10.926879],[42.55876,10.57258],[42.92812,10.02194],[43.29699,9.54048],[43.67875,9.18358],[46.94834,7.99688],[47.78942,8.003],[44.9636,5.00162],[43.66087,4.95755],[42.76967,4.25259],[42.12861,4.23413],[41.855083,3.918912],[41.1718,3.91909],[40.76848,4.25702],[39.85494,3.83879],[39.559384,3.42206],[38.89251,3.50074],[38.67114,3.61607],[38.43697,3.58851],[38.120915,3.598605],[36.855093,4.447864],[36.159079,4.447864],[35.817448,4.776966],[35.817448,5.338232],[35.298007,5.506],[34.70702,6.59422],[34.25032,6.82607],[34.0751,7.22595],[33.56829,7.71334],[32.95418,7.78497],[33.2948,8.35458],[33.8255,8.37916],[33.97498,8.68456],[33.96162,9.58358],[34.25745,10.63009],[34.73115,10.91017],[34.83163,11.31896],[35.26049,12.08286],[35.86363,12.57828],[36.27022,13.56333],[36.42951,14.42211],[37.59377,14.2131],[37.90607,14.95943]]]}},{\"type\":\"Feature\",\"id\":\"GAB\",\"properties\":{\"name\":\"Gabon\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[11.093773,-3.978827],[10.066135,-2.969483],[9.405245,-2.144313],[8.797996,-1.111301],[8.830087,-0.779074],[9.04842,-0.459351],[9.291351,0.268666],[9.492889,1.01012],[9.830284,1.067894],[11.285079,1.057662],[11.276449,2.261051],[11.751665,2.326758],[12.35938,2.192812],[12.951334,2.321616],[13.075822,2.267097],[13.003114,1.830896],[13.282631,1.314184],[14.026669,1.395677],[14.276266,1.19693],[13.843321,0.038758],[14.316418,-0.552627],[14.425456,-1.333407],[14.29921,-1.998276],[13.992407,-2.470805],[13.109619,-2.42874],[12.575284,-1.948511],[12.495703,-2.391688],[11.820964,-2.514161],[11.478039,-2.765619],[11.855122,-3.426871],[11.093773,-3.978827]]]}},{\"type\":\"Feature\",\"id\":\"GHA\",\"properties\":{\"name\":\"Ghana\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[1.060122,5.928837],[-0.507638,5.343473],[-1.063625,5.000548],[-1.964707,4.710462],[-2.856125,4.994476],[-2.810701,5.389051],[-3.24437,6.250472],[-2.983585,7.379705],[-2.56219,8.219628],[-2.827496,9.642461],[-2.963896,10.395335],[-2.940409,10.96269],[-1.203358,11.009819],[-0.761576,10.93693],[-0.438702,11.098341],[0.023803,11.018682],[-0.049785,10.706918],[0.36758,10.191213],[0.365901,9.465004],[0.461192,8.677223],[0.712029,8.312465],[0.490957,7.411744],[0.570384,6.914359],[0.836931,6.279979],[1.060122,5.928837]]]}},{\"type\":\"Feature\",\"id\":\"GIN\",\"properties\":{\"name\":\"Guinea\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-8.439298,7.686043],[-8.722124,7.711674],[-8.926065,7.309037],[-9.208786,7.313921],[-9.403348,7.526905],[-9.33728,7.928534],[-9.755342,8.541055],[-10.016567,8.428504],[-10.230094,8.406206],[-10.505477,8.348896],[-10.494315,8.715541],[-10.65477,8.977178],[-10.622395,9.26791],[-10.839152,9.688246],[-11.117481,10.045873],[-11.917277,10.046984],[-12.150338,9.858572],[-12.425929,9.835834],[-12.596719,9.620188],[-12.711958,9.342712],[-13.24655,8.903049],[-13.685154,9.494744],[-14.074045,9.886167],[-14.330076,10.01572],[-14.579699,10.214467],[-14.693232,10.656301],[-14.839554,10.876572],[-15.130311,11.040412],[-14.685687,11.527824],[-14.382192,11.509272],[-14.121406,11.677117],[-13.9008,11.678719],[-13.743161,11.811269],[-13.828272,12.142644],[-13.718744,12.247186],[-13.700476,12.586183],[-13.217818,12.575874],[-12.499051,12.33209],[-12.278599,12.35444],[-12.203565,12.465648],[-11.658301,12.386583],[-11.513943,12.442988],[-11.456169,12.076834],[-11.297574,12.077971],[-11.036556,12.211245],[-10.87083,12.177887],[-10.593224,11.923975],[-10.165214,11.844084],[-9.890993,12.060479],[-9.567912,12.194243],[-9.327616,12.334286],[-9.127474,12.30806],[-8.905265,12.088358],[-8.786099,11.812561],[-8.376305,11.393646],[-8.581305,11.136246],[-8.620321,10.810891],[-8.407311,10.909257],[-8.282357,10.792597],[-8.335377,10.494812],[-8.029944,10.206535],[-8.229337,10.12902],[-8.309616,9.789532],[-8.079114,9.376224],[-7.8321,8.575704],[-8.203499,8.455453],[-8.299049,8.316444],[-8.221792,8.123329],[-8.280703,7.68718],[-8.439298,7.686043]]]}},{\"type\":\"Feature\",\"id\":\"GMB\",\"properties\":{\"name\":\"Gambia\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-16.841525,13.151394],[-16.713729,13.594959],[-15.624596,13.623587],[-15.39877,13.860369],[-15.081735,13.876492],[-14.687031,13.630357],[-14.376714,13.62568],[-14.046992,13.794068],[-13.844963,13.505042],[-14.277702,13.280585],[-14.712197,13.298207],[-15.141163,13.509512],[-15.511813,13.27857],[-15.691001,13.270353],[-15.931296,13.130284],[-16.841525,13.151394]]]}},{\"type\":\"Feature\",\"id\":\"GNB\",\"properties\":{\"name\":\"Guinea Bissau\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-15.130311,11.040412],[-15.66418,11.458474],[-16.085214,11.524594],[-16.314787,11.806515],[-16.308947,11.958702],[-16.613838,12.170911],[-16.677452,12.384852],[-16.147717,12.547762],[-15.816574,12.515567],[-15.548477,12.62817],[-13.700476,12.586183],[-13.718744,12.247186],[-13.828272,12.142644],[-13.743161,11.811269],[-13.9008,11.678719],[-14.121406,11.677117],[-14.382192,11.509272],[-14.685687,11.527824],[-15.130311,11.040412]]]}},{\"type\":\"Feature\",\"id\":\"GNQ\",\"properties\":{\"name\":\"Equatorial Guinea\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[9.492889,1.01012],[9.305613,1.160911],[9.649158,2.283866],[11.276449,2.261051],[11.285079,1.057662],[9.830284,1.067894],[9.492889,1.01012]]]}},{\"type\":\"Feature\",\"id\":\"KEN\",\"properties\":{\"name\":\"Kenya\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[40.993,-0.85829],[41.58513,-1.68325],[40.88477,-2.08255],[40.63785,-2.49979],[40.26304,-2.57309],[40.12119,-3.27768],[39.80006,-3.68116],[39.60489,-4.34653],[39.20222,-4.67677],[37.7669,-3.67712],[37.69869,-3.09699],[34.07262,-1.05982],[33.903711,-0.95],[33.893569,0.109814],[34.18,0.515],[34.6721,1.17694],[35.03599,1.90584],[34.59607,3.05374],[34.47913,3.5556],[34.005,4.249885],[34.620196,4.847123],[35.298007,5.506],[35.817448,5.338232],[35.817448,4.776966],[36.159079,4.447864],[36.855093,4.447864],[38.120915,3.598605],[38.43697,3.58851],[38.67114,3.61607],[38.89251,3.50074],[39.559384,3.42206],[39.85494,3.83879],[40.76848,4.25702],[41.1718,3.91909],[41.855083,3.918912],[40.98105,2.78452],[40.993,-0.85829]]]}},{\"type\":\"Feature\",\"id\":\"LBR\",\"properties\":{\"name\":\"Liberia\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-7.712159,4.364566],[-7.974107,4.355755],[-9.004794,4.832419],[-9.91342,5.593561],[-10.765384,6.140711],[-11.438779,6.785917],[-11.199802,7.105846],[-11.146704,7.396706],[-10.695595,7.939464],[-10.230094,8.406206],[-10.016567,8.428504],[-9.755342,8.541055],[-9.33728,7.928534],[-9.403348,7.526905],[-9.208786,7.313921],[-8.926065,7.309037],[-8.722124,7.711674],[-8.439298,7.686043],[-8.485446,7.395208],[-8.385452,6.911801],[-8.60288,6.467564],[-8.311348,6.193033],[-7.993693,6.12619],[-7.570153,5.707352],[-7.539715,5.313345],[-7.635368,5.188159],[-7.712159,4.364566]]]}},{\"type\":\"Feature\",\"id\":\"LBY\",\"properties\":{\"name\":\"Libya\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[14.8513,22.86295],[14.143871,22.491289],[13.581425,23.040506],[11.999506,23.471668],[11.560669,24.097909],[10.771364,24.562532],[10.303847,24.379313],[9.948261,24.936954],[9.910693,25.365455],[9.319411,26.094325],[9.716286,26.512206],[9.629056,27.140953],[9.756128,27.688259],[9.683885,28.144174],[9.859998,28.95999],[9.805634,29.424638],[9.48214,30.307556],[9.970017,30.539325],[10.056575,30.961831],[9.950225,31.37607],[10.636901,31.761421],[10.94479,32.081815],[11.432253,32.368903],[11.488787,33.136996],[12.66331,32.79278],[13.08326,32.87882],[13.91868,32.71196],[15.24563,32.26508],[15.71394,31.37626],[16.61162,31.18218],[18.02109,30.76357],[19.08641,30.26639],[19.57404,30.52582],[20.05335,30.98576],[19.82033,31.75179],[20.13397,32.2382],[20.85452,32.7068],[21.54298,32.8432],[22.89576,32.63858],[23.2368,32.19149],[23.60913,32.18726],[23.9275,32.01667],[24.92114,31.89936],[25.16482,31.56915],[24.80287,31.08929],[24.95762,30.6616],[24.70007,30.04419],[25,29.238655],[25,25.6825],[25,22],[25,20.00304],[23.85,20],[23.83766,19.58047],[19.84926,21.49509],[15.86085,23.40972],[14.8513,22.86295]]]}},{\"type\":\"Feature\",\"id\":\"LSO\",\"properties\":{\"name\":\"Lesotho\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[28.978263,-28.955597],[29.325166,-29.257387],[29.018415,-29.743766],[28.8484,-30.070051],[28.291069,-30.226217],[28.107205,-30.545732],[27.749397,-30.645106],[26.999262,-29.875954],[27.532511,-29.242711],[28.074338,-28.851469],[28.5417,-28.647502],[28.978263,-28.955597]]]}},{\"type\":\"Feature\",\"id\":\"MAR\",\"properties\":{\"name\":\"Morocco\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-5.193863,35.755182],[-4.591006,35.330712],[-3.640057,35.399855],[-2.604306,35.179093],[-2.169914,35.168396],[-1.792986,34.527919],[-1.733455,33.919713],[-1.388049,32.864015],[-1.124551,32.651522],[-1.307899,32.262889],[-2.616605,32.094346],[-3.06898,31.724498],[-3.647498,31.637294],[-3.690441,30.896952],[-4.859646,30.501188],[-5.242129,30.000443],[-6.060632,29.7317],[-7.059228,29.579228],[-8.674116,28.841289],[-8.66559,27.656426],[-8.817809,27.656426],[-8.817828,27.656426],[-8.794884,27.120696],[-9.413037,27.088476],[-9.735343,26.860945],[-10.189424,26.860945],[-10.551263,26.990808],[-11.392555,26.883424],[-11.71822,26.104092],[-12.030759,26.030866],[-12.500963,24.770116],[-13.89111,23.691009],[-14.221168,22.310163],[-14.630833,21.86094],[-14.750955,21.5006],[-17.002962,21.420734],[-17.020428,21.42231],[-16.973248,21.885745],[-16.589137,22.158234],[-16.261922,22.67934],[-16.326414,23.017768],[-15.982611,23.723358],[-15.426004,24.359134],[-15.089332,24.520261],[-14.824645,25.103533],[-14.800926,25.636265],[-14.43994,26.254418],[-13.773805,26.618892],[-13.139942,27.640148],[-13.121613,27.654148],[-12.618837,28.038186],[-11.688919,28.148644],[-10.900957,28.832142],[-10.399592,29.098586],[-9.564811,29.933574],[-9.814718,31.177736],[-9.434793,32.038096],[-9.300693,32.564679],[-8.657476,33.240245],[-7.654178,33.697065],[-6.912544,34.110476],[-6.244342,35.145865],[-5.929994,35.759988],[-5.193863,35.755182]]]}},{\"type\":\"Feature\",\"id\":\"MDG\",\"properties\":{\"name\":\"Madagascar\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[49.543519,-12.469833],[49.808981,-12.895285],[50.056511,-13.555761],[50.217431,-14.758789],[50.476537,-15.226512],[50.377111,-15.706069],[50.200275,-16.000263],[49.860606,-15.414253],[49.672607,-15.710204],[49.863344,-16.451037],[49.774564,-16.875042],[49.498612,-17.106036],[49.435619,-17.953064],[49.041792,-19.118781],[48.548541,-20.496888],[47.930749,-22.391501],[47.547723,-23.781959],[47.095761,-24.94163],[46.282478,-25.178463],[45.409508,-25.601434],[44.833574,-25.346101],[44.03972,-24.988345],[43.763768,-24.460677],[43.697778,-23.574116],[43.345654,-22.776904],[43.254187,-22.057413],[43.433298,-21.336475],[43.893683,-21.163307],[43.89637,-20.830459],[44.374325,-20.072366],[44.464397,-19.435454],[44.232422,-18.961995],[44.042976,-18.331387],[43.963084,-17.409945],[44.312469,-16.850496],[44.446517,-16.216219],[44.944937,-16.179374],[45.502732,-15.974373],[45.872994,-15.793454],[46.312243,-15.780018],[46.882183,-15.210182],[47.70513,-14.594303],[48.005215,-14.091233],[47.869047,-13.663869],[48.293828,-13.784068],[48.84506,-13.089175],[48.863509,-12.487868],[49.194651,-12.040557],[49.543519,-12.469833]]]}},{\"type\":\"Feature\",\"id\":\"MLI\",\"properties\":{\"name\":\"Mali\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-12.17075,14.616834],[-11.834208,14.799097],[-11.666078,15.388208],[-11.349095,15.411256],[-10.650791,15.132746],[-10.086846,15.330486],[-9.700255,15.264107],[-9.550238,15.486497],[-5.537744,15.50169],[-5.315277,16.201854],[-5.488523,16.325102],[-5.971129,20.640833],[-6.453787,24.956591],[-4.923337,24.974574],[-1.550055,22.792666],[1.823228,20.610809],[2.060991,20.142233],[2.683588,19.85623],[3.146661,19.693579],[3.158133,19.057364],[4.267419,19.155265],[4.27021,16.852227],[3.723422,16.184284],[3.638259,15.56812],[2.749993,15.409525],[1.385528,15.323561],[1.015783,14.968182],[0.374892,14.928908],[-0.266257,14.924309],[-0.515854,15.116158],[-1.066363,14.973815],[-2.001035,14.559008],[-2.191825,14.246418],[-2.967694,13.79815],[-3.103707,13.541267],[-3.522803,13.337662],[-4.006391,13.472485],[-4.280405,13.228444],[-4.427166,12.542646],[-5.220942,11.713859],[-5.197843,11.375146],[-5.470565,10.95127],[-5.404342,10.370737],[-5.816926,10.222555],[-6.050452,10.096361],[-6.205223,10.524061],[-6.493965,10.411303],[-6.666461,10.430811],[-6.850507,10.138994],[-7.622759,10.147236],[-7.89959,10.297382],[-8.029944,10.206535],[-8.335377,10.494812],[-8.282357,10.792597],[-8.407311,10.909257],[-8.620321,10.810891],[-8.581305,11.136246],[-8.376305,11.393646],[-8.786099,11.812561],[-8.905265,12.088358],[-9.127474,12.30806],[-9.327616,12.334286],[-9.567912,12.194243],[-9.890993,12.060479],[-10.165214,11.844084],[-10.593224,11.923975],[-10.87083,12.177887],[-11.036556,12.211245],[-11.297574,12.077971],[-11.456169,12.076834],[-11.513943,12.442988],[-11.467899,12.754519],[-11.553398,13.141214],[-11.927716,13.422075],[-12.124887,13.994727],[-12.17075,14.616834]]]}},{\"type\":\"Feature\",\"id\":\"MOZ\",\"properties\":{\"name\":\"Mozambique\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[34.559989,-11.52002],[35.312398,-11.439146],[36.514082,-11.720938],[36.775151,-11.594537],[37.471284,-11.568751],[37.827645,-11.268769],[38.427557,-11.285202],[39.52103,-10.896854],[40.316589,-10.317096],[40.478387,-10.765441],[40.437253,-11.761711],[40.560811,-12.639177],[40.59962,-14.201975],[40.775475,-14.691764],[40.477251,-15.406294],[40.089264,-16.100774],[39.452559,-16.720891],[38.538351,-17.101023],[37.411133,-17.586368],[36.281279,-18.659688],[35.896497,-18.84226],[35.1984,-19.552811],[34.786383,-19.784012],[34.701893,-20.497043],[35.176127,-21.254361],[35.373428,-21.840837],[35.385848,-22.14],[35.562546,-22.09],[35.533935,-23.070788],[35.371774,-23.535359],[35.60747,-23.706563],[35.458746,-24.12261],[35.040735,-24.478351],[34.215824,-24.816314],[33.01321,-25.357573],[32.574632,-25.727318],[32.660363,-26.148584],[32.915955,-26.215867],[32.83012,-26.742192],[32.071665,-26.73382],[31.985779,-26.29178],[31.837778,-25.843332],[31.752408,-25.484284],[31.930589,-24.369417],[31.670398,-23.658969],[31.191409,-22.25151],[32.244988,-21.116489],[32.508693,-20.395292],[32.659743,-20.30429],[32.772708,-19.715592],[32.611994,-19.419383],[32.654886,-18.67209],[32.849861,-17.979057],[32.847639,-16.713398],[32.328239,-16.392074],[31.852041,-16.319417],[31.636498,-16.07199],[31.173064,-15.860944],[30.338955,-15.880839],[30.274256,-15.507787],[30.179481,-14.796099],[33.214025,-13.97186],[33.7897,-14.451831],[34.064825,-14.35995],[34.459633,-14.61301],[34.517666,-15.013709],[34.307291,-15.478641],[34.381292,-16.18356],[35.03381,-16.8013],[35.339063,-16.10744],[35.771905,-15.896859],[35.686845,-14.611046],[35.267956,-13.887834],[34.907151,-13.565425],[34.559989,-13.579998],[34.280006,-12.280025],[34.559989,-11.52002]]]}},{\"type\":\"Feature\",\"id\":\"MRT\",\"properties\":{\"name\":\"Mauritania\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-12.17075,14.616834],[-12.830658,15.303692],[-13.435738,16.039383],[-14.099521,16.304302],[-14.577348,16.598264],[-15.135737,16.587282],[-15.623666,16.369337],[-16.12069,16.455663],[-16.463098,16.135036],[-16.549708,16.673892],[-16.270552,17.166963],[-16.146347,18.108482],[-16.256883,19.096716],[-16.377651,19.593817],[-16.277838,20.092521],[-16.536324,20.567866],[-17.063423,20.999752],[-16.845194,21.333323],[-12.929102,21.327071],[-13.118754,22.77122],[-12.874222,23.284832],[-11.937224,23.374594],[-11.969419,25.933353],[-8.687294,25.881056],[-8.6844,27.395744],[-4.923337,24.974574],[-6.453787,24.956591],[-5.971129,20.640833],[-5.488523,16.325102],[-5.315277,16.201854],[-5.537744,15.50169],[-9.550238,15.486497],[-9.700255,15.264107],[-10.086846,15.330486],[-10.650791,15.132746],[-11.349095,15.411256],[-11.666078,15.388208],[-11.834208,14.799097],[-12.17075,14.616834]]]}},{\"type\":\"Feature\",\"id\":\"MWI\",\"properties\":{\"name\":\"Malawi\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[34.559989,-11.52002],[34.280006,-12.280025],[34.559989,-13.579998],[34.907151,-13.565425],[35.267956,-13.887834],[35.686845,-14.611046],[35.771905,-15.896859],[35.339063,-16.10744],[35.03381,-16.8013],[34.381292,-16.18356],[34.307291,-15.478641],[34.517666,-15.013709],[34.459633,-14.61301],[34.064825,-14.35995],[33.7897,-14.451831],[33.214025,-13.97186],[32.688165,-13.712858],[32.991764,-12.783871],[33.306422,-12.435778],[33.114289,-11.607198],[33.31531,-10.79655],[33.485688,-10.525559],[33.231388,-9.676722],[32.759375,-9.230599],[33.739729,-9.417151],[33.940838,-9.693674],[34.280006,-10.16],[34.559989,-11.52002]]]}},{\"type\":\"Feature\",\"id\":\"NAM\",\"properties\":{\"name\":\"Namibia\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[16.344977,-28.576705],[15.601818,-27.821247],[15.210472,-27.090956],[14.989711,-26.117372],[14.743214,-25.39292],[14.408144,-23.853014],[14.385717,-22.656653],[14.257714,-22.111208],[13.868642,-21.699037],[13.352498,-20.872834],[12.826845,-19.673166],[12.608564,-19.045349],[11.794919,-18.069129],[11.734199,-17.301889],[12.215461,-17.111668],[12.814081,-16.941343],[13.462362,-16.971212],[14.058501,-17.423381],[14.209707,-17.353101],[18.263309,-17.309951],[18.956187,-17.789095],[21.377176,-17.930636],[23.215048,-17.523116],[24.033862,-17.295843],[24.682349,-17.353411],[25.07695,-17.578823],[25.084443,-17.661816],[24.520705,-17.887125],[24.217365,-17.889347],[23.579006,-18.281261],[23.196858,-17.869038],[21.65504,-18.219146],[20.910641,-18.252219],[20.881134,-21.814327],[19.895458,-21.849157],[19.895768,-24.76779],[19.894734,-28.461105],[19.002127,-28.972443],[18.464899,-29.045462],[17.836152,-28.856378],[17.387497,-28.783514],[17.218929,-28.355943],[16.824017,-28.082162],[16.344977,-28.576705]]]}},{\"type\":\"Feature\",\"id\":\"NER\",\"properties\":{\"name\":\"Niger\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[2.154474,11.94015],[2.177108,12.625018],[1.024103,12.851826],[0.993046,13.33575],[0.429928,13.988733],[0.295646,14.444235],[0.374892,14.928908],[1.015783,14.968182],[1.385528,15.323561],[2.749993,15.409525],[3.638259,15.56812],[3.723422,16.184284],[4.27021,16.852227],[4.267419,19.155265],[5.677566,19.601207],[8.572893,21.565661],[11.999506,23.471668],[13.581425,23.040506],[14.143871,22.491289],[14.8513,22.86295],[15.096888,21.308519],[15.471077,21.048457],[15.487148,20.730415],[15.903247,20.387619],[15.685741,19.95718],[15.300441,17.92795],[15.247731,16.627306],[13.972202,15.684366],[13.540394,14.367134],[13.956699,13.996691],[13.954477,13.353449],[14.595781,13.330427],[14.495787,12.859396],[14.213531,12.802035],[14.181336,12.483657],[13.995353,12.461565],[13.318702,13.556356],[13.083987,13.596147],[12.302071,13.037189],[11.527803,13.32898],[10.989593,13.387323],[10.701032,13.246918],[10.114814,13.277252],[9.524928,12.851102],[9.014933,12.826659],[7.804671,13.343527],[7.330747,13.098038],[6.820442,13.115091],[6.445426,13.492768],[5.443058,13.865924],[4.368344,13.747482],[4.107946,13.531216],[3.967283,12.956109],[3.680634,12.552903],[3.61118,11.660167],[2.848643,12.235636],[2.490164,12.233052],[2.154474,11.94015]]]}},{\"type\":\"Feature\",\"id\":\"NGA\",\"properties\":{\"name\":\"Nigeria\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[8.500288,4.771983],[7.462108,4.412108],[7.082596,4.464689],[6.698072,4.240594],[5.898173,4.262453],[5.362805,4.887971],[5.033574,5.611802],[4.325607,6.270651],[3.57418,6.2583],[2.691702,6.258817],[2.749063,7.870734],[2.723793,8.506845],[2.912308,9.137608],[3.220352,9.444153],[3.705438,10.06321],[3.60007,10.332186],[3.797112,10.734746],[3.572216,11.327939],[3.61118,11.660167],[3.680634,12.552903],[3.967283,12.956109],[4.107946,13.531216],[4.368344,13.747482],[5.443058,13.865924],[6.445426,13.492768],[6.820442,13.115091],[7.330747,13.098038],[7.804671,13.343527],[9.014933,12.826659],[9.524928,12.851102],[10.114814,13.277252],[10.701032,13.246918],[10.989593,13.387323],[11.527803,13.32898],[12.302071,13.037189],[13.083987,13.596147],[13.318702,13.556356],[13.995353,12.461565],[14.181336,12.483657],[14.577178,12.085361],[14.468192,11.904752],[14.415379,11.572369],[13.57295,10.798566],[13.308676,10.160362],[13.1676,9.640626],[12.955468,9.417772],[12.753672,8.717763],[12.218872,8.305824],[12.063946,7.799808],[11.839309,7.397042],[11.745774,6.981383],[11.058788,6.644427],[10.497375,7.055358],[10.118277,7.03877],[9.522706,6.453482],[9.233163,6.444491],[8.757533,5.479666],[8.500288,4.771983]]]}},{\"type\":\"Feature\",\"id\":\"RWA\",\"properties\":{\"name\":\"Rwanda\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[30.419105,-1.134659],[30.816135,-1.698914],[30.758309,-2.28725],[30.469696,-2.413858],[29.938359,-2.348487],[29.632176,-2.917858],[29.024926,-2.839258],[29.117479,-2.292211],[29.254835,-2.21511],[29.291887,-1.620056],[29.579466,-1.341313],[29.821519,-1.443322],[30.419105,-1.134659]]]}},{\"type\":\"Feature\",\"id\":\"ESH\",\"properties\":{\"name\":\"Western Sahara\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-8.794884,27.120696],[-8.817828,27.656426],[-8.66559,27.656426],[-8.665124,27.589479],[-8.6844,27.395744],[-8.687294,25.881056],[-11.969419,25.933353],[-11.937224,23.374594],[-12.874222,23.284832],[-13.118754,22.77122],[-12.929102,21.327071],[-16.845194,21.333323],[-17.063423,20.999752],[-17.020428,21.42231],[-17.002962,21.420734],[-14.750955,21.5006],[-14.630833,21.86094],[-14.221168,22.310163],[-13.89111,23.691009],[-12.500963,24.770116],[-12.030759,26.030866],[-11.71822,26.104092],[-11.392555,26.883424],[-10.551263,26.990808],[-10.189424,26.860945],[-9.735343,26.860945],[-9.413037,27.088476],[-8.794884,27.120696]]]}},{\"type\":\"Feature\",\"id\":\"SDN\",\"properties\":{\"name\":\"Sudan\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[33.963393,9.464285],[33.824963,9.484061],[33.842131,9.981915],[33.721959,10.325262],[33.206938,10.720112],[33.086766,11.441141],[33.206938,12.179338],[32.743419,12.248008],[32.67475,12.024832],[32.073892,11.97333],[32.314235,11.681484],[32.400072,11.080626],[31.850716,10.531271],[31.352862,9.810241],[30.837841,9.707237],[29.996639,10.290927],[29.618957,10.084919],[29.515953,9.793074],[29.000932,9.604232],[28.966597,9.398224],[27.97089,9.398224],[27.833551,9.604232],[27.112521,9.638567],[26.752006,9.466893],[26.477328,9.55273],[25.962307,10.136421],[25.790633,10.411099],[25.069604,10.27376],[24.794926,9.810241],[24.537415,8.917538],[24.194068,8.728696],[23.88698,8.61973],[23.805813,8.666319],[23.459013,8.954286],[23.394779,9.265068],[23.55725,9.681218],[23.554304,10.089255],[22.977544,10.714463],[22.864165,11.142395],[22.87622,11.38461],[22.50869,11.67936],[22.49762,12.26024],[22.28801,12.64605],[21.93681,12.58818],[22.03759,12.95546],[22.29658,13.37232],[22.18329,13.78648],[22.51202,14.09318],[22.30351,14.32682],[22.56795,14.94429],[23.02459,15.68072],[23.88689,15.61084],[23.83766,19.58047],[23.85,20],[25,20.00304],[25,22],[29.02,22],[32.9,22],[36.86623,22],[37.18872,21.01885],[36.96941,20.83744],[37.1147,19.80796],[37.48179,18.61409],[37.86276,18.36786],[38.41009,17.998307],[37.904,17.42754],[37.16747,17.26314],[36.85253,16.95655],[36.75389,16.29186],[36.32322,14.82249],[36.42951,14.42211],[36.27022,13.56333],[35.86363,12.57828],[35.26049,12.08286],[34.83163,11.31896],[34.73115,10.91017],[34.25745,10.63009],[33.96162,9.58358],[33.963393,9.464285]]]}},{\"type\":\"Feature\",\"id\":\"SSD\",\"properties\":{\"name\":\"South Sudan\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[33.963393,9.464285],[33.97498,8.68456],[33.8255,8.37916],[33.2948,8.35458],[32.95418,7.78497],[33.56829,7.71334],[34.0751,7.22595],[34.25032,6.82607],[34.70702,6.59422],[35.298007,5.506],[34.620196,4.847123],[34.005,4.249885],[33.39,3.79],[32.68642,3.79232],[31.88145,3.55827],[31.24556,3.7819],[30.83385,3.50917],[29.95349,4.1737],[29.715995,4.600805],[29.159078,4.389267],[28.696678,4.455077],[28.428994,4.287155],[27.979977,4.408413],[27.374226,5.233944],[27.213409,5.550953],[26.465909,5.946717],[26.213418,6.546603],[25.796648,6.979316],[25.124131,7.500085],[25.114932,7.825104],[24.567369,8.229188],[23.88698,8.61973],[24.194068,8.728696],[24.537415,8.917538],[24.794926,9.810241],[25.069604,10.27376],[25.790633,10.411099],[25.962307,10.136421],[26.477328,9.55273],[26.752006,9.466893],[27.112521,9.638567],[27.833551,9.604232],[27.97089,9.398224],[28.966597,9.398224],[29.000932,9.604232],[29.515953,9.793074],[29.618957,10.084919],[29.996639,10.290927],[30.837841,9.707237],[31.352862,9.810241],[31.850716,10.531271],[32.400072,11.080626],[32.314235,11.681484],[32.073892,11.97333],[32.67475,12.024832],[32.743419,12.248008],[33.206938,12.179338],[33.086766,11.441141],[33.206938,10.720112],[33.721959,10.325262],[33.842131,9.981915],[33.824963,9.484061],[33.963393,9.464285]]]}},{\"type\":\"Feature\",\"id\":\"SEN\",\"properties\":{\"name\":\"Senegal\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-16.713729,13.594959],[-17.126107,14.373516],[-17.625043,14.729541],[-17.185173,14.919477],[-16.700706,15.621527],[-16.463098,16.135036],[-16.12069,16.455663],[-15.623666,16.369337],[-15.135737,16.587282],[-14.577348,16.598264],[-14.099521,16.304302],[-13.435738,16.039383],[-12.830658,15.303692],[-12.17075,14.616834],[-12.124887,13.994727],[-11.927716,13.422075],[-11.553398,13.141214],[-11.467899,12.754519],[-11.513943,12.442988],[-11.658301,12.386583],[-12.203565,12.465648],[-12.278599,12.35444],[-12.499051,12.33209],[-13.217818,12.575874],[-13.700476,12.586183],[-15.548477,12.62817],[-15.816574,12.515567],[-16.147717,12.547762],[-16.677452,12.384852],[-16.841525,13.151394],[-15.931296,13.130284],[-15.691001,13.270353],[-15.511813,13.27857],[-15.141163,13.509512],[-14.712197,13.298207],[-14.277702,13.280585],[-13.844963,13.505042],[-14.046992,13.794068],[-14.376714,13.62568],[-14.687031,13.630357],[-15.081735,13.876492],[-15.39877,13.860369],[-15.624596,13.623587],[-16.713729,13.594959]]]}},{\"type\":\"Feature\",\"id\":\"SLE\",\"properties\":{\"name\":\"Sierra Leone\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[-11.438779,6.785917],[-11.708195,6.860098],[-12.428099,7.262942],[-12.949049,7.798646],[-13.124025,8.163946],[-13.24655,8.903049],[-12.711958,9.342712],[-12.596719,9.620188],[-12.425929,9.835834],[-12.150338,9.858572],[-11.917277,10.046984],[-11.117481,10.045873],[-10.839152,9.688246],[-10.622395,9.26791],[-10.65477,8.977178],[-10.494315,8.715541],[-10.505477,8.348896],[-10.230094,8.406206],[-10.695595,7.939464],[-11.146704,7.396706],[-11.199802,7.105846],[-11.438779,6.785917]]]}},{\"type\":\"Feature\",\"id\":\"-99\",\"properties\":{\"name\":\"Somaliland\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[48.93813,9.451749],[48.486736,8.837626],[47.78942,8.003],[46.948328,7.996877],[43.67875,9.18358],[43.296975,9.540477],[42.92812,10.02194],[42.55876,10.57258],[42.776852,10.926879],[43.145305,11.46204],[43.47066,11.27771],[43.666668,10.864169],[44.117804,10.445538],[44.614259,10.442205],[45.556941,10.698029],[46.645401,10.816549],[47.525658,11.127228],[48.021596,11.193064],[48.378784,11.375482],[48.948206,11.410622],[48.942005,11.394266],[48.938491,10.982327],[48.938233,9.9735],[48.93813,9.451749]]]}},{\"type\":\"Feature\",\"id\":\"SOM\",\"properties\":{\"name\":\"Somalia\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[49.72862,11.5789],[50.25878,11.67957],[50.73202,12.0219],[51.1112,12.02464],[51.13387,11.74815],[51.04153,11.16651],[51.04531,10.6409],[50.83418,10.27972],[50.55239,9.19874],[50.07092,8.08173],[49.4527,6.80466],[48.59455,5.33911],[47.74079,4.2194],[46.56476,2.85529],[45.56399,2.04576],[44.06815,1.05283],[43.13597,0.2922],[42.04157,-0.91916],[41.81095,-1.44647],[41.58513,-1.68325],[40.993,-0.85829],[40.98105,2.78452],[41.855083,3.918912],[42.12861,4.23413],[42.76967,4.25259],[43.66087,4.95755],[44.9636,5.00162],[47.78942,8.003],[48.486736,8.837626],[48.93813,9.451749],[48.938233,9.9735],[48.938491,10.982327],[48.942005,11.394266],[48.948205,11.410617],[49.26776,11.43033],[49.72862,11.5789]]]}},{\"type\":\"Feature\",\"id\":\"SWZ\",\"properties\":{\"name\":\"Swaziland\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[32.071665,-26.73382],[31.86806,-27.177927],[31.282773,-27.285879],[30.685962,-26.743845],[30.676609,-26.398078],[30.949667,-26.022649],[31.04408,-25.731452],[31.333158,-25.660191],[31.837778,-25.843332],[31.985779,-26.29178],[32.071665,-26.73382]]]}},{\"type\":\"Feature\",\"id\":\"TCD\",\"properties\":{\"name\":\"Chad\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[14.495787,12.859396],[14.595781,13.330427],[13.954477,13.353449],[13.956699,13.996691],[13.540394,14.367134],[13.97217,15.68437],[15.247731,16.627306],[15.300441,17.92795],[15.685741,19.95718],[15.903247,20.387619],[15.487148,20.730415],[15.47106,21.04845],[15.096888,21.308519],[14.8513,22.86295],[15.86085,23.40972],[19.84926,21.49509],[23.83766,19.58047],[23.88689,15.61084],[23.02459,15.68072],[22.56795,14.94429],[22.30351,14.32682],[22.51202,14.09318],[22.18329,13.78648],[22.29658,13.37232],[22.03759,12.95546],[21.93681,12.58818],[22.28801,12.64605],[22.49762,12.26024],[22.50869,11.67936],[22.87622,11.38461],[22.864165,11.142395],[22.231129,10.971889],[21.723822,10.567056],[21.000868,9.475985],[20.059685,9.012706],[19.094008,9.074847],[18.81201,8.982915],[18.911022,8.630895],[18.389555,8.281304],[17.96493,7.890914],[16.705988,7.508328],[16.456185,7.734774],[16.290562,7.754307],[16.106232,7.497088],[15.27946,7.421925],[15.436092,7.692812],[15.120866,8.38215],[14.979996,8.796104],[14.544467,8.965861],[13.954218,9.549495],[14.171466,10.021378],[14.627201,9.920919],[14.909354,9.992129],[15.467873,9.982337],[14.923565,10.891325],[14.960152,11.555574],[14.89336,12.21905],[14.495787,12.859396]]]}},{\"type\":\"Feature\",\"id\":\"TGO\",\"properties\":{\"name\":\"Togo\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[1.865241,6.142158],[1.060122,5.928837],[0.836931,6.279979],[0.570384,6.914359],[0.490957,7.411744],[0.712029,8.312465],[0.461192,8.677223],[0.365901,9.465004],[0.36758,10.191213],[-0.049785,10.706918],[0.023803,11.018682],[0.899563,10.997339],[0.772336,10.470808],[1.077795,10.175607],[1.425061,9.825395],[1.463043,9.334624],[1.664478,9.12859],[1.618951,6.832038],[1.865241,6.142158]]]}},{\"type\":\"Feature\",\"id\":\"TUN\",\"properties\":{\"name\":\"Tunisia\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[9.48214,30.307556],[9.055603,32.102692],[8.439103,32.506285],[8.430473,32.748337],[7.612642,33.344115],[7.524482,34.097376],[8.140981,34.655146],[8.376368,35.479876],[8.217824,36.433177],[8.420964,36.946427],[9.509994,37.349994],[10.210002,37.230002],[10.18065,36.724038],[11.028867,37.092103],[11.100026,36.899996],[10.600005,36.41],[10.593287,35.947444],[10.939519,35.698984],[10.807847,34.833507],[10.149593,34.330773],[10.339659,33.785742],[10.856836,33.76874],[11.108501,33.293343],[11.488787,33.136996],[11.432253,32.368903],[10.94479,32.081815],[10.636901,31.761421],[9.950225,31.37607],[10.056575,30.961831],[9.970017,30.539325],[9.48214,30.307556]]]}},{\"type\":\"Feature\",\"id\":\"UGA\",\"properties\":{\"name\":\"Uganda\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[31.86617,-1.02736],[30.76986,-1.01455],[30.419105,-1.134659],[29.821519,-1.443322],[29.579466,-1.341313],[29.587838,-0.587406],[29.8195,-0.2053],[29.875779,0.59738],[30.086154,1.062313],[30.468508,1.583805],[30.85267,1.849396],[31.174149,2.204465],[30.77332,2.33989],[30.83385,3.50917],[31.24556,3.7819],[31.88145,3.55827],[32.68642,3.79232],[33.39,3.79],[34.005,4.249885],[34.47913,3.5556],[34.59607,3.05374],[35.03599,1.90584],[34.6721,1.17694],[34.18,0.515],[33.893569,0.109814],[33.903711,-0.95],[31.86617,-1.02736]]]}},{\"type\":\"Feature\",\"id\":\"ZAF\",\"properties\":{\"name\":\"South Africa\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[31.521001,-29.257387],[31.325561,-29.401978],[30.901763,-29.909957],[30.622813,-30.423776],[30.055716,-31.140269],[28.925553,-32.172041],[28.219756,-32.771953],[27.464608,-33.226964],[26.419452,-33.61495],[25.909664,-33.66704],[25.780628,-33.944646],[25.172862,-33.796851],[24.677853,-33.987176],[23.594043,-33.794474],[22.988189,-33.916431],[22.574157,-33.864083],[21.542799,-34.258839],[20.689053,-34.417175],[20.071261,-34.795137],[19.616405,-34.819166],[19.193278,-34.462599],[18.855315,-34.444306],[18.424643,-33.997873],[18.377411,-34.136521],[18.244499,-33.867752],[18.25008,-33.281431],[17.92519,-32.611291],[18.24791,-32.429131],[18.221762,-31.661633],[17.566918,-30.725721],[17.064416,-29.878641],[17.062918,-29.875954],[16.344977,-28.576705],[16.824017,-28.082162],[17.218929,-28.355943],[17.387497,-28.783514],[17.836152,-28.856378],[18.464899,-29.045462],[19.002127,-28.972443],[19.894734,-28.461105],[19.895768,-24.76779],[20.165726,-24.917962],[20.758609,-25.868136],[20.66647,-26.477453],[20.889609,-26.828543],[21.605896,-26.726534],[22.105969,-26.280256],[22.579532,-25.979448],[22.824271,-25.500459],[23.312097,-25.26869],[23.73357,-25.390129],[24.211267,-25.670216],[25.025171,-25.71967],[25.664666,-25.486816],[25.765849,-25.174845],[25.941652,-24.696373],[26.485753,-24.616327],[26.786407,-24.240691],[27.11941,-23.574323],[28.017236,-22.827754],[29.432188,-22.091313],[29.839037,-22.102216],[30.322883,-22.271612],[30.659865,-22.151567],[31.191409,-22.25151],[31.670398,-23.658969],[31.930589,-24.369417],[31.752408,-25.484284],[31.837778,-25.843332],[31.333158,-25.660191],[31.04408,-25.731452],[30.949667,-26.022649],[30.676609,-26.398078],[30.685962,-26.743845],[31.282773,-27.285879],[31.86806,-27.177927],[32.071665,-26.73382],[32.83012,-26.742192],[32.580265,-27.470158],[32.462133,-28.301011],[32.203389,-28.752405],[31.521001,-29.257387]],[[28.978263,-28.955597],[28.5417,-28.647502],[28.074338,-28.851469],[27.532511,-29.242711],[26.999262,-29.875954],[27.749397,-30.645106],[28.107205,-30.545732],[28.291069,-30.226217],[28.8484,-30.070051],[29.018415,-29.743766],[29.325166,-29.257387],[28.978263,-28.955597]]]}},{\"type\":\"Feature\",\"id\":\"ZMB\",\"properties\":{\"name\":\"Zambia\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[32.759375,-9.230599],[33.231388,-9.676722],[33.485688,-10.525559],[33.31531,-10.79655],[33.114289,-11.607198],[33.306422,-12.435778],[32.991764,-12.783871],[32.688165,-13.712858],[33.214025,-13.97186],[30.179481,-14.796099],[30.274256,-15.507787],[29.516834,-15.644678],[28.947463,-16.043051],[28.825869,-16.389749],[28.467906,-16.4684],[27.598243,-17.290831],[27.044427,-17.938026],[26.706773,-17.961229],[26.381935,-17.846042],[25.264226,-17.73654],[25.084443,-17.661816],[25.07695,-17.578823],[24.682349,-17.353411],[24.033862,-17.295843],[23.215048,-17.523116],[22.562478,-16.898451],[21.887843,-16.08031],[21.933886,-12.898437],[24.016137,-12.911046],[23.930922,-12.565848],[24.079905,-12.191297],[23.904154,-11.722282],[24.017894,-11.237298],[23.912215,-10.926826],[24.257155,-10.951993],[24.314516,-11.262826],[24.78317,-11.238694],[25.418118,-11.330936],[25.75231,-11.784965],[26.553088,-11.92444],[27.16442,-11.608748],[27.388799,-12.132747],[28.155109,-12.272481],[28.523562,-12.698604],[28.934286,-13.248958],[29.699614,-13.257227],[29.616001,-12.178895],[29.341548,-12.360744],[28.642417,-11.971569],[28.372253,-11.793647],[28.49607,-10.789884],[28.673682,-9.605925],[28.449871,-9.164918],[28.734867,-8.526559],[29.002912,-8.407032],[30.346086,-8.238257],[30.740015,-8.340007],[31.157751,-8.594579],[31.556348,-8.762049],[32.191865,-8.930359],[32.759375,-9.230599]]]}},{\"type\":\"Feature\",\"id\":\"ZWE\",\"properties\":{\"name\":\"Zimbabwe\"},\"geometry\":{\"type\":\"Polygon\",\"coordinates\":[[[31.191409,-22.25151],[30.659865,-22.151567],[30.322883,-22.271612],[29.839037,-22.102216],[29.432188,-22.091313],[28.794656,-21.639454],[28.02137,-21.485975],[27.727228,-20.851802],[27.724747,-20.499059],[27.296505,-20.39152],[26.164791,-19.293086],[25.850391,-18.714413],[25.649163,-18.536026],[25.264226,-17.73654],[26.381935,-17.846042],[26.706773,-17.961229],[27.044427,-17.938026],[27.598243,-17.290831],[28.467906,-16.4684],[28.825869,-16.389749],[28.947463,-16.043051],[29.516834,-15.644678],[30.274256,-15.507787],[30.338955,-15.880839],[31.173064,-15.860944],[31.636498,-16.07199],[31.852041,-16.319417],[32.328239,-16.392074],[32.847639,-16.713398],[32.849861,-17.979057],[32.654886,-18.67209],[32.611994,-19.419383],[32.772708,-19.715592],[32.659743,-20.30429],[32.508693,-20.395292],[32.244988,-21.116489],[31.191409,-22.25151]]]}}]");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/client-portfolio.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "portfolioCategories",
    ()=>portfolioCategories,
    "portfolioClients",
    ()=>portfolioClients
]);
const portfolioCategories = [
    "All",
    "Companies",
    "Events",
    "Foundations",
    "Personal Brands",
    "Podcasts"
];
const portfolioClients = [
    {
        name: "Afriex",
        category: "Companies",
        logo: "/images/clients/afriex.svg"
    },
    {
        name: "Dinku Transnational",
        category: "Companies",
        logo: "/images/clients/dinku.png",
        dark: true
    },
    {
        name: "HostessNG",
        category: "Companies",
        logo: "/images/clients/hostessng.png",
        dark: true
    },
    {
        name: "Loud Choir Africa",
        category: "Companies",
        logo: "/images/clients/loud.png",
        dark: true
    },
    {
        name: "DDT Autos",
        category: "Companies",
        logo: "/images/clients/ddt-autos.png",
        dark: true
    },
    {
        name: "Popcentral Television",
        category: "Companies"
    },
    {
        name: "Wedding TV Channel",
        category: "Companies"
    },
    {
        name: "Play Central",
        category: "Companies"
    },
    {
        name: "Hoardings Africa",
        category: "Companies",
        logo: "/images/clients/hoardings.svg"
    },
    {
        name: "Maison86",
        category: "Companies",
        logo: "/images/clients/maison86.jpeg"
    },
    {
        name: "Kitchen 86",
        category: "Companies",
        logo: "/images/clients/kitchen86.jpg",
        dark: true
    },
    {
        name: "mediaReach OMD",
        category: "Companies",
        logo: "/images/case-studies/mediareach.png"
    },
    {
        name: "Lounge Network",
        category: "Companies",
        logo: "/images/clients/lounge.png",
        dark: true,
        background: "black"
    },
    {
        name: "Ojavendor",
        category: "Companies"
    },
    {
        name: "Signal",
        category: "Companies",
        logo: "/images/clients/signal.png"
    },
    {
        name: "Zutari",
        category: "Companies"
    },
    {
        name: "Play With Stephen (PWS)",
        category: "Companies",
        logo: "/images/clients/pws.png",
        dark: true
    },
    {
        name: "Talentville Africa",
        category: "Companies",
        logo: "/images/clients/talentville.png",
        dark: true
    },
    {
        name: "Olston Foundation",
        category: "Companies",
        logo: "/images/clients/olston-foundation.png",
        dark: true
    },
    {
        name: "MacMannie Group",
        category: "Companies",
        logo: "/images/clients/macmannie.png"
    },
    {
        name: "communiTEEbyeba",
        category: "Events",
        logo: "/images/clients/communitee-by-eba.png",
        dark: true
    },
    {
        name: "Play With Stephen (PWS)",
        category: "Events",
        logo: "/images/clients/pws.png",
        dark: true
    },
    {
        name: "Omodaadaa Foundation",
        category: "Foundations",
        logo: "/images/clients/omodaa-dada-foundation.jpeg",
        dark: true
    },
    {
        name: "EBA Foundation",
        category: "Foundations"
    },
    {
        name: "Ann Obaseki",
        category: "Personal Brands",
        logo: "/images/clients/ann-obaseki.png",
        dark: true
    },
    {
        name: "Stephen Onaivi",
        category: "Personal Brands",
        logo: "/images/clients/stephen-onaivi.png",
        dark: true
    },
    {
        name: "Tega Agbosa",
        category: "Personal Brands",
        portrait: "/images/testimonials/tega-agbosa.webp"
    },
    {
        name: "Dami Dawson",
        category: "Personal Brands"
    },
    {
        name: "Omoniyi Dada",
        category: "Personal Brands",
        logo: "/images/clients/omoniyi-dada.jpg",
        dark: true
    },
    {
        name: "Yinka Adebayo",
        category: "Personal Brands"
    },
    {
        name: "Ope Filani",
        category: "Personal Brands"
    },
    {
        name: "Oscar Oyekan",
        category: "Personal Brands"
    },
    {
        name: "Temitope Rusenwe",
        category: "Personal Brands"
    },
    {
        name: "It’s a Wrap",
        category: "Podcasts"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/global-footprint.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "globalFootprint",
    ()=>globalFootprint
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2d$portfolio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/client-portfolio.ts [app-client] (ecmascript)");
;
function client(name) {
    const entry = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2d$portfolio$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["portfolioClients"].find((item)=>item.name === name);
    if (!entry) throw new Error(`Unknown footprint client: ${name}`);
    return entry;
}
const afriex = client("Afriex");
const pws = client("Play With Stephen (PWS)");
const communitee = client("communiTEEbyeba");
const stephen = client("Stephen Onaivi");
const globalFootprint = [
    {
        id: "nigeria",
        label: "Nigeria",
        country: "Nigeria",
        coordinates: [
            8,
            9
        ],
        clients: [
            afriex,
            client("mediaReach OMD"),
            client("HostessNG"),
            client("Loud Choir Africa"),
            client("DDT Autos"),
            client("Hoardings Africa"),
            client("Maison86"),
            client("Lounge Network"),
            client("Signal"),
            client("Zutari"),
            pws,
            client("Talentville Africa"),
            communitee,
            client("EBA Foundation"),
            client("Olston Foundation"),
            client("Ann Obaseki"),
            stephen,
            client("Omoniyi Dada")
        ]
    },
    {
        id: "ghana",
        label: "Ghana",
        country: "Ghana",
        coordinates: [
            -1.5,
            7.9
        ],
        clients: [
            pws,
            stephen,
            afriex
        ]
    },
    {
        id: "south-africa",
        label: "South Africa",
        country: "South Africa",
        coordinates: [
            25,
            -29
        ],
        clients: [
            communitee,
            afriex,
            client("Omoniyi Dada"),
            client("Omodaadaa Foundation")
        ]
    },
    {
        id: "cotonou",
        label: "Cotonou, Benin",
        country: "Benin",
        coordinates: [
            2.4,
            6.4
        ],
        clients: [
            communitee,
            afriex,
            pws,
            client("Hoardings Africa")
        ]
    },
    {
        id: "dubai",
        label: "Dubai, UAE",
        country: "United Arab Emirates",
        coordinates: [
            55.3,
            25.2
        ],
        clients: [
            client("Dinku Transnational")
        ]
    },
    {
        id: "kenya",
        label: "Kenya",
        country: "Kenya",
        coordinates: [
            38,
            0.2
        ],
        clients: [
            afriex,
            communitee
        ]
    },
    {
        id: "uk",
        label: "United Kingdom",
        country: "United Kingdom",
        coordinates: [
            -2,
            54
        ],
        clients: [
            {
                name: "Queen Margret",
                category: "Personal Brands"
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/image-manifest.json.[json].cjs [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "name": "home-about-collage",
        "source": "home",
        "x": 175,
        "y": 255,
        "src": "/images/home-about-collage.png",
        "width": 661,
        "height": 509
    },
    {
        "name": "sector-impact",
        "source": "home",
        "x": 23,
        "y": 774,
        "src": "/images/sector-impact.png",
        "width": 578,
        "height": 218
    },
    {
        "name": "sector-media",
        "source": "home",
        "x": 184,
        "y": 774,
        "src": "/images/sector-media.png",
        "width": 574,
        "height": 218
    },
    {
        "name": "sector-corporate",
        "source": "home",
        "x": 23,
        "y": 869,
        "src": "/images/sector-corporate.png",
        "width": 578,
        "height": 222
    },
    {
        "name": "sector-culture",
        "source": "home",
        "x": 184,
        "y": 869,
        "src": "/images/sector-culture.png",
        "width": 574,
        "height": 222
    },
    {
        "name": "home-founder",
        "source": "home",
        "x": 26,
        "y": 1386,
        "src": "/images/home-founder.webp",
        "width": 464,
        "height": 722
    },
    {
        "name": "testimonial-portrait-1",
        "source": "home",
        "x": 171.1,
        "y": 1677.7,
        "src": "/images/testimonial-portrait-1.png",
        "width": 103,
        "height": 103
    },
    {
        "name": "testimonial-portrait-2",
        "source": "home",
        "x": 279.7,
        "y": 1682.8,
        "src": "/images/testimonial-portrait-2.png",
        "width": 76,
        "height": 76
    },
    {
        "name": "testimonial-portrait-3",
        "source": "home",
        "x": 73.2,
        "y": 1684.5,
        "src": "/images/testimonial-portrait-3.png",
        "width": 76,
        "height": 76
    },
    {
        "name": "story-hero",
        "source": "about",
        "x": 239,
        "y": 49,
        "src": "/images/story-hero.webp",
        "width": 621,
        "height": 701
    },
    {
        "name": "story-origin-collage",
        "source": "about",
        "x": 28,
        "y": 326,
        "src": "/images/story-origin-collage.webp",
        "width": 656,
        "height": 578
    },
    {
        "name": "work-event-amplification",
        "source": "about",
        "x": 28,
        "y": 1270,
        "src": "/images/work-event-amplification.png",
        "width": 400,
        "height": 340
    },
    {
        "name": "work-media-relations",
        "source": "about",
        "x": 168,
        "y": 1242,
        "src": "/images/work-media-relations.png",
        "width": 242,
        "height": 423
    },
    {
        "name": "work-brand-strategy",
        "source": "about",
        "x": 254,
        "y": 1290,
        "src": "/images/work-brand-strategy.png",
        "width": 280,
        "height": 280
    },
    {
        "name": "work-content-production",
        "source": "about",
        "x": 353,
        "y": 1317,
        "src": "/images/work-content-production.png",
        "width": 200,
        "height": 200
    },
    {
        "name": "work-pr",
        "source": "about",
        "x": 426,
        "y": 1270,
        "src": "/images/work-pr.png",
        "width": 119,
        "height": 340
    },
    {
        "name": "story-contact-event",
        "source": "about",
        "x": 255,
        "y": 1608,
        "src": "/images/story-contact-event.webp",
        "width": 561,
        "height": 522
    },
    {
        "name": "founder-hero",
        "source": "founder",
        "x": 243,
        "y": 50,
        "src": "/images/founder-hero.webp",
        "width": 544,
        "height": 758
    },
    {
        "name": "founder-portrait",
        "source": "founder",
        "x": 31,
        "y": 364,
        "src": "/images/founder-portrait.png",
        "width": 440,
        "height": 683
    },
    {
        "name": "about-brand-sign",
        "source": "home",
        "x": 176,
        "y": 267,
        "src": "/images/about-brand-sign.png",
        "width": 324,
        "height": 353
    },
    {
        "name": "about-event-notebook",
        "source": "home",
        "x": 257,
        "y": 299,
        "src": "/images/about-event-notebook.png",
        "width": 320,
        "height": 320
    },
    {
        "name": "story-strategy-meeting",
        "source": "about",
        "x": 28,
        "y": 326,
        "src": "/images/story-strategy-meeting.webp",
        "width": 558,
        "height": 578
    },
    {
        "name": "story-production-detail",
        "source": "about",
        "x": 162,
        "y": 408,
        "src": "/images/story-production-detail.png",
        "width": 254,
        "height": 194
    },
    {
        "name": "team-reference-founder",
        "source": "about",
        "x": 28,
        "y": 683,
        "src": "/images/team-reference-founder.png",
        "width": 382,
        "height": 707
    },
    {
        "name": "team-reference-gbotemi",
        "source": "about",
        "x": 175,
        "y": 692,
        "src": "/images/team-reference-gbotemi.png",
        "width": 385,
        "height": 268
    },
    {
        "name": "team-reference-oluwatosin",
        "source": "about",
        "x": 330,
        "y": 692,
        "src": "/images/team-reference-oluwatosin.png",
        "width": 382,
        "height": 268
    },
    {
        "name": "team-reference-damian",
        "source": "about",
        "x": 175,
        "y": 833,
        "src": "/images/team-reference-damian.png",
        "width": 385,
        "height": 268
    },
    {
        "name": "team-reference-perfect",
        "source": "about",
        "x": 330,
        "y": 833,
        "src": "/images/team-reference-perfect.png",
        "width": 382,
        "height": 268
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/site-images.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSourceImage",
    ()=>getSourceImage,
    "teamPortraits",
    ()=>teamPortraits
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$image$2d$manifest$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/image-manifest.json.[json].cjs [app-client] (ecmascript)");
;
function getSourceImage(source, x, y) {
    const asset = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$image$2d$manifest$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].find((image)=>image.source === source && image.x === x && image.y === y);
    if (!asset) throw new Error(`No image is configured for ${source}:${x},${y}`);
    return asset;
}
const teamPortraits = {
    Eniola: "/images/founder-portrait.png",
    Gbotemi: "/images/team/gbotemi.jpg",
    Oluwatosin: null,
    Damian: "/images/team/damian.png",
    Perfect: "/images/team/perfect.png",
    Zainab: null,
    Skeng: null
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/testimonials.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Supplied client quotes and portraits. Update this list when a testimonial changes.
__turbopack_context__.s([
    "testimonials",
    ()=>testimonials
]);
const testimonials = [
    {
        name: "Tega Agbosa",
        role: "CEO, Dinku Transactional",
        text: "Every touch point exceeded my expectation.",
        portrait: "/images/testimonials/tega-agbosa.webp"
    },
    {
        name: "Miss Amarachi",
        role: "Founder, Hostessng",
        text: "EBA works like they are in the future and the rest of us are catching up.",
        portrait: "/images/testimonials/amarachi-pen-240x300.webp"
    },
    {
        name: "Ann Obaseki",
        role: "Founder, Talentville Africa & Loud Urban Choir",
        text: "Their attention to details and crisis management is unmatched.",
        portrait: "/images/testimonials/ann-obaseki-240x300.webp"
    },
    {
        name: "Stephen Onaivi",
        role: "Founder, Play With Stephen Golf Tournament & Olston’s Foundation",
        text: "People now recognize my page as one of the leading golf platforms in Nigeria.",
        portrait: "/images/testimonials/stephen-onaivi-240x300.webp"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/world-map.json.[json].cjs [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("[{\"name\":\"Afghanistan\",\"path\":\"M482.4,98.7 L484.5,99.5 L486.0,99.2 L486.4,98.3 L488.0,98.0 L489.1,97.4 L489.5,95.8 L491.2,95.4 L491.5,94.7 L492.4,95.2 L493.0,95.3 L494.2,95.3 L495.7,95.7 L496.3,96.0 L497.7,95.3 L498.4,95.7 L499.0,94.8 L500.2,94.8 L500.5,94.5 L500.8,93.7 L501.6,93.0 L502.7,93.5 L502.5,94.1 L503.1,94.2 L502.9,95.9 L503.7,96.5 L504.4,96.1 L505.3,95.9 L506.5,95.0 L507.9,95.2 L510.0,95.2 L510.3,95.7 L509.2,96.0 L508.1,96.3 L505.8,96.6 L503.7,97.0 L502.5,97.9 L503.0,98.7 L503.2,99.7 L502.2,100.5 L502.3,101.3 L501.8,102.0 L499.9,102.0 L500.6,103.3 L499.4,103.8 L498.5,105.0 L498.6,106.2 L497.9,106.8 L497.1,106.6 L495.6,106.8 L495.4,107.4 L493.9,107.4 L492.8,108.5 L492.7,110.2 L490.1,111.1 L488.7,110.9 L488.3,111.3 L487.1,111.1 L485.1,111.4 L481.7,110.3 L483.6,108.5 L483.4,107.2 L481.9,106.9 L481.7,105.6 L481.1,104.0 L481.9,102.9 L481.1,102.6 L481.6,101.2 L482.4,98.7Z\"},{\"name\":\"Angola\",\"path\":\"M392.7,181.8 L393.1,183.2 L393.7,184.4 L394.2,185.1 L394.9,186.1 L396.3,186.0 L396.9,185.7 L398.0,186.0 L398.3,185.5 L398.8,184.3 L400.1,184.2 L400.2,183.9 L401.2,183.9 L401.0,184.6 L403.5,184.6 L403.5,185.8 L403.9,186.6 L403.6,187.8 L403.8,189.0 L404.4,189.8 L404.3,192.2 L404.8,192.0 L405.7,192.0 L406.9,191.7 L407.8,191.9 L408.0,192.5 L407.8,193.4 L408.2,194.4 L407.9,195.1 L408.0,195.8 L403.9,195.8 L403.8,202.2 L405.1,203.8 L406.4,205.0 L402.8,205.9 L397.9,205.6 L396.5,204.6 L388.4,204.7 L388.1,204.8 L386.9,203.9 L385.6,203.9 L384.4,204.2 L383.5,204.6 L383.3,203.3 L383.6,201.6 L384.2,199.8 L384.4,198.9 L385.0,197.1 L385.5,196.3 L386.6,195.0 L387.3,194.1 L387.5,192.6 L387.4,191.5 L386.8,190.7 L386.2,189.5 L385.8,188.3 L385.9,187.9 L386.5,187.1 L385.9,185.2 L385.5,183.9 L384.5,182.6 L384.6,182.2 L385.5,181.9 L386.0,182.0 L386.8,181.7 L392.7,181.8ZM384.9,181.4 L384.4,181.6 L383.8,180.1 L384.6,179.2 L385.2,178.9 L386.0,179.6 L385.3,180.0 L384.9,180.5 L384.9,181.4Z\"},{\"name\":\"Albania\",\"path\":\"M401.2,86.3 L400.9,87.0 L401.2,87.8 L402.0,88.3 L402.0,88.8 L401.3,89.1 L401.2,89.8 L400.3,90.8 L400.0,90.6 L399.9,90.2 L398.8,89.5 L398.6,88.5 L398.8,87.2 L399.1,86.6 L398.7,86.2 L398.6,85.6 L399.5,84.6 L399.6,85.0 L400.1,84.8 L400.6,85.4 L401.0,85.6 L401.2,86.3Z\"},{\"name\":\"United Arab Emirates\",\"path\":\"M463.2,121.5 L463.5,121.4 L463.6,122.0 L465.2,121.6 L466.8,121.7 L468.0,121.8 L469.4,120.4 L470.9,119.1 L472.1,117.9 L472.5,118.6 L472.8,120.2 L471.8,120.2 L471.6,121.5 L472.0,121.7 L471.1,122.1 L471.1,123.0 L470.5,123.8 L470.4,124.6 L470.0,125.0 L464.0,124.0 L463.2,122.0 L463.2,121.5Z\"},{\"name\":\"Argentina\",\"path\":\"M229.0,280.4 L227.1,280.5 L226.1,279.8 L224.9,279.7 L222.7,279.7 L222.7,275.3 L223.5,276.2 L224.5,277.7 L227.1,278.9 L229.9,279.4 L229.0,280.4ZM230.1,214.2 L231.2,215.6 L232.0,214.0 L234.3,214.1 L234.6,214.5 L238.3,217.8 L239.9,218.1 L242.4,219.5 L244.4,220.3 L244.7,221.2 L242.8,224.2 L244.8,224.8 L247.0,225.1 L248.6,224.8 L250.4,223.2 L250.7,221.5 L251.7,221.1 L252.7,222.2 L252.7,223.8 L251.0,224.9 L249.7,225.8 L247.4,227.7 L244.7,230.4 L244.3,232.0 L243.7,234.1 L243.7,236.1 L243.3,236.5 L243.1,237.8 L243.0,238.9 L245.5,240.6 L245.3,242.0 L246.5,242.8 L246.4,243.8 L244.5,246.4 L241.5,247.4 L237.5,247.9 L235.3,247.7 L235.7,248.8 L235.3,250.3 L235.7,251.4 L234.5,252.1 L232.5,252.3 L230.5,251.6 L229.8,252.1 L230.0,254.1 L231.4,254.7 L232.5,254.1 L233.1,255.1 L231.2,255.7 L229.6,257.0 L229.3,259.0 L228.9,260.1 L227.0,260.1 L225.4,261.1 L224.8,262.6 L226.8,264.1 L228.7,264.5 L228.0,266.3 L225.7,267.4 L224.4,269.7 L222.5,270.5 L221.7,271.5 L222.4,273.5 L223.7,274.7 L222.9,274.6 L221.0,274.3 L216.2,274.0 L215.3,272.9 L215.4,271.4 L214.0,271.5 L213.3,270.8 L213.2,268.6 L214.7,267.8 L215.3,266.5 L215.1,265.5 L216.2,263.8 L216.9,261.1 L216.7,259.9 L217.6,259.6 L217.3,258.8 L216.4,258.4 L217.1,257.6 L216.2,256.8 L215.7,254.5 L216.5,254.1 L216.2,251.7 L216.6,249.6 L217.2,247.8 L218.4,247.1 L217.8,245.2 L217.8,243.3 L219.3,242.0 L219.2,240.3 L220.4,238.4 L220.4,236.5 L219.9,236.2 L218.9,232.7 L220.2,230.7 L220.0,228.7 L220.7,226.9 L222.0,225.0 L223.4,223.8 L222.8,223.0 L223.2,222.4 L223.2,219.0 L225.3,218.1 L226.0,216.0 L225.8,215.5 L227.5,213.7 L230.1,214.2Z\"},{\"name\":\"Armenia\",\"path\":\"M447.2,87.8 L449.9,87.5 L450.4,88.0 L451.1,88.4 L450.7,88.9 L451.8,89.6 L451.2,90.2 L452.1,90.7 L453.0,91.1 L453.0,92.5 L452.3,92.5 L451.5,91.4 L451.5,91.1 L450.6,91.1 L450.0,90.5 L449.6,90.6 L448.8,90.0 L447.3,89.5 L447.5,88.5 L447.2,87.8Z\"},{\"name\":\"Fr. S. Antarctic Lands\",\"path\":\"M497.9,267.2 L499.2,267.9 L501.1,268.1 L501.1,268.5 L500.6,269.4 L497.5,269.6 L497.4,268.5 L497.7,267.7 L497.9,267.2Z\"},{\"name\":\"Australia\",\"path\":\"M650.8,251.6 L652.7,252.3 L653.8,252.0 L655.4,251.6 L656.6,251.8 L656.7,254.1 L656.0,254.8 L655.8,256.4 L655.1,255.9 L653.7,257.3 L653.3,257.2 L652.1,257.1 L650.9,255.4 L650.6,254.1 L649.4,252.3 L649.5,251.4 L650.8,251.6ZM647.1,197.5 L647.8,199.1 L649.1,198.3 L649.8,199.2 L650.7,200.0 L650.5,200.9 L651.0,202.6 L651.3,203.6 L651.8,203.8 L652.3,205.5 L652.1,206.6 L652.8,207.9 L654.9,209.0 L656.4,209.9 L657.7,210.8 L657.4,211.3 L658.6,212.5 L659.4,214.7 L660.2,214.2 L661.0,215.1 L661.5,214.8 L661.8,216.9 L663.2,218.2 L664.1,218.9 L665.7,220.5 L666.3,222.1 L666.3,223.3 L666.2,224.5 L667.1,226.2 L667.0,228.0 L666.7,228.9 L666.1,230.7 L666.2,231.8 L665.8,233.3 L664.9,235.1 L663.4,236.1 L662.7,237.6 L662.0,238.6 L661.4,240.3 L660.7,241.3 L660.2,242.8 L659.9,244.2 L660.0,244.9 L658.8,245.5 L656.6,245.6 L654.8,246.4 L653.8,247.2 L652.6,248.1 L651.0,247.2 L649.8,246.8 L650.1,245.8 L649.0,246.2 L647.2,247.6 L645.5,247.1 L644.4,246.8 L643.2,246.6 L641.3,246.0 L640.0,244.8 L639.6,243.3 L639.1,242.3 L638.2,241.5 L636.2,241.2 L636.9,240.3 L636.4,238.8 L635.4,240.2 L633.7,240.5 L634.7,239.4 L635.0,238.3 L635.8,237.3 L635.6,235.8 L634.0,237.5 L632.7,238.2 L632.0,239.8 L630.4,239.0 L630.5,237.9 L629.2,236.4 L628.2,235.7 L628.5,235.2 L626.0,234.0 L624.6,234.0 L622.7,233.0 L619.1,233.2 L616.5,233.9 L614.2,234.6 L612.3,234.4 L610.2,235.5 L608.4,235.9 L608.1,237.0 L607.3,237.8 L605.6,237.8 L604.4,238.0 L602.6,237.6 L601.2,237.9 L599.8,238.0 L598.6,239.0 L598.0,238.9 L597.0,239.5 L596.0,240.1 L594.6,240.1 L593.3,240.1 L591.1,238.8 L590.1,238.4 L590.1,237.2 L591.1,237.0 L591.4,236.5 L591.4,235.8 L591.6,234.4 L591.4,233.2 L590.3,231.2 L590.0,230.1 L590.1,228.9 L589.3,227.6 L589.2,227.0 L588.3,226.2 L588.1,224.7 L587.0,223.1 L586.7,222.2 L587.6,223.1 L586.9,221.2 L587.9,221.8 L588.5,222.6 L588.4,221.6 L587.4,220.0 L587.3,219.4 L586.8,218.8 L587.0,217.6 L587.4,217.1 L587.7,216.1 L587.5,215.0 L588.3,213.5 L588.5,215.0 L589.3,213.7 L590.9,213.0 L591.9,212.1 L593.4,211.4 L594.3,211.2 L594.9,211.5 L596.5,210.7 L597.7,210.5 L598.0,210.1 L598.5,209.9 L599.6,210.0 L601.7,209.4 L602.8,208.5 L603.3,207.4 L604.5,206.4 L604.6,205.6 L604.6,204.5 L606.0,202.8 L606.9,204.5 L607.7,204.1 L607.0,203.2 L607.6,202.2 L608.5,202.7 L608.8,201.1 L609.9,200.2 L610.3,199.4 L611.3,199.0 L611.4,198.5 L612.3,198.7 L612.3,198.2 L613.2,197.9 L614.1,197.6 L615.6,198.6 L616.7,199.7 L618.0,199.8 L619.2,199.9 L618.8,198.8 L619.8,197.2 L620.7,196.7 L620.4,196.2 L621.2,195.1 L622.4,194.4 L623.5,194.6 L625.2,194.2 L625.1,193.2 L623.6,192.5 L624.7,192.3 L626.0,192.8 L627.1,193.6 L628.8,194.1 L629.4,193.9 L630.6,194.5 L631.8,193.9 L632.5,194.1 L633.0,193.7 L633.9,194.7 L633.4,195.8 L632.6,196.6 L631.9,196.6 L632.2,197.4 L631.6,198.4 L630.9,199.4 L631.0,200.0 L632.6,201.1 L634.1,201.7 L635.2,202.4 L636.6,203.6 L637.2,203.6 L638.2,204.1 L638.5,204.7 L640.4,205.4 L641.8,204.7 L642.1,203.7 L642.5,202.8 L642.8,201.7 L643.4,200.1 L643.1,199.1 L643.3,198.5 L643.0,197.4 L643.3,195.9 L643.7,195.5 L643.4,194.8 L643.9,193.8 L644.2,192.7 L644.3,192.1 L645.0,191.3 L645.6,192.3 L645.7,193.6 L646.2,193.8 L646.3,194.7 L647.0,195.7 L647.2,196.8 L647.1,197.5Z\"},{\"name\":\"Austria\",\"path\":\"M394.0,73.8 L393.8,74.6 L392.7,74.6 L393.1,75.0 L392.4,76.3 L392.0,76.6 L390.3,76.7 L389.3,77.1 L387.6,77.0 L384.8,76.5 L384.3,75.8 L382.3,76.1 L382.1,76.5 L380.9,76.2 L379.9,76.2 L379.0,75.8 L379.3,75.3 L379.2,74.9 L379.8,74.8 L380.8,75.4 L381.1,74.9 L382.9,75.0 L384.3,74.6 L385.2,74.7 L385.9,75.1 L386.1,74.7 L385.8,73.4 L386.5,73.2 L387.2,72.2 L388.7,72.9 L389.8,72.1 L390.5,71.9 L392.1,72.5 L393.0,72.4 L393.9,72.8 L393.8,73.1 L394.0,73.8Z\"},{\"name\":\"Azerbaijan\",\"path\":\"M450.0,90.5 L450.6,91.1 L451.5,91.1 L451.5,91.4 L452.3,92.5 L450.9,92.3 L449.9,91.3 L449.6,90.6 L450.0,90.5ZM454.7,87.6 L455.6,87.7 L456.0,87.2 L457.2,86.4 L458.2,87.4 L459.2,88.9 L460.2,88.9 L460.8,89.5 L459.1,89.6 L458.8,91.2 L458.4,91.9 L457.7,92.4 L457.8,93.4 L457.3,93.5 L456.0,92.4 L456.7,91.4 L456.1,90.8 L455.4,91.0 L453.0,92.5 L453.0,91.1 L452.1,90.7 L451.2,90.2 L451.8,89.6 L450.7,88.9 L451.1,88.4 L450.4,88.0 L449.9,87.5 L450.4,87.2 L451.9,87.8 L453.0,87.9 L453.3,87.6 L452.3,86.6 L452.8,86.3 L453.4,86.3 L454.7,87.6Z\"},{\"name\":\"Burundi\",\"path\":\"M418.7,179.0 L418.6,176.6 L418.0,175.7 L419.3,175.8 L419.9,174.7 L420.9,174.8 L421.1,175.6 L421.5,176.1 L421.5,176.7 L421.0,177.1 L420.2,178.2 L419.5,178.9 L418.7,179.0Z\"},{\"name\":\"Belgium\",\"path\":\"M366.6,67.3 L368.1,67.5 L369.9,67.0 L371.2,67.9 L372.3,68.4 L372.1,69.7 L371.6,69.8 L371.3,70.9 L369.6,70.0 L368.6,70.2 L367.2,69.2 L366.2,68.4 L365.3,68.4 L365.0,67.7 L366.6,67.3Z\"},{\"name\":\"Benin\",\"path\":\"M365.4,157.5 L363.7,157.7 L363.2,156.3 L363.3,151.7 L362.9,151.3 L362.9,150.3 L362.2,149.6 L361.5,149.1 L361.8,148.0 L362.5,147.8 L362.9,146.9 L363.9,146.7 L364.3,146.1 L365.0,145.5 L365.7,145.5 L367.2,146.7 L367.1,147.3 L367.6,148.5 L367.2,149.3 L367.4,149.9 L366.4,151.1 L365.8,151.7 L365.4,153.0 L365.5,154.3 L365.4,157.5Z\"},{\"name\":\"Burkina Faso\",\"path\":\"M354.3,150.7 L353.0,150.2 L352.0,150.3 L351.3,150.8 L350.4,150.4 L350.1,149.7 L349.2,149.3 L349.1,148.1 L349.6,147.2 L349.6,146.6 L351.1,144.9 L351.4,143.5 L352.0,143.1 L353.0,143.3 L353.8,142.9 L354.1,142.4 L355.6,141.5 L356.0,140.9 L357.9,140.1 L359.0,139.8 L359.5,140.2 L360.7,140.1 L360.6,141.1 L360.9,142.0 L362.0,143.3 L362.0,144.3 L364.4,144.7 L364.3,146.1 L363.9,146.7 L362.9,146.9 L362.5,147.8 L361.8,148.0 L360.0,148.0 L359.1,147.8 L358.5,148.1 L357.6,148.0 L354.1,148.1 L354.1,149.2 L354.3,150.7Z\"},{\"name\":\"Bangladesh\",\"path\":\"M545.3,125.9 L545.3,127.4 L544.6,127.0 L544.7,128.7 L544.2,127.6 L544.1,126.6 L543.7,125.6 L542.8,124.5 L541.0,124.4 L541.2,125.2 L540.5,126.3 L539.7,125.9 L539.4,126.3 L538.8,126.1 L538.1,125.9 L537.8,124.2 L537.1,122.7 L537.4,121.5 L536.2,121.0 L536.6,120.3 L537.9,119.5 L536.4,118.5 L537.1,117.1 L538.7,118.0 L539.7,118.1 L539.8,119.5 L541.7,119.7 L543.6,119.7 L544.8,120.0 L543.8,121.7 L542.9,121.9 L542.3,123.0 L543.4,124.0 L543.7,122.8 L544.3,122.7 L545.3,125.9Z\"},{\"name\":\"Bulgaria\",\"path\":\"M405.3,81.5 L405.9,82.4 L406.7,82.2 L408.2,82.5 L411.1,82.6 L412.1,82.1 L414.5,81.6 L415.9,82.4 L417.1,82.6 L416.1,83.4 L415.3,84.8 L416.0,86.0 L414.3,85.7 L412.2,86.3 L412.2,87.3 L410.4,87.5 L409.0,86.8 L407.4,87.4 L405.9,87.3 L405.8,86.0 L404.8,85.4 L405.1,85.1 L404.9,84.8 L405.2,84.2 L406.0,83.6 L405.0,82.7 L404.8,82.0 L405.3,81.5Z\"},{\"name\":\"Bahamas\",\"path\":\"M204.9,122.5 L204.4,122.6 L203.9,121.4 L203.2,120.8 L203.6,119.6 L204.2,119.7 L204.9,121.3 L204.9,122.5ZM204.4,116.8 L202.2,117.2 L202.0,116.4 L203.0,116.3 L204.3,116.3 L204.4,116.8ZM206.0,116.8 L205.7,118.2 L205.3,118.0 L205.3,116.9 L204.4,116.1 L204.4,115.9 L206.0,116.8Z\"},{\"name\":\"Bosnia and Herz.\",\"path\":\"M398.0,80.3 L398.7,80.3 L398.2,81.2 L399.2,81.9 L398.9,82.9 L398.4,83.0 L398.1,83.1 L397.4,83.6 L397.1,84.7 L395.3,83.9 L394.6,83.1 L393.8,82.7 L392.9,81.9 L392.5,81.3 L391.5,80.4 L391.9,79.5 L392.6,80.0 L393.1,79.6 L394.0,79.5 L395.7,79.9 L397.1,79.8 L398.0,80.3Z\"},{\"name\":\"Belarus\",\"path\":\"M407.0,62.2 L408.9,62.2 L411.1,61.4 L411.5,60.3 L413.2,59.7 L413.0,58.8 L414.2,58.4 L416.4,57.7 L418.5,58.2 L418.7,58.7 L419.8,58.4 L421.7,58.9 L421.9,59.8 L421.5,60.4 L422.8,61.7 L423.6,62.1 L423.5,62.4 L424.8,62.8 L425.4,63.3 L424.6,63.7 L423.0,63.7 L422.6,63.9 L423.1,64.5 L423.6,65.8 L421.9,65.9 L421.2,66.4 L421.1,67.4 L420.3,67.2 L418.5,67.3 L418.0,66.8 L417.2,67.1 L416.5,66.9 L414.9,66.8 L412.7,66.3 L410.7,66.2 L409.1,66.2 L408.0,66.8 L407.1,66.8 L407.0,66.0 L406.4,65.0 L407.6,64.6 L407.6,63.8 L407.1,63.1 L407.0,62.2Z\"},{\"name\":\"Belize\",\"path\":\"M181.7,134.4 L181.7,134.1 L181.9,134.0 L182.3,134.2 L183.0,133.0 L183.4,133.0 L183.4,133.3 L183.8,133.3 L183.8,133.8 L183.4,134.7 L183.6,135.0 L183.4,135.7 L183.5,135.9 L183.3,136.9 L182.9,137.5 L182.5,137.5 L182.1,138.2 L181.5,138.2 L181.7,136.0 L181.7,134.4Z\"},{\"name\":\"Bolivia\",\"path\":\"M234.3,214.1 L232.0,214.0 L231.2,215.6 L230.1,214.2 L227.5,213.7 L225.8,215.5 L224.3,215.7 L223.6,213.0 L222.5,210.7 L223.1,208.8 L222.1,208.0 L221.8,206.5 L220.8,205.2 L222.1,203.0 L221.2,201.3 L221.7,200.6 L221.3,199.9 L222.1,198.9 L222.1,197.2 L222.2,195.8 L222.7,195.1 L220.9,191.9 L222.4,192.1 L223.5,192.0 L223.9,191.4 L225.7,190.6 L226.7,189.9 L229.3,189.5 L229.1,191.0 L229.4,191.8 L229.2,193.1 L231.4,194.9 L233.6,195.3 L234.4,196.0 L235.7,196.4 L236.6,197.0 L237.8,197.0 L239.0,197.6 L239.1,198.7 L239.5,199.3 L239.5,200.2 L238.9,200.2 L239.7,202.5 L243.5,202.6 L243.2,203.8 L243.4,204.5 L244.5,205.1 L245.0,206.3 L244.6,207.9 L244.1,208.8 L244.3,209.9 L243.7,210.4 L243.6,209.7 L241.8,208.7 L239.9,208.7 L236.4,209.3 L235.5,211.0 L235.4,212.1 L234.6,214.5 L234.3,214.1Z\"},{\"name\":\"Brazil\",\"path\":\"M244.7,230.4 L247.4,227.7 L249.7,225.8 L251.0,224.9 L252.7,223.8 L252.7,222.2 L251.7,221.1 L250.7,221.5 L251.1,220.3 L251.4,219.1 L251.4,218.0 L250.7,217.7 L249.9,218.0 L249.2,217.9 L249.0,217.1 L248.8,215.3 L248.4,214.7 L247.1,214.2 L246.2,214.6 L244.1,214.2 L244.3,211.5 L243.7,210.4 L244.3,209.9 L244.1,208.8 L244.6,207.9 L245.0,206.3 L244.5,205.1 L243.4,204.5 L243.2,203.8 L243.5,202.6 L239.7,202.5 L238.9,200.2 L239.5,200.2 L239.5,199.3 L239.1,198.7 L239.0,197.6 L237.8,197.0 L236.6,197.0 L235.7,196.4 L234.4,196.0 L233.6,195.3 L231.4,194.9 L229.2,193.1 L229.4,191.8 L229.1,191.0 L229.3,189.5 L226.7,189.9 L225.7,190.6 L223.9,191.4 L223.5,192.0 L222.4,192.1 L220.9,191.9 L219.8,192.2 L218.9,192.0 L219.0,189.0 L217.4,190.2 L215.6,190.1 L214.9,189.0 L213.5,188.9 L214.0,188.1 L212.9,186.8 L212.0,185.0 L212.6,184.7 L212.6,183.8 L213.8,183.3 L213.6,182.2 L214.1,181.5 L214.2,180.5 L216.5,179.2 L218.1,178.8 L218.4,178.5 L220.2,178.6 L221.1,173.1 L221.2,172.2 L220.8,171.1 L220.0,170.4 L220.0,168.9 L221.1,168.6 L221.5,168.8 L221.6,168.0 L220.4,167.8 L220.4,166.6 L224.3,166.6 L224.9,165.9 L225.5,166.6 L225.9,167.7 L226.2,167.5 L227.3,168.6 L228.9,168.4 L229.3,167.8 L230.8,167.3 L231.6,167.0 L231.8,166.2 L233.3,165.6 L233.2,165.2 L231.5,165.0 L231.2,163.7 L231.3,162.4 L230.4,161.9 L230.7,161.7 L232.2,162.0 L233.8,162.5 L234.4,162.0 L235.8,161.7 L238.1,160.9 L238.8,160.2 L238.5,159.6 L239.6,159.5 L240.0,160.0 L239.8,160.9 L240.5,161.2 L240.9,162.1 L240.4,162.8 L240.1,164.5 L240.6,165.5 L240.7,166.4 L241.9,167.4 L242.9,167.5 L243.1,167.1 L243.8,167.0 L244.7,166.6 L245.3,166.1 L246.4,166.3 L246.9,166.2 L248.0,166.4 L248.2,166.0 L247.9,165.6 L248.1,165.0 L248.9,165.2 L249.8,165.0 L251.0,165.4 L251.8,165.8 L252.4,165.2 L252.9,165.3 L253.2,165.9 L254.1,165.8 L254.9,165.0 L255.5,163.5 L256.7,161.7 L257.4,161.6 L257.9,162.7 L259.0,166.2 L260.1,166.5 L260.1,167.9 L258.6,169.6 L259.2,170.2 L262.8,170.5 L262.8,172.5 L264.4,171.2 L266.9,171.9 L270.2,173.1 L271.2,174.3 L270.8,175.4 L273.2,174.8 L277.1,175.8 L280.0,175.7 L283.0,177.4 L285.6,179.6 L287.1,180.2 L288.8,180.3 L289.5,180.9 L290.2,183.5 L290.5,184.7 L289.7,188.0 L288.7,189.3 L285.9,192.1 L284.6,194.3 L283.2,196.1 L282.7,196.1 L282.1,197.6 L282.2,201.3 L281.7,204.4 L281.5,205.7 L280.8,206.5 L280.5,209.2 L278.5,211.8 L278.1,213.9 L276.5,214.7 L276.0,215.9 L273.9,215.9 L270.7,216.7 L269.3,217.6 L267.1,218.2 L264.7,219.8 L263.0,221.8 L262.7,223.2 L263.1,224.4 L262.7,226.4 L262.2,227.3 L260.8,228.4 L258.6,232.0 L256.8,233.6 L255.5,234.5 L254.6,236.4 L253.3,237.5 L252.7,236.4 L253.6,235.5 L252.4,234.1 L250.9,233.0 L248.8,231.7 L248.1,231.8 L246.0,230.2 L244.7,230.4Z\"},{\"name\":\"Brunei\",\"path\":\"M588.4,160.9 L589.2,160.2 L590.9,159.1 L590.8,160.1 L590.7,161.4 L589.7,161.3 L589.3,162.0 L588.4,160.9Z\"},{\"name\":\"Bhutan\",\"path\":\"M543.4,114.5 L544.2,115.1 L544.1,116.3 L542.4,116.4 L540.7,116.2 L539.5,116.6 L537.7,115.8 L537.6,115.4 L539.0,113.9 L540.0,113.4 L541.5,113.9 L542.5,113.9 L543.4,114.5Z\"},{\"name\":\"Botswana\",\"path\":\"M411.3,207.1 L411.7,207.4 L412.3,208.6 L414.6,210.8 L415.4,211.0 L415.5,211.7 L416.0,213.0 L417.6,213.3 L418.9,214.2 L416.0,215.7 L414.2,217.1 L413.6,218.5 L413.0,219.2 L411.9,219.4 L411.5,220.3 L411.3,221.0 L410.1,221.4 L408.4,221.3 L407.5,220.8 L406.6,220.5 L405.6,221.0 L405.2,222.0 L404.2,222.6 L403.2,223.5 L401.8,223.7 L401.3,223.0 L401.5,221.7 L400.3,219.8 L399.8,219.5 L399.8,213.7 L401.8,213.6 L401.8,206.5 L403.3,206.4 L406.4,205.7 L407.2,206.6 L408.4,205.8 L409.0,205.8 L410.2,205.3 L410.5,205.5 L411.3,207.1Z\"},{\"name\":\"Central African Rep.\",\"path\":\"M390.6,155.2 L392.2,155.0 L392.6,154.5 L392.9,154.5 L393.4,155.0 L395.9,154.2 L396.8,153.4 L397.8,152.7 L397.6,152.0 L398.2,151.9 L400.1,152.0 L402.0,151.0 L403.4,148.9 L404.5,148.1 L405.7,147.7 L406.0,148.6 L407.1,149.8 L407.1,150.6 L406.8,151.5 L406.9,152.1 L407.6,152.7 L409.1,153.5 L410.2,154.3 L410.2,155.0 L411.6,156.0 L412.4,156.9 L412.9,158.1 L414.4,158.9 L414.7,159.5 L414.1,159.7 L412.8,159.7 L411.3,159.5 L410.6,159.7 L410.3,160.1 L409.6,160.2 L408.8,159.8 L406.6,160.8 L405.7,160.6 L405.4,160.7 L404.8,161.9 L403.3,161.6 L401.9,161.4 L400.6,160.6 L398.9,159.9 L397.9,160.6 L397.1,161.6 L396.9,163.0 L395.6,162.9 L394.3,162.5 L393.1,163.6 L392.0,165.5 L391.8,164.9 L391.7,164.0 L390.8,163.3 L390.1,162.3 L389.9,161.6 L389.0,160.5 L389.1,159.9 L388.9,159.1 L389.1,157.5 L389.6,157.2 L390.6,155.2Z\"},{\"name\":\"Canada\",\"path\":\"M232.7,76.9 L234.1,77.2 L236.0,77.1 L235.0,77.9 L234.3,78.1 L231.7,77.2 L231.2,76.5 L232.0,75.9 L232.7,76.9ZM236.4,71.8 L235.4,71.8 L232.8,71.2 L231.0,70.3 L231.7,70.1 L234.3,70.6 L236.3,71.4 L236.4,71.8ZM113.0,73.0 L112.0,73.3 L108.7,72.3 L108.1,71.6 L106.3,70.9 L105.9,70.4 L103.9,70.0 L103.1,68.9 L103.3,68.5 L105.4,68.9 L106.6,69.2 L108.5,69.4 L109.2,70.1 L110.2,71.0 L112.2,71.9 L113.0,73.0ZM247.7,68.6 L246.4,70.4 L247.7,69.7 L249.1,70.1 L248.4,70.8 L250.1,71.4 L251.1,70.9 L253.0,71.5 L252.4,73.0 L253.8,72.6 L254.1,73.7 L254.7,74.9 L253.9,76.7 L253.0,76.8 L251.6,76.4 L252.1,74.7 L251.5,74.5 L249.2,76.2 L248.0,76.2 L249.4,75.2 L247.5,74.7 L245.3,74.9 L241.5,74.8 L241.2,74.2 L242.4,73.5 L241.5,73.0 L243.2,71.7 L245.3,68.6 L246.5,67.4 L248.3,66.7 L249.2,66.8 L248.8,67.4 L247.7,68.6ZM93.6,61.7 L94.6,61.9 L96.5,61.8 L95.9,64.0 L97.6,65.6 L96.8,65.6 L95.6,64.7 L94.9,63.8 L93.9,63.2 L93.5,62.3 L93.6,61.7ZM201.5,45.7 L200.7,46.7 L199.8,46.6 L199.3,46.0 L199.4,45.8 L200.1,45.2 L201.0,45.3 L201.5,45.7ZM196.2,44.6 L193.9,45.7 L192.5,45.6 L192.0,45.1 L193.5,44.2 L196.2,44.2 L196.2,44.6ZM189.7,38.7 L190.0,39.6 L191.1,39.3 L192.2,39.8 L194.4,40.5 L196.7,41.1 L196.9,42.0 L198.4,41.9 L199.8,42.5 L198.0,43.2 L194.9,42.7 L193.8,41.8 L191.8,42.9 L189.0,43.9 L188.3,42.7 L185.6,42.9 L187.3,41.9 L187.6,40.4 L188.2,38.5 L189.7,38.7ZM208.3,35.7 L206.0,35.8 L205.5,34.8 L206.4,33.7 L208.2,33.4 L209.8,34.0 L209.8,34.8 L209.6,35.1 L208.3,35.7ZM168.7,31.8 L167.5,32.5 L164.8,31.9 L163.1,32.1 L160.4,31.2 L162.2,30.6 L163.6,29.7 L165.7,30.3 L166.9,30.6 L167.5,31.0 L168.7,31.8ZM178.9,31.0 L178.9,33.1 L181.6,31.5 L184.0,32.8 L183.4,34.3 L185.3,35.6 L187.4,34.2 L188.8,32.4 L189.0,30.2 L191.8,30.4 L194.8,30.7 L197.4,31.7 L197.6,32.7 L196.1,33.7 L197.5,34.8 L197.2,35.8 L193.3,37.2 L190.5,37.5 L188.5,36.9 L187.9,37.9 L185.9,39.6 L185.4,40.4 L183.0,41.8 L180.2,41.9 L178.6,42.8 L178.5,44.1 L176.1,44.3 L173.7,46.0 L171.5,48.2 L170.7,49.8 L170.6,52.1 L173.6,52.4 L174.5,54.3 L175.4,55.8 L178.2,55.4 L181.9,56.3 L183.9,57.1 L185.4,58.0 L187.9,58.6 L190.0,59.4 L193.3,59.5 L195.5,59.7 L195.1,61.4 L195.7,63.4 L197.2,65.7 L200.2,67.6 L201.7,66.9 L202.8,64.9 L201.8,61.7 L200.3,60.7 L203.5,59.7 L205.8,58.3 L206.9,56.9 L206.8,55.6 L205.4,53.9 L203.0,52.4 L205.3,50.3 L204.5,48.5 L203.8,45.4 L205.2,44.9 L208.6,45.4 L210.7,45.6 L212.3,45.1 L214.2,45.8 L216.6,46.9 L217.3,47.7 L220.8,47.9 L220.8,49.6 L221.4,52.1 L223.3,52.4 L224.7,53.6 L227.6,52.5 L229.5,50.3 L230.8,49.3 L232.4,51.1 L235.0,53.7 L237.2,56.1 L236.4,57.3 L239.1,58.4 L240.9,59.6 L244.0,60.1 L245.3,60.7 L246.1,62.4 L247.7,62.7 L248.5,63.5 L248.6,65.7 L247.2,66.5 L245.7,67.2 L242.5,67.9 L239.9,69.5 L236.6,69.8 L232.3,69.4 L229.3,69.4 L227.2,69.5 L225.5,71.0 L223.0,71.9 L220.1,74.5 L217.8,76.4 L219.5,76.0 L222.7,73.4 L226.9,71.7 L229.9,71.5 L231.7,72.5 L229.8,73.9 L230.4,76.0 L231.1,77.5 L233.7,78.5 L237.0,78.2 L239.0,76.0 L239.1,77.4 L240.4,78.2 L237.9,79.5 L233.5,80.7 L231.5,81.5 L229.3,82.9 L227.8,82.8 L227.7,81.1 L231.1,79.4 L227.9,79.5 L225.7,79.7 L224.4,78.6 L224.4,75.9 L223.5,75.3 L222.2,75.6 L221.5,75.1 L220.0,76.6 L219.4,78.2 L218.7,79.1 L217.8,79.4 L217.2,79.5 L217.0,80.0 L213.3,80.0 L210.3,80.0 L209.4,80.4 L207.2,81.8 L207.0,82.0 L206.4,82.7 L204.5,82.7 L202.6,82.7 L201.7,83.1 L202.0,83.5 L202.2,84.1 L202.1,84.3 L199.5,85.3 L197.4,85.6 L195.1,86.6 L194.6,86.6 L193.9,86.3 L193.7,86.0 L193.8,85.8 L194.2,85.1 L195.1,84.0 L195.7,82.9 L195.3,81.1 L194.9,79.3 L192.8,78.4 L193.1,78.0 L192.8,77.8 L192.2,77.8 L191.8,77.4 L191.7,77.0 L191.3,77.2 L190.8,77.1 L190.9,76.9 L190.4,76.7 L190.2,76.2 L188.7,75.6 L187.1,74.9 L185.1,74.1 L183.2,73.4 L181.5,74.0 L180.8,74.0 L178.3,73.5 L176.7,73.7 L174.8,73.1 L172.7,72.8 L171.3,72.7 L170.7,72.3 L170.4,71.2 L169.7,71.2 L169.7,72.0 L165.5,72.0 L158.7,72.0 L151.9,72.0 L145.9,72.0 L139.9,72.0 L134.0,72.0 L127.9,72.0 L125.9,72.0 L120.0,72.0 L114.3,72.0 L114.1,72.0 L110.2,70.0 L108.8,69.2 L105.1,68.3 L104.0,66.6 L104.3,65.3 L101.7,64.5 L101.4,62.9 L99.0,61.4 L98.9,60.4 L100.0,59.4 L100.0,58.2 L96.6,56.9 L94.5,54.6 L93.3,53.2 L91.5,52.3 L90.1,51.5 L89.0,50.4 L87.0,51.1 L85.1,52.2 L83.3,50.9 L81.9,50.0 L80.0,49.4 L78.0,49.4 L78.0,38.0 L78.0,30.6 L81.8,31.1 L84.9,32.0 L87.0,32.2 L88.7,31.4 L91.2,30.7 L94.1,31.0 L97.1,30.1 L100.4,29.6 L101.8,30.4 L103.3,30.0 L103.7,29.0 L105.1,29.2 L108.5,31.0 L111.2,29.7 L111.4,31.2 L113.9,30.9 L114.6,30.3 L117.1,30.4 L120.1,31.2 L124.8,32.0 L127.5,32.3 L129.5,32.2 L132.2,33.2 L129.4,34.2 L133.0,34.6 L138.4,34.4 L140.1,34.0 L142.2,35.2 L144.4,34.2 L142.4,33.4 L143.7,32.7 L146.1,32.6 L147.7,32.4 L149.3,32.9 L151.3,34.0 L153.6,33.8 L157.1,34.7 L160.2,34.4 L163.1,34.4 L162.9,33.2 L164.7,32.8 L167.8,33.5 L167.7,35.4 L169.0,33.8 L170.6,33.9 L171.5,31.9 L169.4,30.6 L167.1,29.8 L167.2,27.6 L169.6,26.2 L172.2,26.5 L174.2,27.4 L177.0,29.6 L175.2,30.6 L178.9,31.0ZM131.7,23.8 L130.7,24.7 L135.1,24.1 L137.9,25.1 L140.2,24.1 L142.0,24.7 L143.6,26.7 L144.6,25.9 L143.2,23.8 L145.0,23.5 L147.0,23.8 L149.2,24.7 L150.5,26.6 L151.1,28.0 L154.4,29.0 L158.0,30.0 L157.8,30.8 L154.5,31.0 L155.8,31.8 L155.1,32.5 L151.5,32.2 L148.1,31.6 L145.8,31.8 L142.0,32.4 L136.9,32.7 L133.4,32.9 L132.3,32.0 L129.6,31.4 L127.8,31.7 L125.3,30.1 L126.7,29.9 L129.7,29.5 L132.6,29.6 L135.2,29.3 L131.3,28.8 L127.0,29.0 L124.2,28.9 L123.1,28.2 L127.8,27.4 L124.7,27.4 L121.2,26.9 L122.9,25.4 L124.3,24.6 L129.6,23.4 L131.7,23.8ZM151.0,23.2 L149.2,24.5 L146.1,23.1 L146.8,22.8 L149.5,22.7 L151.0,23.2ZM207.3,23.8 L207.5,24.3 L205.4,24.3 L203.2,24.2 L201.0,24.5 L200.4,24.4 L198.2,23.3 L198.3,22.6 L199.3,22.5 L203.9,22.7 L207.3,23.8ZM186.9,23.7 L188.5,24.9 L190.3,23.3 L195.4,22.5 L198.8,24.6 L198.5,25.9 L202.5,25.3 L204.4,24.5 L208.8,25.5 L211.5,26.5 L211.8,27.3 L215.5,26.9 L217.6,28.2 L222.4,28.9 L224.2,29.8 L226.1,31.6 L222.4,32.6 L227.1,33.9 L230.3,34.3 L233.2,36.1 L236.3,36.3 L235.7,37.7 L232.2,40.0 L229.7,39.1 L226.6,37.2 L224.0,37.5 L223.7,38.6 L225.8,39.8 L228.5,40.7 L229.4,41.2 L230.7,43.2 L230.0,44.7 L227.4,44.1 L222.4,42.5 L225.3,44.2 L227.3,45.4 L227.7,46.1 L222.2,45.3 L218.0,44.2 L215.5,43.2 L216.2,42.6 L213.2,41.6 L210.3,40.6 L210.4,41.2 L204.6,41.5 L202.9,40.9 L204.2,39.4 L208.0,39.3 L212.1,39.1 L211.4,38.4 L212.1,37.4 L214.7,35.4 L214.1,34.5 L213.4,33.9 L210.3,32.9 L206.3,32.2 L207.5,31.7 L205.4,30.5 L203.7,30.3 L202.1,29.7 L201.0,30.3 L197.4,30.5 L190.1,30.1 L185.9,29.5 L182.6,29.2 L181.0,28.5 L183.1,27.6 L180.2,27.6 L179.6,25.5 L181.1,23.7 L183.2,22.9 L188.3,22.4 L186.9,23.7ZM159.3,22.3 L161.7,22.7 L165.2,22.5 L165.8,23.1 L163.9,24.0 L166.9,24.9 L166.6,26.7 L163.3,27.5 L161.4,27.3 L160.0,26.5 L155.0,25.0 L155.0,24.3 L159.1,24.6 L156.9,23.3 L159.3,22.3ZM173.6,24.5 L171.5,26.0 L169.2,25.9 L167.9,24.1 L168.0,23.1 L169.0,22.3 L171.0,21.7 L175.2,21.8 L179.0,22.3 L176.0,24.1 L173.6,24.5ZM119.1,27.2 L113.8,28.2 L112.8,27.3 L108.1,26.3 L109.0,25.4 L110.4,24.0 L112.1,22.6 L110.2,21.4 L116.9,21.1 L119.8,21.5 L124.9,21.6 L126.8,22.2 L129.0,23.0 L126.5,23.6 L121.6,25.0 L119.1,26.4 L119.1,27.2ZM172.8,20.0 L171.7,20.8 L168.8,20.7 L166.4,20.1 L167.4,19.2 L170.3,18.7 L172.0,19.4 L172.8,20.0ZM163.0,16.6 L164.5,17.5 L164.6,18.5 L163.7,20.0 L160.4,20.2 L158.2,19.9 L158.3,18.7 L155.0,18.9 L154.9,17.3 L157.0,17.4 L160.0,16.7 L162.8,16.8 L163.0,16.6ZM143.6,17.6 L144.4,18.3 L146.1,18.0 L148.2,18.1 L148.6,19.0 L147.4,20.0 L140.6,20.3 L135.6,21.2 L132.5,21.2 L132.3,20.6 L136.4,19.7 L127.4,19.9 L124.6,19.6 L127.3,17.6 L129.2,17.0 L134.8,17.7 L138.4,18.9 L141.9,19.1 L139.0,17.1 L140.8,16.4 L142.9,16.6 L143.6,17.6ZM170.6,15.8 L172.9,16.4 L176.8,16.4 L178.5,17.1 L178.1,17.9 L180.4,18.3 L181.6,18.8 L184.3,18.9 L187.2,19.0 L190.4,18.6 L194.5,18.4 L197.7,18.6 L199.9,19.3 L200.3,20.2 L199.1,20.7 L196.1,21.1 L193.5,20.9 L187.8,21.2 L183.7,21.2 L180.5,21.0 L175.2,20.3 L174.5,19.2 L174.2,18.2 L172.2,17.4 L168.1,17.1 L165.8,16.5 L166.5,15.7 L170.6,15.8ZM127.6,14.7 L127.3,16.2 L125.8,16.9 L123.9,17.0 L120.2,17.9 L117.0,18.2 L114.3,17.8 L114.3,17.8 L117.7,16.3 L121.8,15.0 L124.9,15.0 L127.6,14.7ZM172.3,15.0 L171.4,15.0 L167.7,14.9 L167.1,14.3 L171.2,14.4 L172.6,14.7 L172.3,15.0ZM139.6,14.6 L135.9,15.2 L132.9,14.5 L134.6,13.9 L137.5,13.7 L140.3,14.0 L139.6,14.6ZM140.7,12.8 L138.2,13.2 L134.9,13.2 L134.9,12.9 L137.0,12.3 L138.1,12.4 L140.7,12.8ZM168.3,13.9 L165.4,14.3 L163.8,13.8 L162.9,13.1 L162.7,12.3 L165.3,12.3 L166.5,12.5 L168.9,13.2 L168.3,13.9ZM159.9,13.4 L160.7,14.2 L157.4,14.0 L154.1,13.3 L149.6,13.2 L151.6,12.6 L149.2,12.2 L149.0,11.4 L152.9,11.7 L158.3,12.4 L159.9,13.4ZM186.0,10.7 L188.4,11.3 L185.6,11.9 L181.9,13.4 L178.4,13.6 L174.2,13.3 L172.1,12.5 L172.1,11.8 L173.7,11.2 L170.1,11.3 L167.8,10.6 L166.6,9.7 L168.0,8.8 L169.4,8.2 L171.4,8.0 L170.5,7.6 L175.2,7.5 L177.7,8.6 L181.1,9.0 L184.4,9.4 L186.0,10.7ZM223.0,3.8 L228.3,3.9 L232.6,4.2 L236.3,4.7 L236.2,5.3 L231.3,6.1 L226.5,6.5 L224.7,7.0 L229.0,7.0 L224.3,8.2 L221.1,8.8 L217.6,10.4 L213.5,10.7 L212.2,11.1 L206.2,11.4 L208.9,11.6 L207.6,12.0 L209.2,12.9 L207.3,13.6 L204.2,14.2 L203.3,15.0 L200.5,15.6 L200.8,16.0 L204.2,16.0 L204.2,16.4 L198.9,17.6 L193.7,17.1 L187.8,17.4 L184.8,17.2 L181.0,17.1 L180.8,16.1 L184.5,15.6 L183.5,14.2 L184.7,14.1 L190.0,14.9 L187.3,13.6 L184.1,13.3 L185.7,12.5 L189.2,12.0 L189.8,11.3 L187.0,10.5 L186.1,9.5 L191.6,9.6 L193.2,9.8 L196.3,9.1 L191.8,8.8 L184.8,9.0 L181.3,8.3 L179.6,7.5 L177.3,6.9 L176.8,6.2 L179.8,5.8 L182.1,5.8 L186.1,5.4 L189.0,4.7 L191.5,4.8 L193.6,5.4 L195.2,4.3 L197.8,4.0 L201.4,3.7 L207.5,3.7 L208.6,3.9 L214.3,3.5 L218.7,3.7 L223.0,3.8Z\"},{\"name\":\"Switzerland\",\"path\":\"M379.2,74.9 L379.3,75.3 L379.0,75.8 L379.9,76.2 L380.9,76.2 L380.7,77.0 L379.8,77.4 L378.4,77.1 L377.9,77.9 L377.0,78.0 L376.6,77.7 L375.5,78.4 L374.5,78.4 L373.7,78.0 L373.0,77.1 L372.0,77.5 L372.1,76.5 L373.5,75.4 L373.5,74.9 L374.4,75.1 L374.9,74.8 L376.6,74.8 L377.0,74.3 L379.2,74.9Z\"},{\"name\":\"Chile\",\"path\":\"M222.7,275.3 L222.7,279.7 L224.9,279.7 L226.1,279.8 L225.4,280.6 L223.7,281.2 L222.7,281.2 L221.5,281.0 L220.1,280.4 L218.0,280.1 L215.5,279.0 L213.4,277.9 L210.7,275.7 L212.3,276.1 L215.1,277.4 L217.8,278.1 L218.8,277.2 L219.5,275.9 L221.3,275.0 L222.7,275.3ZM223.6,213.0 L224.3,215.7 L225.8,215.5 L226.0,216.0 L225.3,218.1 L223.2,219.0 L223.2,222.4 L222.8,223.0 L223.4,223.8 L222.0,225.0 L220.7,226.9 L220.0,228.7 L220.2,230.7 L218.9,232.7 L219.9,236.2 L220.4,236.5 L220.4,238.4 L219.2,240.3 L219.3,242.0 L217.8,243.3 L217.8,245.2 L218.4,247.1 L217.2,247.8 L216.6,249.6 L216.2,251.7 L216.5,254.1 L215.7,254.5 L216.2,256.8 L217.1,257.6 L216.4,258.4 L217.3,258.8 L217.6,259.6 L216.7,259.9 L216.9,261.1 L216.2,263.8 L215.1,265.5 L215.3,266.5 L214.7,267.8 L213.2,268.6 L213.3,270.8 L214.0,271.5 L215.4,271.4 L215.3,272.9 L216.2,274.0 L221.0,274.3 L222.9,274.6 L221.1,274.6 L220.1,275.1 L218.3,275.8 L218.0,277.7 L217.1,277.7 L214.9,277.1 L212.6,275.7 L212.6,275.7 L210.1,274.5 L209.5,273.3 L210.0,272.1 L209.0,270.8 L208.8,267.3 L209.6,265.4 L211.7,263.9 L208.7,263.3 L210.6,261.5 L211.3,258.2 L213.5,258.9 L214.6,254.8 L213.2,254.2 L212.6,256.7 L211.3,256.4 L212.0,253.6 L212.6,249.9 L213.6,248.5 L213.0,246.6 L212.8,244.3 L213.7,244.2 L214.9,241.0 L216.3,237.8 L217.1,234.8 L216.7,231.8 L217.3,230.2 L217.0,227.7 L218.2,225.3 L218.6,221.4 L219.2,217.3 L219.8,212.8 L219.7,209.5 L219.3,206.7 L220.3,206.2 L220.8,205.2 L221.8,206.5 L222.1,208.0 L223.1,208.8 L222.5,210.7 L223.6,213.0Z\"},{\"name\":\"China\",\"path\":\"M580.7,132.6 L579.0,133.6 L577.3,133.0 L577.3,131.3 L578.2,130.4 L580.4,129.8 L581.6,129.8 L582.0,130.6 L581.1,131.5 L580.7,132.6ZM615.3,70.5 L618.8,71.1 L621.2,72.5 L622.0,74.4 L625.0,74.4 L626.7,73.6 L630.1,73.0 L629.0,74.8 L628.2,75.6 L627.5,77.8 L626.2,79.7 L623.8,79.4 L622.1,80.1 L622.6,81.8 L622.3,84.1 L621.3,84.2 L621.3,85.2 L620.0,84.0 L619.2,85.2 L616.1,86.0 L616.4,87.1 L614.7,87.0 L613.7,86.4 L612.4,87.8 L610.2,88.9 L608.5,90.1 L605.7,90.7 L604.3,91.7 L602.1,92.2 L603.2,91.3 L602.8,90.5 L604.3,89.2 L603.3,88.1 L601.5,88.8 L599.3,90.2 L598.0,91.5 L596.1,91.6 L595.1,92.5 L596.1,93.9 L597.8,94.2 L597.8,95.1 L599.4,95.7 L601.6,94.3 L603.4,95.0 L604.7,95.1 L605.0,96.1 L602.2,96.7 L601.3,97.8 L599.3,98.8 L598.3,100.2 L600.5,101.3 L601.2,103.2 L602.5,105.1 L603.8,106.6 L603.8,108.1 L602.5,108.6 L603.0,109.7 L604.2,110.3 L603.9,112.0 L603.4,113.5 L602.3,113.7 L600.8,115.9 L599.2,118.5 L597.3,120.9 L594.6,122.8 L591.8,124.4 L589.5,124.7 L588.3,125.6 L587.6,124.9 L586.5,125.9 L583.7,126.9 L581.6,127.2 L580.9,129.3 L579.8,129.4 L579.3,128.0 L579.7,127.2 L577.0,126.6 L576.1,126.9 L574.1,126.4 L573.1,125.6 L573.5,124.4 L571.6,124.0 L570.7,123.3 L569.0,124.4 L567.0,124.6 L565.4,124.6 L564.3,125.1 L563.3,125.4 L563.6,127.7 L562.5,127.6 L562.4,127.1 L562.3,126.3 L560.8,126.9 L560.0,126.5 L558.5,125.8 L559.1,124.1 L557.8,123.7 L557.3,121.9 L555.2,122.2 L555.4,119.8 L557.3,118.2 L557.4,116.5 L557.4,115.0 L556.5,114.5 L555.8,113.3 L554.7,113.5 L552.5,113.2 L553.2,112.3 L552.2,111.1 L550.8,111.9 L549.1,111.4 L546.8,112.7 L545.0,114.2 L543.4,114.5 L542.5,113.9 L541.5,113.9 L540.0,113.4 L539.0,113.9 L537.6,115.4 L537.5,113.8 L536.2,114.2 L533.9,114.1 L531.6,113.6 L530.0,112.7 L528.5,112.3 L527.8,111.4 L526.7,111.1 L524.7,109.8 L523.1,109.2 L522.2,109.6 L519.4,108.2 L517.5,107.0 L516.9,104.8 L518.4,105.0 L518.4,104.0 L517.6,103.0 L517.8,101.4 L515.7,99.0 L512.4,98.2 L511.8,96.7 L510.3,95.7 L510.0,95.2 L509.7,94.0 L509.7,93.2 L508.5,92.8 L507.9,93.0 L507.4,91.1 L507.9,90.7 L507.6,90.2 L509.6,89.3 L510.9,88.9 L513.1,89.1 L513.8,87.9 L516.4,87.6 L517.1,86.8 L520.2,85.8 L520.5,85.3 L520.4,84.2 L521.7,83.6 L519.9,80.2 L523.9,79.4 L524.9,78.9 L526.4,75.3 L530.3,76.0 L531.4,75.1 L531.5,73.1 L533.2,72.9 L534.7,71.6 L535.5,71.4 L536.0,72.8 L537.7,73.9 L540.6,74.6 L541.9,76.2 L541.2,78.6 L541.9,79.4 L544.3,79.8 L547.0,80.0 L549.4,81.3 L550.6,81.5 L551.5,83.4 L552.7,84.5 L554.9,84.5 L559.0,85.0 L561.7,84.7 L563.7,85.0 L566.6,86.2 L569.0,86.2 L569.9,86.8 L572.3,85.7 L575.5,85.0 L578.5,85.0 L580.8,84.3 L582.3,83.2 L583.7,82.5 L583.3,81.9 L582.7,81.1 L583.7,79.8 L584.9,80.0 L586.9,80.4 L588.9,79.3 L592.0,78.5 L593.4,77.2 L594.8,76.7 L597.7,76.4 L599.3,76.6 L599.5,75.9 L597.7,74.5 L596.1,73.9 L594.6,74.6 L592.6,74.3 L591.5,74.5 L591.0,73.7 L592.4,71.7 L593.4,70.2 L595.8,71.0 L598.6,69.7 L598.6,68.8 L600.4,66.7 L601.5,66.1 L601.5,65.0 L600.4,64.5 L602.0,63.5 L604.5,63.1 L607.1,63.1 L610.1,63.7 L611.9,64.4 L613.1,66.4 L613.9,67.3 L614.6,68.5 L615.3,70.5Z\"},{\"name\":\"Côte d'Ivoire\",\"path\":\"M354.3,160.0 L353.4,160.0 L352.0,159.6 L350.7,159.7 L348.3,160.0 L346.9,160.6 L345.0,161.3 L344.6,161.3 L344.7,159.6 L344.9,159.4 L344.9,158.6 L344.0,157.7 L343.4,157.6 L342.8,157.1 L343.2,156.2 L343.0,155.2 L343.1,154.6 L343.4,154.6 L343.6,153.8 L343.4,153.4 L343.6,153.1 L344.3,152.8 L343.8,151.2 L343.4,150.4 L343.5,149.7 L343.9,149.6 L344.2,149.4 L344.8,149.7 L346.3,149.7 L346.7,149.1 L347.0,149.2 L347.6,149.0 L347.9,149.8 L348.4,149.6 L349.2,149.3 L350.1,149.7 L350.4,150.4 L351.3,150.8 L352.0,150.3 L353.0,150.2 L354.3,150.7 L354.9,153.6 L354.0,155.2 L353.5,157.5 L354.4,159.2 L354.3,160.0Z\"},{\"name\":\"Cameroon\",\"path\":\"M386.2,165.5 L385.9,165.4 L384.7,165.6 L383.5,165.3 L382.6,165.5 L379.3,165.4 L379.6,163.9 L378.8,162.5 L377.9,162.2 L377.5,161.3 L377.0,161.0 L377.0,160.5 L377.5,159.0 L378.5,157.1 L379.0,157.1 L380.2,155.9 L381.0,155.9 L382.1,156.7 L383.5,156.0 L383.7,155.2 L384.1,154.4 L384.4,153.4 L385.5,152.6 L385.9,151.2 L386.3,150.7 L386.6,149.7 L387.1,148.4 L388.8,146.9 L388.9,146.2 L389.2,145.8 L388.4,145.0 L388.4,144.4 L389.0,144.3 L389.8,145.6 L389.9,146.9 L389.8,148.2 L390.9,150.0 L389.8,150.0 L389.3,150.2 L388.3,150.0 L387.9,150.9 L389.1,152.1 L390.0,152.4 L390.2,153.2 L390.9,154.6 L390.6,155.2 L389.6,157.2 L389.1,157.5 L388.9,159.1 L389.1,159.9 L389.0,160.5 L389.9,161.6 L390.1,162.3 L390.8,163.3 L391.7,164.0 L391.8,164.9 L392.0,165.5 L391.9,166.5 L390.3,166.1 L388.7,165.5 L386.2,165.5Z\"},{\"name\":\"Dem. Rep. Congo\",\"path\":\"M421.7,163.0 L421.5,165.3 L422.3,165.6 L421.7,166.3 L420.9,166.8 L420.2,167.9 L419.8,168.8 L419.6,170.4 L419.2,171.2 L419.2,172.7 L418.6,173.2 L418.5,174.4 L418.2,174.6 L418.0,175.7 L418.6,176.6 L418.7,179.0 L419.0,180.8 L418.8,181.9 L419.2,183.0 L420.4,184.2 L421.5,186.7 L420.7,186.5 L418.0,186.8 L417.5,187.1 L416.9,188.3 L417.3,189.2 L417.0,191.6 L416.7,193.6 L417.3,193.9 L418.7,194.7 L419.2,194.4 L419.4,196.5 L417.9,196.5 L417.0,195.4 L416.3,194.5 L414.8,194.3 L414.3,193.2 L413.1,193.8 L411.5,193.6 L410.8,192.7 L409.6,192.5 L408.6,192.5 L408.5,191.9 L407.8,191.9 L406.9,191.7 L405.7,192.0 L404.8,192.0 L404.3,192.2 L404.4,189.8 L403.8,189.0 L403.6,187.8 L403.9,186.6 L403.5,185.8 L403.5,184.6 L401.0,184.6 L401.2,183.9 L400.2,183.9 L400.1,184.2 L398.8,184.3 L398.3,185.5 L398.0,186.0 L396.9,185.7 L396.3,186.0 L394.9,186.1 L394.2,185.1 L393.7,184.4 L393.1,183.2 L392.7,181.8 L386.8,181.7 L386.0,182.0 L385.5,181.9 L384.6,182.2 L384.4,181.6 L384.9,181.4 L384.9,180.5 L385.3,180.0 L386.0,179.6 L386.5,179.8 L387.2,179.0 L388.3,179.0 L388.4,179.6 L389.2,179.9 L390.3,178.7 L391.5,177.7 L392.0,177.1 L391.9,175.4 L392.8,173.5 L393.7,172.5 L395.0,171.5 L395.3,170.8 L395.3,170.1 L395.7,169.4 L395.5,168.3 L395.8,166.5 L396.2,165.3 L396.8,164.2 L396.9,163.0 L397.1,161.6 L397.9,160.6 L398.9,159.9 L400.6,160.6 L401.9,161.4 L403.3,161.6 L404.8,161.9 L405.4,160.7 L405.7,160.6 L406.6,160.8 L408.8,159.8 L409.6,160.2 L410.3,160.1 L410.6,159.7 L411.3,159.5 L412.8,159.7 L414.1,159.7 L414.7,159.5 L416.0,161.2 L416.9,161.4 L417.4,161.1 L418.3,161.2 L419.4,160.8 L419.9,161.7 L421.7,163.0Z\"},{\"name\":\"Congo\",\"path\":\"M386.0,179.6 L385.2,178.9 L384.6,179.2 L383.8,180.1 L382.2,178.0 L383.7,176.9 L383.0,175.5 L383.6,175.0 L385.0,174.8 L385.2,173.9 L386.2,174.9 L388.0,174.9 L388.6,174.0 L388.9,172.7 L388.6,171.1 L387.7,169.9 L388.6,167.6 L388.1,167.2 L386.6,167.4 L386.0,166.3 L386.2,165.5 L388.7,165.5 L390.3,166.1 L391.9,166.5 L392.0,165.5 L393.1,163.6 L394.3,162.5 L395.6,162.9 L396.9,163.0 L396.8,164.2 L396.2,165.3 L395.8,166.5 L395.5,168.3 L395.7,169.4 L395.3,170.1 L395.3,170.8 L395.0,171.5 L393.7,172.5 L392.8,173.5 L391.9,175.4 L392.0,177.1 L391.5,177.7 L390.3,178.7 L389.2,179.9 L388.4,179.6 L388.3,179.0 L387.2,179.0 L386.5,179.8 L386.0,179.6Z\"},{\"name\":\"Colombia\",\"path\":\"M209.3,170.3 L208.4,169.8 L207.4,169.2 L206.8,169.5 L205.2,169.2 L204.7,168.3 L204.3,168.4 L202.3,167.2 L202.0,166.6 L202.8,166.5 L202.7,165.5 L203.1,164.7 L204.1,164.6 L205.0,163.3 L205.7,162.3 L205.0,161.8 L205.4,160.7 L204.9,158.8 L205.4,158.3 L205.0,156.6 L204.2,155.6 L204.5,154.6 L205.1,154.7 L205.5,154.1 L205.1,153.0 L205.3,152.7 L206.3,152.7 L207.8,151.3 L208.7,151.1 L208.7,150.5 L209.0,148.8 L210.2,147.8 L211.4,147.8 L211.6,147.4 L213.2,147.5 L214.7,146.5 L215.5,146.1 L216.5,145.1 L217.2,145.2 L217.7,145.8 L217.3,146.4 L216.1,146.8 L215.5,147.8 L214.8,148.4 L214.2,149.1 L213.9,150.5 L213.4,151.7 L214.4,151.8 L214.7,152.7 L215.1,153.2 L215.3,154.0 L215.0,154.7 L215.1,155.2 L215.6,155.3 L216.1,156.0 L218.7,155.8 L219.8,156.1 L221.2,157.8 L222.0,157.6 L223.5,157.7 L224.6,157.5 L225.3,157.8 L225.0,158.9 L224.5,159.6 L224.4,161.0 L224.8,162.3 L225.3,162.9 L225.4,163.4 L224.4,164.4 L225.1,164.8 L225.6,165.5 L226.2,167.5 L225.9,167.7 L225.5,166.6 L224.9,165.9 L224.3,166.6 L220.4,166.6 L220.4,167.8 L221.6,168.0 L221.5,168.8 L221.1,168.6 L220.0,168.9 L220.0,170.4 L220.8,171.1 L221.2,172.2 L221.1,173.1 L220.2,178.6 L219.2,177.5 L218.6,177.5 L219.9,175.5 L218.4,174.5 L217.2,174.7 L216.5,174.3 L215.3,174.9 L213.9,174.6 L212.7,172.5 L211.8,172.0 L211.1,171.1 L209.8,170.1 L209.3,170.3Z\"},{\"name\":\"Costa Rica\",\"path\":\"M194.1,153.5 L193.0,153.1 L192.6,152.7 L192.8,152.3 L192.7,151.9 L192.2,151.4 L191.4,151.0 L190.7,150.8 L190.6,150.2 L190.0,149.8 L190.2,150.4 L189.8,150.9 L189.3,150.3 L188.7,150.1 L188.4,149.7 L188.4,149.1 L188.7,148.5 L188.1,148.2 L188.6,147.8 L188.9,147.6 L190.2,148.1 L190.7,147.8 L191.3,148.0 L191.6,148.4 L192.2,148.5 L192.7,148.1 L193.2,149.2 L194.0,150.0 L194.9,150.9 L194.1,151.0 L194.1,151.9 L194.6,152.1 L194.3,152.4 L194.3,152.7 L194.2,153.2 L194.1,153.5Z\"},{\"name\":\"Cuba\",\"path\":\"M195.5,123.6 L197.2,123.8 L198.8,123.8 L200.6,124.5 L201.4,125.2 L203.3,125.0 L204.0,125.4 L205.7,126.7 L207.0,127.6 L207.6,127.6 L208.8,128.0 L208.7,128.5 L210.1,128.6 L211.6,129.4 L211.4,129.9 L210.1,130.2 L208.7,130.3 L207.4,130.1 L204.5,130.3 L205.8,129.2 L205.0,128.7 L203.7,128.5 L203.0,127.9 L202.6,126.8 L201.4,126.9 L199.6,126.3 L199.0,125.9 L196.4,125.6 L195.7,125.2 L196.4,124.7 L194.4,124.6 L193.0,125.7 L192.2,125.7 L191.9,126.2 L190.9,126.4 L190.1,126.2 L191.1,125.6 L191.5,124.9 L192.4,124.4 L193.5,124.0 L195.0,123.8 L195.5,123.6Z\"},{\"name\":\"N. Cyprus\",\"path\":\"M425.5,99.7 L425.6,99.7 L425.9,99.2 L427.3,99.3 L429.2,98.7 L427.8,99.5 L427.9,99.9 L427.7,99.8 L427.4,100.0 L427.1,99.9 L427.0,100.0 L426.9,99.8 L426.8,99.7 L426.4,99.7 L425.8,99.8 L425.5,99.7Z\"},{\"name\":\"Cyprus\",\"path\":\"M427.9,99.9 L428.0,100.0 L426.0,100.9 L425.0,100.6 L424.5,99.8 L425.5,99.7 L425.8,99.8 L426.4,99.7 L426.8,99.7 L426.9,99.8 L427.0,100.0 L427.1,99.9 L427.4,100.0 L427.7,99.8 L427.9,99.9Z\"},{\"name\":\"Czech Rep.\",\"path\":\"M393.9,72.8 L393.0,72.4 L392.1,72.5 L390.5,71.9 L389.8,72.1 L388.7,72.9 L387.2,72.2 L386.1,71.4 L385.0,70.9 L384.8,70.1 L384.5,69.5 L385.9,69.0 L386.7,68.5 L388.1,68.1 L388.6,67.8 L389.1,68.0 L390.0,67.8 L391.0,68.4 L392.5,68.6 L392.4,69.2 L393.4,69.6 L393.7,69.1 L395.1,69.3 L395.3,69.9 L396.8,70.0 L397.7,71.0 L397.1,71.0 L396.8,71.4 L396.3,71.5 L396.2,71.9 L395.8,72.0 L395.8,72.2 L395.1,72.4 L394.2,72.4 L393.9,72.8Z\"},{\"name\":\"Germany\",\"path\":\"M379.8,60.0 L379.9,60.8 L381.9,61.3 L381.9,62.0 L383.9,61.6 L385.0,61.1 L387.3,61.8 L388.2,62.5 L388.7,63.5 L388.1,64.0 L388.9,64.8 L389.4,65.8 L389.2,66.5 L390.0,67.8 L389.1,68.0 L388.6,67.8 L388.1,68.1 L386.7,68.5 L385.9,69.0 L384.5,69.5 L384.8,70.1 L385.0,70.9 L386.1,71.4 L387.2,72.2 L386.5,73.2 L385.8,73.4 L386.1,74.7 L385.9,75.1 L385.2,74.7 L384.3,74.6 L382.9,75.0 L381.1,74.9 L380.8,75.4 L379.8,74.8 L379.2,74.9 L377.0,74.3 L376.6,74.8 L374.9,74.8 L375.2,73.3 L376.2,72.0 L373.3,71.6 L372.4,71.1 L372.5,70.2 L372.1,69.7 L372.3,68.4 L372.0,66.3 L373.2,66.3 L373.7,65.5 L374.2,63.7 L373.8,63.0 L374.2,62.6 L375.9,62.5 L376.2,62.9 L377.6,62.0 L377.1,61.2 L377.1,60.1 L378.6,60.3 L379.8,60.0Z\"},{\"name\":\"Djibouti\",\"path\":\"M446.2,144.6 L446.6,145.2 L446.6,146.1 L445.4,146.5 L446.3,147.1 L445.6,148.1 L445.1,147.8 L444.6,147.9 L443.5,147.9 L443.5,147.3 L443.3,146.7 L444.0,145.8 L444.7,144.9 L445.6,145.1 L446.2,144.6Z\"},{\"name\":\"Denmark\",\"path\":\"M385.4,58.8 L384.2,60.4 L382.1,59.3 L381.8,58.4 L384.7,57.8 L385.4,58.8ZM381.8,57.1 L381.3,57.8 L380.7,57.6 L379.3,59.1 L379.8,60.0 L378.6,60.3 L377.1,60.1 L376.2,59.0 L376.2,56.9 L376.5,56.4 L377.1,55.8 L378.8,55.7 L379.6,55.1 L381.2,54.5 L381.1,55.6 L380.5,56.2 L380.7,56.8 L381.8,57.1Z\"},{\"name\":\"Dominican Rep.\",\"path\":\"M216.6,130.6 L216.8,130.2 L218.4,130.2 L219.6,130.8 L220.1,130.7 L220.5,131.4 L221.6,131.4 L221.5,132.0 L222.4,132.0 L223.4,132.8 L222.6,133.6 L221.7,133.2 L220.8,133.2 L220.1,133.1 L219.7,133.5 L219.0,133.6 L218.7,133.1 L218.0,133.4 L217.2,134.8 L216.7,134.5 L216.6,133.9 L216.6,133.4 L216.1,132.8 L216.6,132.4 L216.8,131.7 L216.6,130.6Z\"},{\"name\":\"Algeria\",\"path\":\"M384.0,123.1 L377.1,126.9 L371.4,130.8 L368.5,131.7 L366.3,131.9 L366.3,130.6 L365.4,130.3 L364.1,129.7 L363.6,128.8 L356.9,124.4 L350.2,120.1 L342.6,115.2 L342.7,114.8 L342.7,114.7 L342.7,112.3 L345.9,110.8 L347.9,110.5 L349.5,110.0 L350.3,109.0 L352.6,108.2 L352.7,106.7 L353.9,106.6 L354.8,105.8 L357.4,105.5 L357.8,104.7 L357.2,104.3 L356.5,102.2 L356.4,100.9 L355.7,99.7 L357.6,98.6 L359.7,98.2 L361.0,97.4 L362.9,96.8 L366.3,96.4 L369.6,96.3 L370.6,96.6 L372.5,95.8 L374.7,95.8 L375.5,96.2 L376.8,96.1 L376.4,97.1 L376.8,99.0 L376.3,100.7 L375.0,101.8 L375.2,103.3 L376.9,104.5 L376.9,105.0 L378.1,105.8 L379.0,109.4 L379.6,111.2 L379.7,112.1 L379.4,113.7 L379.5,114.6 L379.3,115.7 L379.4,117.0 L378.6,117.8 L379.8,119.3 L379.9,120.1 L380.6,121.2 L381.5,120.9 L383.1,121.8 L384.0,123.1Z\"},{\"name\":\"Ecuador\",\"path\":\"M199.4,176.8 L200.5,175.3 L200.0,174.4 L199.3,175.4 L198.1,174.5 L198.5,173.9 L198.1,172.1 L198.8,171.8 L199.2,170.6 L200.0,169.3 L199.8,168.5 L200.9,168.0 L202.3,167.2 L204.3,168.4 L204.7,168.3 L205.2,169.2 L206.8,169.5 L207.4,169.2 L208.4,169.8 L209.3,170.3 L209.5,171.8 L208.9,173.1 L206.7,175.2 L204.3,176.0 L203.1,177.7 L202.7,179.1 L201.6,179.9 L200.8,178.9 L199.9,178.7 L199.1,178.9 L199.1,178.1 L199.6,177.6 L199.4,176.8Z\"},{\"name\":\"Egypt\",\"path\":\"M429.8,111.0 L429.3,111.8 L428.9,113.3 L428.3,114.4 L427.8,114.7 L427.2,114.1 L426.3,113.2 L424.8,110.3 L424.6,110.5 L425.5,112.6 L426.7,114.6 L428.2,117.7 L428.9,118.8 L429.6,119.9 L431.4,122.1 L431.0,122.5 L431.1,123.8 L433.4,125.6 L433.7,126.0 L425.8,126.0 L418.0,126.0 L410.0,126.0 L410.0,118.6 L410.0,111.5 L409.4,109.9 L409.9,108.7 L409.6,107.8 L410.3,106.9 L413.0,106.8 L414.9,107.4 L416.9,107.9 L417.8,108.3 L419.4,107.6 L420.2,107.1 L422.0,106.9 L423.4,107.1 L423.9,108.1 L424.4,107.5 L426.0,108.0 L427.5,108.1 L428.5,107.6 L429.8,111.0Z\"},{\"name\":\"Eritrea\",\"path\":\"M444.7,144.9 L444.0,144.3 L443.2,143.1 L442.3,142.5 L441.8,141.8 L440.1,141.0 L438.7,140.9 L438.2,140.5 L437.0,141.0 L435.8,140.1 L435.2,141.6 L432.9,141.2 L432.6,140.4 L433.5,137.4 L433.7,136.1 L434.3,135.5 L435.8,135.1 L436.8,134.0 L438.0,136.3 L438.5,138.2 L439.6,139.1 L442.4,141.0 L443.5,142.2 L444.6,143.3 L445.2,144.0 L446.2,144.6 L445.6,145.1 L444.7,144.9Z\"},{\"name\":\"Spain\",\"path\":\"M341.9,86.2 L342.0,84.8 L341.2,83.9 L344.0,82.5 L346.5,82.9 L349.2,82.9 L351.3,83.2 L353.0,83.1 L356.2,83.2 L357.0,83.9 L360.7,84.8 L361.4,84.4 L363.7,85.3 L366.0,85.1 L366.1,86.2 L364.2,87.5 L361.6,88.0 L361.4,88.6 L360.2,89.8 L359.4,91.4 L360.2,92.5 L359.1,93.4 L358.6,94.7 L357.1,95.1 L355.7,96.7 L353.2,96.7 L351.3,96.6 L350.0,97.4 L349.2,98.1 L348.3,97.9 L347.5,97.3 L347.0,96.1 L345.1,95.8 L344.9,95.1 L345.7,94.4 L345.9,93.8 L345.3,93.3 L345.8,91.9 L345.0,90.7 L345.9,90.6 L345.9,89.6 L346.3,89.3 L346.3,87.8 L347.2,87.2 L346.7,86.2 L345.5,86.2 L345.2,86.4 L344.0,86.4 L343.5,85.4 L342.7,85.7 L341.9,86.2Z\"},{\"name\":\"Estonia\",\"path\":\"M408.6,54.4 L408.9,53.2 L408.1,53.5 L406.9,52.8 L406.7,51.6 L409.2,51.1 L411.7,50.8 L413.9,51.1 L416.0,51.0 L416.3,51.4 L414.8,52.6 L415.4,54.4 L414.6,55.1 L412.9,55.0 L411.2,54.3 L410.3,54.1 L408.6,54.4Z\"},{\"name\":\"Ethiopia\",\"path\":\"M435.8,140.1 L437.0,141.0 L438.2,140.5 L438.7,140.9 L440.1,141.0 L441.8,141.8 L442.3,142.5 L443.2,143.1 L444.0,144.3 L444.7,144.9 L444.0,145.8 L443.3,146.7 L443.5,147.3 L443.5,147.9 L444.6,147.9 L445.1,147.8 L445.6,148.1 L445.1,148.9 L445.9,150.0 L446.6,150.9 L447.4,151.6 L453.9,154.0 L455.6,154.0 L449.9,160.0 L447.3,160.1 L445.5,161.5 L444.3,161.5 L443.7,162.2 L442.3,162.2 L441.5,161.5 L439.7,162.3 L439.1,163.2 L437.8,163.0 L437.3,162.8 L436.9,162.8 L436.2,162.8 L433.7,161.1 L432.3,161.1 L431.6,160.4 L431.6,159.3 L430.6,159.0 L429.4,156.8 L428.5,156.3 L428.2,155.5 L427.1,154.6 L425.9,154.4 L426.6,153.3 L427.7,153.2 L427.9,152.6 L427.9,150.8 L428.5,148.7 L429.5,148.2 L429.7,147.4 L430.5,145.8 L431.7,144.8 L432.5,142.9 L432.9,141.2 L435.2,141.6 L435.8,140.1Z\"},{\"name\":\"Finland\",\"path\":\"M417.2,31.9 L416.9,33.3 L420.0,34.6 L418.1,36.1 L420.4,38.4 L419.1,40.1 L420.9,41.6 L420.1,42.9 L423.0,44.3 L422.3,45.3 L420.4,46.4 L416.1,49.0 L412.5,49.2 L409.0,49.9 L405.7,50.3 L404.6,49.2 L402.6,48.6 L403.1,46.6 L402.1,44.8 L403.1,43.6 L404.9,42.4 L409.5,40.2 L410.8,39.8 L410.6,38.9 L407.8,38.0 L407.1,37.2 L407.1,34.1 L404.0,32.8 L401.3,31.8 L402.5,31.3 L404.7,32.3 L407.3,32.2 L409.5,32.7 L411.4,31.8 L412.4,30.3 L415.5,29.7 L418.0,30.5 L417.2,31.9Z\"},{\"name\":\"Fiji\",\"path\":\"M716.7,204.7 L717.4,205.3 L717.1,206.3 L715.9,206.6 L714.8,206.3 L714.6,205.4 L715.3,204.8 L716.3,205.0 L716.7,204.7ZM718.7,203.6 L717.5,204.0 L717.2,203.3 L718.2,202.9 L718.8,202.8 L720.0,202.1 L720.0,203.1 L718.7,203.6ZM0.2,203.0 L0.0,203.1 L0.0,202.1 L0.4,202.0 L0.2,203.0Z\"},{\"name\":\"Falkland Is.\",\"path\":\"M237.6,273.7 L240.0,272.5 L241.7,273.0 L242.9,272.2 L244.5,273.1 L243.9,273.8 L241.2,274.4 L240.3,273.7 L238.6,274.6 L237.6,273.7Z\"},{\"name\":\"France\",\"path\":\"M254.9,165.0 L254.1,165.8 L253.2,165.9 L252.9,165.3 L252.4,165.2 L251.8,165.8 L251.0,165.4 L251.5,164.5 L251.6,163.6 L252.0,162.8 L251.2,161.6 L251.0,160.2 L252.1,158.5 L252.8,158.7 L254.2,159.2 L256.4,160.9 L256.7,161.7 L255.5,163.5 L254.9,165.0ZM379.1,85.7 L378.5,87.2 L377.6,86.8 L377.1,85.5 L377.5,84.7 L378.8,84.0 L379.1,85.7ZM367.2,69.2 L368.6,70.2 L369.6,70.0 L371.3,70.9 L371.8,71.1 L372.4,71.1 L373.3,71.6 L376.2,72.0 L375.2,73.3 L374.9,74.8 L374.4,75.1 L373.5,74.9 L373.5,75.4 L372.1,76.5 L372.0,77.5 L373.0,77.1 L373.7,78.0 L373.6,78.6 L374.2,79.3 L373.5,79.9 L374.0,81.5 L375.1,81.7 L374.9,82.6 L373.1,83.7 L369.1,83.2 L366.2,83.8 L366.0,85.1 L363.7,85.3 L361.4,84.4 L360.7,84.8 L357.0,83.9 L356.2,83.2 L357.2,82.0 L357.6,78.0 L355.5,75.9 L354.1,74.9 L351.0,74.1 L350.8,72.6 L353.4,72.2 L356.8,72.7 L356.1,70.4 L358.0,71.3 L362.7,69.7 L363.3,68.1 L365.0,67.7 L365.3,68.4 L366.2,68.4 L367.2,69.2Z\"},{\"name\":\"Gabon\",\"path\":\"M382.2,178.0 L380.1,175.9 L378.8,174.3 L377.6,172.2 L377.7,171.6 L378.1,170.9 L378.6,169.5 L379.0,168.0 L379.7,167.9 L382.6,167.9 L382.6,165.5 L383.5,165.3 L384.7,165.6 L385.9,165.4 L386.2,165.5 L386.0,166.3 L386.6,167.4 L388.1,167.2 L388.6,167.6 L387.7,169.9 L388.6,171.1 L388.9,172.7 L388.6,174.0 L388.0,174.9 L386.2,174.9 L385.2,173.9 L385.0,174.8 L383.6,175.0 L383.0,175.5 L383.7,176.9 L382.2,178.0Z\"},{\"name\":\"United Kingdom\",\"path\":\"M348.7,60.9 L347.6,62.3 L346.1,61.9 L344.9,61.9 L345.3,60.8 L344.9,59.7 L346.5,59.7 L348.7,60.9ZM354.0,52.7 L351.9,54.9 L353.9,54.6 L356.1,54.6 L355.6,56.3 L353.8,58.1 L355.8,58.2 L356.0,58.4 L357.8,60.8 L359.1,61.1 L360.4,63.3 L360.9,64.1 L363.4,64.5 L363.1,65.8 L362.1,66.4 L362.9,67.4 L361.1,68.5 L358.4,68.5 L355.0,69.0 L354.1,68.6 L352.8,69.5 L350.9,69.3 L349.5,70.1 L348.4,69.7 L351.4,67.6 L353.2,67.1 L353.2,67.1 L350.0,66.8 L349.5,66.0 L351.6,65.4 L350.5,64.3 L350.8,63.0 L353.8,63.2 L353.8,63.2 L354.1,62.0 L352.8,60.8 L352.7,60.8 L350.3,60.4 L349.8,59.9 L350.6,59.0 L349.9,58.4 L348.8,59.4 L348.7,57.4 L347.7,56.4 L348.4,54.4 L350.0,52.7 L351.6,52.9 L354.0,52.7Z\"},{\"name\":\"Georgia\",\"path\":\"M443.1,86.9 L443.4,86.1 L442.9,84.7 L441.8,84.0 L440.6,83.7 L439.9,83.1 L440.2,82.9 L441.8,83.2 L444.8,83.6 L447.5,84.5 L447.9,84.9 L449.1,84.6 L450.9,85.0 L451.6,85.8 L452.8,86.3 L452.3,86.6 L453.3,87.6 L453.0,87.9 L451.9,87.8 L450.4,87.2 L449.9,87.5 L447.2,87.8 L445.2,86.8 L443.1,86.9Z\"},{\"name\":\"Ghana\",\"path\":\"M362.1,158.1 L359.0,159.3 L357.9,160.0 L356.1,160.6 L354.3,160.0 L354.4,159.2 L353.5,157.5 L354.0,155.2 L354.9,153.6 L354.3,150.7 L354.1,149.2 L354.1,148.1 L357.6,148.0 L358.5,148.1 L359.1,147.8 L360.0,148.0 L359.9,148.6 L360.7,149.6 L360.7,151.1 L360.9,152.6 L361.4,153.4 L361.0,155.2 L361.1,156.2 L361.7,157.4 L362.1,158.1Z\"},{\"name\":\"Guinea\",\"path\":\"M343.1,154.6 L342.6,154.6 L342.1,155.4 L341.6,155.4 L341.2,154.9 L341.3,154.1 L340.5,152.9 L340.0,153.1 L339.5,153.2 L339.0,153.3 L339.0,152.6 L338.7,152.0 L338.8,151.5 L338.3,150.6 L337.8,149.9 L336.2,149.9 L335.7,150.3 L335.1,150.3 L334.8,150.8 L334.6,151.3 L333.5,152.2 L332.6,151.0 L331.9,150.2 L331.3,150.0 L330.8,149.6 L330.6,148.7 L330.3,148.2 L329.7,147.9 L330.6,146.9 L331.2,147.0 L331.8,146.6 L332.2,146.6 L332.5,146.4 L332.3,145.7 L332.6,145.5 L332.6,144.8 L333.6,144.8 L335.0,145.3 L335.4,145.3 L335.6,145.1 L336.7,145.2 L337.0,145.1 L337.1,145.8 L337.4,145.8 L337.9,145.6 L338.3,145.6 L338.8,146.2 L339.7,146.3 L340.2,145.9 L340.9,145.6 L341.3,145.3 L341.7,145.4 L342.2,145.8 L342.4,146.4 L343.2,147.2 L342.8,147.7 L342.8,148.4 L343.2,148.2 L343.4,148.4 L343.3,149.0 L343.9,149.6 L343.5,149.7 L343.4,150.4 L343.8,151.2 L344.3,152.8 L343.6,153.1 L343.4,153.4 L343.6,153.8 L343.4,154.6 L343.1,154.6Z\"},{\"name\":\"Gambia\",\"path\":\"M326.3,143.7 L326.6,142.8 L328.8,142.8 L329.2,142.3 L329.8,142.2 L330.6,142.7 L331.2,142.7 L331.9,142.4 L332.3,143.0 L331.4,143.4 L330.6,143.4 L329.7,143.0 L329.0,143.4 L328.6,143.5 L328.1,143.7 L326.3,143.7Z\"},{\"name\":\"Guinea-Bissau\",\"path\":\"M329.7,147.9 L328.7,147.1 L327.8,147.0 L327.4,146.4 L327.4,146.1 L326.8,145.7 L326.6,145.2 L327.7,144.9 L328.4,145.0 L328.9,144.7 L332.6,144.8 L332.6,145.5 L332.3,145.7 L332.5,146.4 L332.2,146.6 L331.8,146.6 L331.2,147.0 L330.6,146.9 L329.7,147.9Z\"},{\"name\":\"Eq. Guinea\",\"path\":\"M379.0,168.0 L378.6,167.7 L379.3,165.4 L382.6,165.5 L382.6,167.9 L379.7,167.9 L379.0,168.0Z\"},{\"name\":\"Greece\",\"path\":\"M407.4,98.6 L408.5,99.3 L410.1,99.2 L411.5,99.3 L411.5,99.6 L412.6,99.4 L412.3,100.0 L409.4,100.2 L409.5,99.8 L407.0,99.4 L407.4,98.6ZM413.2,86.9 L412.6,88.1 L412.1,88.4 L410.9,88.3 L409.9,88.1 L407.4,88.6 L408.8,89.8 L407.8,90.1 L406.7,90.1 L405.6,89.0 L405.3,89.5 L405.7,90.7 L406.7,91.6 L405.9,92.1 L407.1,93.0 L408.1,93.6 L408.1,94.7 L406.2,94.2 L406.8,95.2 L405.5,95.4 L406.3,97.2 L405.0,97.2 L403.3,96.3 L402.6,94.7 L402.2,93.4 L401.5,92.5 L400.4,91.3 L400.3,90.8 L401.2,89.8 L401.3,89.1 L402.0,88.8 L402.0,88.3 L403.3,88.1 L404.1,87.7 L405.2,87.7 L405.5,87.4 L405.9,87.3 L407.4,87.4 L409.0,86.8 L410.4,87.5 L412.2,87.3 L412.2,86.3 L413.2,86.9Z\"},{\"name\":\"Greenland\",\"path\":\"M266.5,4.7 L273.2,3.5 L280.2,3.6 L282.8,2.9 L289.8,2.7 L305.8,3.0 L318.3,4.5 L314.6,5.3 L307.0,5.4 L296.2,5.6 L297.2,6.0 L304.3,5.7 L310.3,6.4 L314.2,5.8 L315.9,6.5 L313.7,7.7 L318.8,7.0 L328.5,6.2 L334.5,6.6 L335.6,7.4 L327.4,8.8 L326.3,9.3 L319.9,9.6 L324.5,9.7 L322.2,11.2 L320.6,12.5 L320.7,14.7 L323.1,16.0 L319.9,16.1 L316.6,16.7 L320.3,17.8 L320.8,19.5 L318.7,19.7 L321.3,21.4 L316.8,21.6 L319.1,22.4 L318.5,23.1 L315.7,23.4 L312.9,23.4 L315.4,24.7 L315.4,25.6 L311.4,24.8 L310.4,25.3 L313.1,25.8 L315.7,27.1 L316.5,28.7 L312.9,29.1 L311.4,28.3 L308.9,27.1 L309.6,28.5 L307.3,29.5 L312.5,29.6 L315.3,29.7 L309.9,31.5 L304.5,33.1 L298.7,33.7 L296.4,33.8 L294.4,34.5 L291.6,36.6 L287.3,38.0 L285.9,38.1 L283.2,38.6 L280.4,39.1 L278.7,40.3 L278.6,41.7 L277.6,43.0 L274.4,44.6 L275.2,46.2 L274.3,47.9 L273.2,49.8 L270.4,49.9 L267.5,48.3 L263.5,48.3 L261.5,47.2 L260.2,45.2 L256.7,42.7 L255.7,41.4 L255.4,39.6 L252.7,37.8 L253.4,36.3 L252.1,35.6 L254.0,33.3 L257.0,32.5 L257.8,31.7 L258.3,30.1 L256.0,30.9 L254.9,31.1 L253.1,31.4 L250.6,30.8 L250.5,29.4 L251.3,28.4 L253.1,28.3 L257.2,28.9 L253.8,27.6 L252.0,26.9 L250.0,27.2 L248.3,26.7 L250.6,24.8 L249.3,24.1 L247.8,22.7 L245.4,20.6 L242.8,19.8 L242.8,19.0 L237.5,17.8 L233.2,17.6 L227.9,17.7 L223.0,17.9 L220.7,17.2 L217.2,16.0 L222.4,15.4 L226.5,15.2 L217.9,14.7 L213.4,13.9 L213.7,13.1 L221.3,12.2 L228.6,11.2 L229.4,10.5 L224.0,9.8 L225.7,9.0 L232.6,7.6 L235.5,7.4 L234.7,6.5 L239.4,5.9 L245.6,5.6 L251.7,5.6 L253.9,6.2 L259.2,5.1 L264.0,5.9 L266.8,6.0 L271.0,6.7 L266.2,5.6 L266.5,4.7Z\"},{\"name\":\"Guatemala\",\"path\":\"M179.8,142.5 L178.8,142.2 L177.5,142.1 L176.6,141.7 L175.5,140.9 L175.6,140.3 L175.8,139.9 L175.5,139.5 L176.5,137.9 L179.1,137.9 L179.1,137.2 L178.8,137.1 L178.6,136.6 L177.8,136.2 L177.1,135.5 L178.0,135.5 L178.0,134.4 L179.9,134.4 L181.7,134.4 L181.7,136.0 L181.5,138.2 L182.1,138.2 L182.8,138.6 L183.0,138.3 L183.5,138.5 L182.6,139.3 L181.7,139.9 L181.5,140.3 L181.7,140.6 L181.3,141.2 L180.8,141.3 L180.9,141.5 L180.6,141.7 L179.9,142.2 L179.8,142.5Z\"},{\"name\":\"Guyana\",\"path\":\"M240.5,153.3 L241.8,154.0 L243.0,155.3 L243.1,156.3 L243.8,156.4 L244.9,157.4 L245.7,158.1 L245.4,159.9 L244.2,160.4 L244.3,160.8 L243.9,161.9 L244.8,163.3 L245.4,163.3 L245.7,164.5 L246.9,166.2 L246.4,166.3 L245.3,166.1 L244.7,166.6 L243.8,167.0 L243.1,167.1 L242.9,167.5 L241.9,167.4 L240.7,166.4 L240.6,165.5 L240.1,164.5 L240.4,162.8 L240.9,162.1 L240.5,161.2 L239.8,160.9 L240.0,160.0 L239.6,159.5 L238.5,159.6 L237.2,158.1 L237.7,157.5 L237.7,156.6 L238.9,156.3 L239.4,155.9 L238.7,155.2 L238.9,154.4 L240.5,153.3Z\"},{\"name\":\"Honduras\",\"path\":\"M185.4,144.0 L185.0,143.4 L184.4,143.2 L184.6,142.4 L184.3,142.2 L183.9,142.1 L183.0,142.3 L182.9,142.0 L182.3,141.7 L181.9,141.3 L181.3,141.2 L181.7,140.6 L181.5,140.3 L181.7,139.9 L182.6,139.3 L183.5,138.5 L183.8,138.6 L184.2,138.3 L184.8,138.2 L185.0,138.4 L185.3,138.3 L186.2,138.5 L187.1,138.4 L187.8,138.2 L188.0,138.0 L188.6,138.1 L189.1,138.2 L189.6,138.2 L190.0,138.0 L190.9,138.3 L191.3,138.3 L191.9,138.7 L192.5,139.2 L193.2,139.5 L193.7,140.0 L193.0,140.0 L192.7,140.2 L192.0,140.5 L191.5,140.5 L191.1,140.8 L190.7,140.7 L190.4,140.4 L190.2,140.4 L189.9,140.9 L189.7,140.9 L189.7,141.3 L189.0,141.8 L188.6,142.1 L188.4,142.3 L187.8,141.9 L187.4,142.5 L187.0,142.4 L186.5,142.5 L186.5,143.5 L186.2,143.5 L186.0,143.9 L185.4,144.0Z\"},{\"name\":\"Croatia\",\"path\":\"M397.7,78.2 L398.1,79.0 L398.8,79.5 L398.0,80.3 L397.1,79.8 L395.7,79.9 L394.0,79.5 L393.1,79.6 L392.6,80.0 L391.9,79.5 L391.5,80.4 L392.5,81.3 L392.9,81.9 L393.8,82.7 L394.6,83.1 L395.3,83.9 L397.1,84.7 L396.9,85.0 L395.0,84.3 L393.9,83.6 L392.0,83.0 L390.3,81.5 L390.8,81.4 L389.8,80.5 L389.8,79.8 L388.5,79.5 L387.9,80.4 L387.3,79.7 L387.4,79.0 L387.4,79.0 L388.8,79.1 L389.2,78.7 L389.9,79.1 L390.7,79.1 L390.6,78.5 L391.3,78.3 L391.5,77.5 L393.1,77.0 L393.8,77.2 L395.3,78.1 L396.9,78.5 L397.7,78.2Z\"},{\"name\":\"Haiti\",\"path\":\"M213.6,130.2 L214.8,130.3 L216.6,130.6 L216.8,131.7 L216.6,132.4 L216.1,132.8 L216.6,133.4 L216.6,133.9 L215.3,133.6 L214.3,133.7 L213.1,133.6 L212.2,133.9 L211.1,133.3 L211.3,132.7 L213.1,132.9 L214.6,133.1 L215.3,132.7 L214.4,131.8 L214.4,131.0 L213.2,130.7 L213.6,130.2Z\"},{\"name\":\"Hungary\",\"path\":\"M392.4,76.3 L393.1,75.0 L392.7,74.6 L393.8,74.6 L394.0,73.8 L395.0,74.3 L395.7,74.5 L397.4,74.2 L397.6,73.8 L398.3,73.8 L399.3,73.5 L399.5,73.6 L400.5,73.3 L400.9,72.9 L401.6,72.8 L403.7,73.4 L404.2,73.2 L405.3,73.7 L405.4,74.2 L404.2,74.7 L403.3,76.0 L402.0,77.4 L400.4,77.7 L399.2,77.7 L397.7,78.2 L396.9,78.5 L395.3,78.1 L393.8,77.2 L393.1,77.0 L392.7,76.3 L392.4,76.3Z\"},{\"name\":\"Indonesia\",\"path\":\"M601.4,190.5 L600.6,190.5 L597.9,189.1 L599.8,188.7 L600.9,189.3 L601.6,189.9 L601.4,190.5ZM608.9,190.3 L607.2,190.7 L606.9,190.5 L607.1,189.8 L608.0,188.6 L609.9,187.8 L610.1,188.2 L610.2,188.8 L608.9,190.3ZM595.8,186.2 L596.5,186.7 L597.8,186.6 L598.3,187.4 L595.9,187.8 L594.6,188.1 L593.5,188.1 L594.2,186.9 L595.3,186.9 L595.8,186.2ZM605.8,186.2 L605.5,187.3 L602.5,187.9 L599.8,187.6 L599.8,186.9 L601.4,186.5 L602.7,187.1 L604.0,186.9 L605.8,186.2ZM577.2,183.6 L581.1,183.8 L581.5,182.9 L585.2,183.9 L586.0,185.2 L589.0,185.6 L591.4,186.7 L589.1,187.5 L586.9,186.7 L585.1,186.8 L583.0,186.6 L581.2,186.2 L578.9,185.5 L577.4,185.3 L576.6,185.5 L572.9,184.7 L572.6,183.8 L570.7,183.7 L572.1,181.8 L574.5,181.9 L576.1,182.7 L577.0,182.8 L577.2,183.6ZM629.4,182.4 L628.4,183.8 L628.2,182.3 L628.6,181.6 L629.0,180.9 L629.5,181.5 L629.4,182.4ZM614.5,176.9 L613.7,177.6 L612.4,177.2 L612.0,176.4 L614.0,176.3 L614.5,176.9ZM620.9,176.2 L621.7,177.7 L620.0,176.9 L618.3,176.7 L617.2,176.9 L615.8,176.8 L616.3,175.7 L618.7,175.6 L620.9,176.2ZM628.3,172.3 L628.8,175.5 L630.9,176.7 L632.6,174.6 L634.9,173.4 L636.7,173.4 L638.4,174.1 L639.9,174.8 L642.0,175.2 L642.0,181.7 L642.1,188.2 L640.3,186.6 L638.3,186.2 L637.8,186.8 L635.2,186.8 L636.1,185.2 L637.3,184.6 L636.8,182.5 L635.9,180.8 L632.0,179.1 L630.3,178.9 L627.3,177.1 L626.7,178.0 L626.0,178.2 L625.5,177.5 L625.5,176.6 L624.0,175.6 L626.1,174.9 L627.6,175.0 L627.4,174.4 L624.5,174.4 L623.7,173.2 L621.9,172.9 L621.0,171.9 L623.7,171.4 L624.8,170.7 L628.0,171.6 L628.3,172.3ZM610.5,167.2 L608.9,169.1 L607.4,169.5 L605.4,169.1 L602.1,169.2 L600.4,169.5 L600.1,171.0 L601.9,172.8 L603.0,171.9 L606.7,171.2 L606.5,172.2 L605.6,171.9 L604.8,173.0 L603.0,173.8 L604.9,176.4 L604.5,177.1 L606.3,179.4 L606.3,180.7 L605.3,181.3 L604.5,180.6 L605.4,178.9 L603.5,179.7 L603.0,179.1 L603.2,178.4 L601.8,177.2 L601.9,175.3 L600.6,175.9 L600.8,178.2 L600.9,181.1 L599.6,181.3 L598.7,180.8 L599.3,178.9 L599.0,177.0 L598.2,177.0 L597.5,175.6 L598.4,174.3 L598.6,172.7 L599.7,169.7 L600.1,168.9 L601.8,167.4 L603.3,168.0 L605.9,168.2 L608.2,168.2 L610.1,166.7 L610.5,167.2ZM617.4,167.7 L617.3,169.5 L616.2,169.3 L615.9,170.5 L616.8,171.6 L616.2,171.8 L615.4,170.5 L614.8,168.0 L615.2,166.4 L615.9,165.7 L616.0,166.7 L617.2,166.9 L617.4,167.7ZM595.8,166.3 L598.0,168.2 L595.6,168.4 L595.0,169.8 L595.0,171.6 L593.1,173.0 L593.1,175.0 L592.3,178.0 L592.0,177.3 L589.7,178.2 L588.9,177.0 L587.5,176.9 L586.5,176.2 L584.1,177.0 L583.4,176.0 L582.1,176.1 L580.4,175.9 L580.1,173.2 L579.1,172.6 L578.2,170.9 L577.9,169.2 L578.1,167.3 L579.3,166.0 L579.7,167.3 L581.0,168.5 L582.3,168.0 L583.6,168.2 L584.8,167.2 L585.7,167.0 L587.6,167.6 L589.2,167.1 L590.3,164.4 L591.0,163.7 L591.7,161.4 L594.0,161.4 L595.8,161.7 L594.6,163.5 L596.1,165.4 L595.8,166.3ZM571.6,181.7 L569.4,181.7 L567.7,180.1 L565.2,178.4 L564.3,177.2 L562.8,175.6 L561.8,174.1 L560.3,171.3 L558.5,169.6 L557.9,167.9 L557.2,166.4 L555.4,165.1 L554.4,163.4 L552.8,162.3 L550.8,160.1 L550.6,159.0 L551.9,159.1 L555.0,159.5 L556.7,161.5 L558.3,162.8 L559.4,163.7 L561.3,165.8 L563.3,165.8 L565.0,167.2 L566.2,168.9 L567.7,169.8 L566.9,171.4 L568.0,172.1 L568.7,172.2 L569.1,173.6 L569.8,174.7 L571.2,174.9 L572.2,176.1 L571.7,178.6 L571.6,181.7Z\"},{\"name\":\"India\",\"path\":\"M515.7,99.0 L517.8,101.4 L517.6,103.0 L518.4,104.0 L518.4,105.0 L516.9,104.8 L517.5,107.0 L519.4,108.2 L522.2,109.6 L521.0,110.5 L520.2,112.4 L522.1,113.2 L524.0,114.1 L526.6,115.3 L529.4,115.5 L530.5,116.5 L532.0,116.7 L534.5,117.2 L536.1,117.2 L536.3,116.4 L536.1,115.1 L536.2,114.2 L537.5,113.8 L537.6,115.4 L537.7,115.8 L539.5,116.6 L540.7,116.2 L542.4,116.4 L544.1,116.3 L544.2,115.1 L543.4,114.5 L545.0,114.2 L546.8,112.7 L549.1,111.4 L550.8,111.9 L552.2,111.1 L553.2,112.3 L552.5,113.2 L554.7,113.5 L554.8,114.2 L554.1,114.6 L554.3,115.8 L552.8,115.5 L550.2,116.9 L550.3,118.0 L549.2,119.7 L549.1,120.6 L548.2,122.3 L546.7,121.8 L546.6,123.9 L546.1,124.6 L546.3,125.4 L545.3,125.9 L544.3,122.7 L543.7,122.8 L543.4,124.0 L542.3,123.0 L542.9,121.9 L543.8,121.7 L544.8,120.0 L543.6,119.7 L541.7,119.7 L539.8,119.5 L539.7,118.1 L538.7,118.0 L537.1,117.1 L536.4,118.5 L537.9,119.5 L536.6,120.3 L536.2,121.0 L537.4,121.5 L537.1,122.7 L537.8,124.2 L538.1,125.9 L537.8,126.6 L536.4,126.6 L534.0,127.0 L534.1,128.5 L533.0,129.7 L530.1,131.0 L527.9,133.4 L526.4,134.7 L524.4,136.0 L524.4,136.9 L523.4,137.4 L521.6,138.1 L520.6,138.2 L520.1,139.7 L520.5,142.3 L520.6,144.0 L519.7,145.9 L519.7,149.3 L518.7,149.4 L517.8,150.9 L518.4,151.6 L516.6,152.1 L515.9,153.5 L515.1,154.1 L513.2,152.2 L512.3,149.4 L511.5,147.4 L510.8,146.4 L509.7,144.5 L509.2,142.0 L508.9,140.8 L507.1,138.0 L506.2,134.1 L505.6,131.6 L505.6,129.2 L505.3,127.3 L502.4,128.5 L500.9,128.2 L498.3,125.8 L499.3,125.1 L498.7,124.3 L496.4,122.6 L497.7,121.3 L502.1,121.3 L501.7,119.6 L500.6,118.6 L500.3,117.0 L499.0,116.1 L501.2,114.0 L503.6,114.2 L505.6,112.1 L506.9,110.0 L508.8,108.0 L508.8,106.6 L510.5,105.5 L508.9,104.5 L508.2,103.1 L507.5,101.4 L508.5,100.5 L511.5,101.0 L513.7,100.7 L515.7,99.0Z\"},{\"name\":\"Ireland\",\"path\":\"M347.6,62.3 L347.9,63.7 L346.4,65.5 L342.9,66.7 L340.0,66.4 L341.7,64.3 L340.6,62.2 L343.3,60.7 L344.9,59.7 L345.3,60.8 L344.9,61.9 L346.1,61.9 L347.6,62.3Z\"},{\"name\":\"Iran\",\"path\":\"M467.8,95.6 L469.6,95.2 L471.0,94.1 L472.4,94.1 L473.2,93.8 L474.7,93.9 L476.9,95.0 L478.5,95.2 L480.8,96.9 L482.2,97.0 L482.4,98.7 L481.6,101.2 L481.1,102.6 L481.9,102.9 L481.1,104.0 L481.7,105.6 L481.9,106.9 L483.4,107.2 L483.6,108.5 L481.7,110.3 L482.7,111.4 L483.5,112.6 L485.5,113.5 L485.5,115.2 L486.5,115.6 L486.6,116.5 L483.7,117.5 L483.0,119.8 L479.2,119.2 L477.1,118.8 L474.8,118.5 L473.9,116.1 L473.0,115.7 L471.4,116.1 L469.4,117.0 L467.0,116.4 L465.0,114.8 L463.0,114.3 L461.7,112.4 L460.2,109.7 L459.2,110.0 L457.9,109.4 L457.1,110.1 L456.0,109.1 L456.0,108.0 L455.4,108.0 L455.7,106.6 L454.7,105.1 L452.2,104.0 L450.8,102.1 L451.3,100.5 L452.3,99.8 L452.2,98.6 L450.8,98.0 L449.5,95.7 L448.5,94.1 L448.8,93.4 L448.2,91.1 L449.6,90.6 L449.9,91.3 L450.9,92.3 L452.3,92.5 L453.0,92.5 L455.4,91.0 L456.1,90.8 L456.7,91.4 L456.0,92.4 L457.3,93.5 L457.8,93.4 L458.4,94.8 L460.3,95.3 L461.7,96.3 L464.5,96.6 L467.7,96.1 L467.8,95.6Z\"},{\"name\":\"Iraq\",\"path\":\"M450.8,98.0 L452.2,98.6 L452.3,99.8 L451.3,100.5 L450.8,102.1 L452.2,104.0 L454.7,105.1 L455.7,106.6 L455.4,108.0 L456.0,108.0 L456.0,109.1 L457.1,110.1 L455.9,110.0 L454.6,109.9 L453.1,111.8 L449.4,111.6 L443.8,107.6 L440.8,106.2 L438.4,105.7 L437.6,103.2 L442.0,101.2 L442.8,98.7 L442.6,97.3 L443.7,96.8 L444.7,95.5 L445.6,95.2 L447.9,95.5 L448.6,96.0 L449.5,95.7 L450.8,98.0Z\"},{\"name\":\"Iceland\",\"path\":\"M331.0,37.1 L330.5,38.4 L332.8,39.7 L330.2,41.3 L324.4,42.6 L322.7,43.0 L320.1,42.7 L314.5,42.1 L316.4,41.2 L312.1,40.2 L315.6,39.8 L315.5,39.2 L311.3,38.8 L312.7,37.5 L315.7,37.2 L318.8,38.5 L321.9,37.4 L324.4,38.0 L327.7,36.9 L331.0,37.1Z\"},{\"name\":\"Israel\",\"path\":\"M431.4,104.6 L431.1,105.2 L430.4,104.9 L429.9,106.3 L430.5,106.5 L429.9,106.8 L429.9,107.3 L430.8,107.0 L430.8,107.8 L429.8,111.0 L428.5,107.6 L429.1,106.9 L429.0,106.8 L429.5,105.9 L429.9,104.3 L430.2,103.8 L430.3,103.8 L430.9,103.8 L431.1,103.5 L431.6,103.4 L431.7,104.3 L431.4,104.6 L431.4,104.6Z\"},{\"name\":\"Italy\",\"path\":\"M391.0,93.5 L390.3,95.1 L390.6,95.7 L390.2,96.8 L388.7,96.0 L387.7,95.8 L384.9,94.8 L385.1,93.7 L387.5,93.9 L389.5,93.7 L391.0,93.5ZM378.4,87.6 L379.6,89.0 L379.3,91.6 L378.4,91.5 L377.6,92.2 L376.9,91.7 L376.8,89.2 L376.3,88.1 L377.4,88.2 L378.4,87.6ZM384.8,76.5 L387.6,77.0 L387.4,78.0 L387.9,78.8 L386.3,78.5 L384.7,79.2 L384.8,80.2 L384.5,80.8 L385.2,81.8 L387.1,82.8 L388.1,84.5 L390.3,86.1 L391.9,86.1 L392.3,86.5 L391.8,86.9 L393.6,87.6 L395.0,88.2 L396.8,89.3 L397.0,89.7 L396.6,90.4 L395.5,89.4 L393.7,89.1 L392.9,90.4 L394.3,91.2 L394.1,92.2 L393.3,92.3 L392.2,94.0 L391.4,94.2 L391.4,93.6 L391.8,92.5 L392.2,92.1 L391.4,90.9 L390.8,89.9 L390.0,89.7 L389.4,88.8 L388.1,88.4 L387.3,87.6 L385.8,87.5 L384.2,86.6 L382.4,85.3 L381.0,84.1 L380.4,82.2 L379.4,81.9 L377.8,81.3 L376.9,81.5 L375.7,82.5 L374.9,82.6 L375.1,81.7 L374.0,81.5 L373.5,79.9 L374.2,79.3 L373.6,78.6 L373.7,78.0 L374.5,78.4 L375.5,78.4 L376.6,77.7 L377.0,78.0 L377.9,77.9 L378.4,77.1 L379.8,77.4 L380.7,77.0 L380.9,76.2 L382.1,76.5 L382.3,76.1 L384.3,75.8 L384.8,76.5Z\"},{\"name\":\"Jamaica\",\"path\":\"M204.9,133.0 L206.2,133.2 L207.3,133.7 L207.6,134.2 L206.2,134.3 L205.6,134.6 L204.5,134.3 L203.3,133.5 L203.6,133.1 L204.4,133.0 L204.9,133.0Z\"},{\"name\":\"Jordan\",\"path\":\"M431.1,105.2 L431.4,104.6 L433.7,105.4 L437.6,103.2 L438.4,105.7 L438.0,106.0 L434.0,107.0 L436.0,109.0 L435.3,109.3 L435.0,110.0 L433.5,110.3 L433.0,111.0 L432.1,111.6 L429.9,111.3 L429.8,111.0 L430.8,107.8 L430.8,107.0 L431.1,106.4 L431.1,105.2Z\"},{\"name\":\"Japan\",\"path\":\"M629.3,101.7 L629.5,102.4 L628.4,103.6 L627.6,103.0 L626.6,103.4 L626.0,104.6 L624.7,104.0 L624.7,103.1 L625.8,101.9 L627.0,102.1 L627.8,101.3 L629.3,101.7ZM642.0,95.7 L641.2,97.3 L641.5,98.3 L640.5,99.7 L638.0,100.7 L634.4,100.8 L631.6,103.1 L630.2,102.3 L630.2,100.8 L626.7,101.2 L624.3,102.2 L622.0,102.2 L624.0,103.7 L622.7,107.1 L621.4,107.9 L620.4,107.2 L620.9,105.4 L619.6,104.8 L618.8,103.4 L620.7,102.8 L621.8,101.5 L623.8,100.5 L625.2,99.1 L629.2,98.5 L631.4,98.9 L633.4,95.4 L634.8,96.3 L637.7,94.3 L638.9,93.6 L640.1,91.1 L639.8,88.9 L640.6,87.6 L642.7,87.2 L643.8,90.0 L643.8,91.6 L641.9,93.7 L642.0,95.7ZM647.8,81.7 L649.2,82.1 L650.6,81.2 L651.1,83.5 L648.1,84.0 L646.4,86.0 L643.2,84.6 L642.1,86.8 L639.9,86.9 L639.6,84.9 L640.6,83.3 L642.8,83.2 L643.3,80.5 L643.9,78.9 L646.3,81.0 L647.8,81.7Z\"},{\"name\":\"Kazakhstan\",\"path\":\"M501.9,85.5 L500.8,85.8 L498.1,87.2 L497.3,88.7 L496.5,88.7 L496.0,87.7 L493.4,87.7 L493.0,86.0 L492.0,86.0 L492.2,84.0 L489.8,82.5 L486.4,82.7 L484.0,83.0 L482.1,81.2 L480.5,80.4 L477.4,79.0 L477.0,78.8 L471.9,80.0 L471.9,87.4 L470.9,87.5 L469.5,85.9 L468.2,85.4 L465.9,85.8 L465.0,86.4 L464.9,85.9 L465.4,85.1 L465.0,84.4 L462.7,83.7 L461.8,81.9 L460.7,81.4 L460.6,80.8 L462.6,81.0 L462.6,79.5 L464.3,79.2 L466.1,79.5 L466.4,77.5 L466.1,76.3 L464.1,76.4 L462.4,75.9 L460.1,76.8 L458.2,77.2 L457.2,76.9 L457.4,75.8 L456.1,74.5 L454.6,74.6 L452.9,73.2 L454.1,71.7 L453.5,71.3 L455.1,69.1 L457.2,70.3 L457.4,68.8 L461.5,66.6 L464.7,66.6 L469.1,67.9 L471.4,68.8 L473.6,67.9 L476.7,67.9 L479.3,68.9 L479.9,68.3 L482.7,68.4 L483.2,67.5 L479.9,66.1 L481.9,65.1 L481.5,64.6 L483.4,64.0 L482.0,62.7 L482.9,62.0 L490.4,61.3 L491.3,60.8 L496.3,60.1 L498.1,59.2 L501.7,59.7 L502.4,61.7 L504.4,61.2 L507.0,61.9 L506.9,63.0 L508.8,62.9 L513.8,61.0 L513.1,61.6 L515.6,63.2 L520.1,68.3 L521.1,67.2 L523.9,68.4 L526.8,67.9 L527.9,68.2 L528.8,69.4 L530.2,69.8 L531.1,70.6 L533.7,70.3 L534.7,71.6 L533.2,72.9 L531.5,73.1 L531.4,75.1 L530.3,76.0 L526.4,75.3 L524.9,78.9 L523.9,79.4 L519.9,80.2 L521.7,83.6 L520.4,84.2 L520.5,85.3 L519.3,85.0 L518.3,84.3 L515.3,84.1 L512.0,84.0 L511.3,84.2 L508.4,83.4 L507.3,83.8 L507.0,85.0 L503.7,84.3 L502.4,84.6 L501.9,85.5Z\"},{\"name\":\"Kenya\",\"path\":\"M442.0,171.7 L443.2,173.4 L441.8,174.2 L441.3,175.0 L440.5,175.1 L440.2,176.6 L439.6,177.4 L439.2,178.7 L438.4,179.4 L435.5,177.4 L435.4,176.2 L428.1,172.1 L427.8,171.9 L427.8,169.8 L428.4,169.0 L429.3,167.6 L430.1,166.2 L429.2,163.9 L429.0,162.9 L428.0,161.5 L429.2,160.3 L430.6,159.0 L431.6,159.3 L431.6,160.4 L432.3,161.1 L433.7,161.1 L436.2,162.8 L436.9,162.8 L437.3,162.8 L437.8,163.0 L439.1,163.2 L439.7,162.3 L441.5,161.5 L442.3,162.2 L443.7,162.2 L442.0,164.4 L442.0,171.7Z\"},{\"name\":\"Kyrgyzstan\",\"path\":\"M501.9,85.5 L502.4,84.6 L503.7,84.3 L507.0,85.0 L507.3,83.8 L508.4,83.4 L511.3,84.2 L512.0,84.0 L515.3,84.1 L518.3,84.3 L519.3,85.0 L520.5,85.3 L520.2,85.8 L517.1,86.8 L516.4,87.6 L513.8,87.9 L513.1,89.1 L510.9,88.9 L509.6,89.3 L507.6,90.2 L507.9,90.7 L507.4,91.1 L503.6,91.4 L501.1,90.8 L498.9,90.9 L499.1,89.8 L501.3,90.1 L502.0,89.5 L503.5,89.7 L506.1,88.3 L503.7,87.2 L502.3,87.7 L500.8,87.0 L502.5,85.7 L501.9,85.5Z\"},{\"name\":\"Cambodia\",\"path\":\"M567.0,148.7 L566.2,147.7 L565.2,145.6 L564.7,143.2 L566.0,141.5 L568.6,141.2 L570.4,141.5 L572.1,142.2 L573.0,140.9 L574.8,141.6 L575.2,142.9 L575.0,145.3 L571.6,146.9 L572.5,148.1 L570.4,148.2 L568.7,149.0 L567.0,148.7Z\"},{\"name\":\"Korea\",\"path\":\"M616.7,92.8 L618.4,95.1 L618.9,96.4 L618.9,98.7 L618.2,99.8 L616.4,100.2 L614.8,101.0 L613.0,101.2 L612.7,100.1 L613.1,98.6 L612.2,96.5 L613.7,96.2 L612.3,94.5 L612.5,94.3 L613.4,94.4 L614.1,93.5 L615.6,93.4 L616.4,93.3 L616.7,92.8Z\"},{\"name\":\"Kosovo\",\"path\":\"M401.5,85.9 L401.4,86.3 L401.2,86.3 L401.0,85.6 L400.6,85.4 L400.1,84.8 L400.5,84.4 L401.0,84.2 L401.3,83.6 L401.6,83.5 L401.9,83.7 L402.3,83.9 L402.5,84.2 L402.9,84.3 L403.3,84.6 L403.6,84.6 L403.3,85.1 L403.1,85.4 L403.2,85.5 L402.7,85.6 L401.5,85.9Z\"},{\"name\":\"Kuwait\",\"path\":\"M455.9,110.0 L456.4,110.9 L456.2,111.4 L456.8,112.9 L455.4,112.9 L454.9,112.0 L453.1,111.8 L454.6,109.9 L455.9,110.0Z\"},{\"name\":\"Lao PDR\",\"path\":\"M570.4,141.5 L571.1,140.6 L571.2,138.9 L569.6,137.1 L569.4,135.1 L567.9,133.5 L566.4,133.4 L566.0,134.1 L564.8,134.1 L564.2,133.8 L562.1,135.0 L562.1,133.2 L562.6,131.1 L561.2,131.0 L561.1,129.8 L560.2,129.2 L560.7,128.4 L562.4,127.1 L562.5,127.6 L563.6,127.7 L563.3,125.4 L564.3,125.1 L565.5,126.6 L566.4,128.5 L568.9,128.5 L569.6,130.2 L568.4,130.8 L567.8,131.5 L570.2,132.7 L571.9,135.0 L573.1,136.8 L574.6,138.2 L575.1,139.6 L574.8,141.6 L573.0,140.9 L572.1,142.2 L570.4,141.5Z\"},{\"name\":\"Lebanon\",\"path\":\"M431.6,103.4 L431.1,103.5 L430.9,103.8 L430.3,103.8 L431.0,102.2 L432.0,100.8 L432.0,100.7 L432.9,100.8 L433.2,101.6 L432.1,102.4 L431.6,103.4Z\"},{\"name\":\"Liberia\",\"path\":\"M344.6,161.3 L344.1,161.3 L342.0,160.3 L340.2,158.8 L338.5,157.7 L337.1,156.4 L337.6,155.8 L337.7,155.2 L338.6,154.1 L339.5,153.2 L340.0,153.1 L340.5,152.9 L341.3,154.1 L341.2,154.9 L341.6,155.4 L342.1,155.4 L342.6,154.6 L343.1,154.6 L343.0,155.2 L343.2,156.2 L342.8,157.1 L343.4,157.6 L344.0,157.7 L344.9,158.6 L344.9,159.4 L344.7,159.6 L344.6,161.3Z\"},{\"name\":\"Libya\",\"path\":\"M389.7,124.3 L388.3,125.0 L387.2,123.9 L384.0,123.1 L383.1,121.8 L381.5,120.9 L380.6,121.2 L379.9,120.1 L379.8,119.3 L378.6,117.8 L379.4,117.0 L379.3,115.7 L379.5,114.6 L379.4,113.7 L379.7,112.1 L379.6,111.2 L379.0,109.4 L379.9,108.9 L380.1,108.1 L379.9,107.2 L381.3,106.5 L381.9,105.8 L382.9,105.3 L383.0,103.7 L385.3,104.4 L386.2,104.2 L387.8,104.6 L390.5,105.5 L391.4,107.2 L393.2,107.6 L396.0,108.5 L398.2,109.5 L399.1,108.9 L400.1,108.0 L399.6,106.5 L400.3,105.5 L401.7,104.6 L403.1,104.3 L405.8,104.7 L406.5,105.6 L407.2,105.6 L407.9,106.0 L409.8,106.2 L410.3,106.9 L409.6,107.8 L409.9,108.7 L409.4,109.9 L410.0,111.5 L410.0,118.6 L410.0,126.0 L410.0,130.0 L407.7,130.0 L407.7,130.8 L399.7,127.0 L391.7,123.2 L389.7,124.3Z\"},{\"name\":\"Sri Lanka\",\"path\":\"M523.6,155.0 L523.3,157.0 L522.4,157.6 L520.7,158.1 L519.7,156.5 L519.4,153.6 L520.3,150.4 L521.7,151.5 L522.6,152.9 L523.6,155.0Z\"},{\"name\":\"Lesotho\",\"path\":\"M418.0,227.9 L418.7,228.5 L418.0,229.5 L417.7,230.1 L416.6,230.5 L416.2,231.1 L415.5,231.3 L414.0,229.8 L415.1,228.5 L416.1,227.7 L417.1,227.3 L418.0,227.9Z\"},{\"name\":\"Lithuania\",\"path\":\"M405.5,61.3 L405.3,60.8 L405.5,60.3 L404.6,60.0 L402.5,59.6 L402.1,57.9 L404.4,57.3 L407.8,57.5 L409.7,57.3 L410.0,57.7 L411.1,57.8 L413.0,58.8 L413.2,59.7 L411.5,60.3 L411.1,61.4 L408.9,62.2 L407.0,62.2 L406.5,61.6 L405.5,61.3Z\"},{\"name\":\"Luxembourg\",\"path\":\"M372.1,69.7 L372.5,70.2 L372.4,71.1 L371.8,71.1 L371.3,70.9 L371.6,69.8 L372.1,69.7Z\"},{\"name\":\"Latvia\",\"path\":\"M402.1,57.9 L402.2,56.4 L403.2,55.2 L405.0,54.5 L406.6,56.0 L408.2,55.9 L408.6,54.4 L410.3,54.1 L411.2,54.3 L412.9,55.0 L414.6,55.1 L415.5,55.5 L415.7,56.5 L416.4,57.7 L414.2,58.4 L413.0,58.8 L411.1,57.8 L410.0,57.7 L409.7,57.3 L407.8,57.5 L404.4,57.3 L402.1,57.9Z\"},{\"name\":\"Morocco\",\"path\":\"M349.6,98.5 L350.8,99.3 L352.7,99.2 L354.8,99.6 L355.7,99.7 L356.4,100.9 L356.5,102.2 L357.2,104.3 L357.8,104.7 L357.4,105.5 L354.8,105.8 L353.9,106.6 L352.7,106.7 L352.6,108.2 L350.3,109.0 L349.5,110.0 L347.9,110.5 L345.9,110.8 L342.7,112.3 L342.7,114.7 L342.4,114.7 L342.4,114.7 L342.4,115.8 L341.2,115.8 L340.5,116.3 L339.6,116.3 L338.9,116.0 L337.2,116.2 L336.6,117.8 L335.9,117.9 L335.0,120.5 L332.2,122.6 L331.6,125.4 L330.7,126.3 L330.5,127.0 L326.0,127.2 L326.0,127.2 L326.1,126.2 L326.8,125.7 L327.5,124.6 L327.3,124.0 L328.0,122.6 L329.1,121.3 L329.8,121.0 L330.4,119.8 L330.4,118.7 L331.1,117.5 L332.5,116.8 L333.7,114.7 L333.8,114.7 L334.8,113.9 L336.6,113.7 L338.2,112.3 L339.2,111.8 L340.9,110.1 L340.4,107.6 L341.1,105.9 L341.4,104.9 L342.7,103.5 L344.7,102.6 L346.2,101.8 L347.5,99.7 L348.1,98.5 L349.6,98.5Z\"},{\"name\":\"Moldova\",\"path\":\"M413.2,73.6 L413.7,73.3 L415.0,73.1 L416.5,73.7 L417.3,73.8 L418.2,74.3 L418.1,75.0 L418.8,75.3 L419.1,76.1 L419.8,76.7 L419.7,76.9 L420.0,77.2 L419.5,77.3 L418.3,77.2 L418.1,77.0 L417.7,77.1 L417.9,77.5 L417.3,78.1 L417.0,78.8 L416.5,79.0 L416.1,78.1 L416.3,77.3 L416.3,76.4 L415.1,75.2 L414.5,74.3 L413.8,73.8 L413.2,73.6Z\"},{\"name\":\"Madagascar\",\"path\":\"M459.1,194.9 L459.6,195.8 L460.1,197.1 L460.4,199.5 L461.0,200.5 L460.8,201.4 L460.4,202.0 L459.7,200.8 L459.3,201.4 L459.7,202.9 L459.5,203.8 L459.0,204.2 L458.9,205.9 L458.1,208.2 L457.1,211.0 L455.9,214.8 L455.1,217.6 L454.2,219.9 L452.6,220.4 L450.8,221.2 L449.7,220.7 L448.1,220.0 L447.5,218.9 L447.4,217.1 L446.7,215.6 L446.5,214.1 L446.9,212.7 L447.8,212.3 L447.8,211.7 L448.7,210.1 L448.9,208.9 L448.5,207.9 L448.1,206.7 L447.9,204.8 L448.6,203.7 L448.9,202.4 L449.9,202.4 L451.0,201.9 L451.7,201.6 L452.6,201.6 L453.8,200.4 L455.4,199.2 L456.0,198.2 L455.7,197.3 L456.6,197.6 L457.7,196.2 L457.7,195.0 L458.4,194.1 L459.1,194.9Z\"},{\"name\":\"Mexico\",\"path\":\"M165.7,118.3 L164.9,120.0 L164.6,121.5 L164.4,124.1 L164.3,125.1 L164.6,126.2 L165.2,127.2 L165.6,128.7 L166.9,130.2 L167.4,131.4 L168.2,132.3 L170.3,132.9 L171.1,133.7 L172.9,133.2 L174.4,133.0 L175.9,132.6 L177.2,132.2 L178.5,131.4 L178.9,130.3 L179.1,128.6 L179.4,128.0 L180.8,127.5 L182.9,127.0 L184.7,127.1 L185.9,126.9 L186.4,127.3 L186.3,128.3 L185.2,129.5 L184.8,130.7 L185.1,131.1 L184.8,131.9 L184.3,133.5 L183.8,133.0 L183.4,133.0 L183.0,133.0 L182.3,134.2 L181.9,134.0 L181.7,134.1 L181.7,134.4 L179.9,134.4 L178.0,134.4 L178.0,135.5 L177.1,135.5 L177.8,136.2 L178.6,136.6 L178.8,137.1 L179.1,137.2 L179.1,137.9 L176.5,137.9 L175.5,139.5 L175.8,139.9 L175.6,140.3 L175.5,140.9 L173.3,138.8 L172.2,138.1 L170.6,137.6 L169.5,137.7 L167.9,138.5 L166.9,138.7 L165.5,138.2 L164.0,137.8 L162.1,136.9 L160.6,136.6 L158.3,135.7 L156.7,134.7 L156.2,134.2 L155.0,134.0 L153.0,133.4 L152.2,132.5 L150.0,131.4 L149.0,130.1 L148.5,129.1 L149.2,128.9 L149.0,128.4 L149.5,127.8 L149.5,127.2 L148.8,126.3 L148.6,125.5 L147.9,124.5 L146.2,122.5 L144.2,120.9 L143.2,119.7 L141.5,118.8 L141.1,118.4 L141.4,117.1 L140.4,116.6 L139.2,115.7 L138.7,114.3 L137.6,114.1 L136.5,113.1 L135.5,112.1 L135.5,111.5 L134.4,110.0 L133.7,108.4 L133.7,107.7 L132.3,106.9 L131.6,107.0 L130.4,106.4 L130.1,107.2 L130.5,108.2 L130.7,109.7 L131.3,110.5 L132.8,111.9 L133.2,112.3 L133.5,112.5 L133.7,113.2 L134.1,113.1 L134.5,114.4 L135.1,114.9 L135.5,115.7 L136.8,116.7 L137.4,118.5 L138.0,119.4 L138.6,120.3 L138.7,121.4 L139.7,121.5 L140.5,122.4 L141.2,123.3 L141.1,123.6 L140.3,124.4 L139.9,124.4 L139.4,123.1 L138.1,122.0 L136.7,121.0 L135.6,120.5 L135.7,119.1 L135.4,118.0 L134.4,117.4 L133.1,116.5 L132.8,116.7 L132.3,116.2 L131.1,115.7 L129.9,114.6 L130.0,114.4 L130.9,114.5 L131.6,113.8 L131.7,112.9 L130.1,111.4 L129.0,110.9 L128.2,109.6 L127.5,108.3 L126.6,106.7 L125.7,104.9 L128.0,104.8 L130.6,104.6 L130.4,104.9 L133.4,105.9 L138.0,107.3 L141.9,107.3 L143.5,107.3 L143.5,106.5 L147.0,106.5 L147.7,107.2 L148.7,107.8 L149.9,108.7 L150.6,109.8 L151.1,110.9 L152.1,111.5 L153.8,112.1 L155.0,110.5 L156.7,110.4 L158.1,111.2 L159.1,112.6 L159.8,113.8 L161.0,114.9 L161.4,116.3 L162.0,117.3 L163.5,117.9 L164.9,118.3 L165.7,118.3Z\"},{\"name\":\"Macedonia\",\"path\":\"M401.2,86.3 L401.4,86.3 L401.5,85.9 L402.7,85.6 L403.2,85.5 L403.8,85.4 L404.8,85.4 L405.8,86.0 L405.9,87.3 L405.5,87.4 L405.2,87.7 L404.1,87.7 L403.3,88.1 L402.0,88.3 L401.2,87.8 L400.9,87.0 L401.2,86.3Z\"},{\"name\":\"Mali\",\"path\":\"M335.7,140.8 L336.3,140.4 L336.7,139.2 L337.3,139.2 L338.7,139.7 L339.8,139.3 L340.6,139.5 L340.9,139.0 L348.9,139.0 L349.4,137.6 L349.0,137.3 L348.1,128.7 L347.1,120.1 L350.2,120.1 L356.9,124.4 L363.6,128.8 L364.1,129.7 L365.4,130.3 L366.3,130.6 L366.3,131.9 L368.5,131.7 L368.5,136.3 L367.4,137.6 L367.3,138.9 L365.5,139.2 L362.8,139.4 L362.0,140.1 L360.7,140.1 L359.5,140.2 L359.0,139.8 L357.9,140.1 L356.0,140.9 L355.6,141.5 L354.1,142.4 L353.8,142.9 L353.0,143.3 L352.0,143.1 L351.4,143.5 L351.1,144.9 L349.6,146.6 L349.6,147.2 L349.1,148.1 L349.2,149.3 L348.4,149.6 L347.9,149.8 L347.6,149.0 L347.0,149.2 L346.7,149.1 L346.3,149.7 L344.8,149.7 L344.2,149.4 L343.9,149.6 L343.3,149.0 L343.4,148.4 L343.2,148.2 L342.8,148.4 L342.8,147.7 L343.2,147.2 L342.4,146.4 L342.2,145.8 L341.7,145.4 L341.3,145.3 L340.9,145.6 L340.2,145.9 L339.7,146.3 L338.8,146.2 L338.3,145.6 L337.9,145.6 L337.4,145.8 L337.1,145.8 L337.0,145.1 L337.1,144.5 L336.9,143.7 L336.1,143.2 L335.8,142.0 L335.7,140.8Z\"},{\"name\":\"Myanmar\",\"path\":\"M559.1,129.6 L557.9,130.5 L556.5,130.6 L555.6,132.7 L554.8,133.1 L555.7,134.9 L557.0,136.3 L557.8,137.6 L557.1,139.4 L556.4,139.8 L556.9,140.8 L558.2,142.3 L558.4,143.5 L558.4,144.4 L559.2,146.2 L558.1,148.1 L557.1,150.1 L556.9,148.6 L557.5,147.1 L556.9,145.9 L557.0,143.8 L556.2,142.7 L555.6,140.3 L555.2,137.8 L554.3,136.1 L553.0,137.1 L550.7,138.6 L549.6,138.4 L548.4,137.9 L549.1,135.4 L548.6,133.6 L547.1,131.3 L547.3,130.5 L546.2,130.3 L544.7,128.7 L544.6,127.0 L545.3,127.4 L545.3,125.9 L546.3,125.4 L546.1,124.6 L546.6,123.9 L546.7,121.8 L548.2,122.3 L549.1,120.6 L549.2,119.7 L550.3,118.0 L550.2,116.9 L552.8,115.5 L554.3,115.8 L554.1,114.6 L554.8,114.2 L554.7,113.5 L555.8,113.3 L556.5,114.5 L557.4,115.0 L557.4,116.5 L557.3,118.2 L555.4,119.8 L555.2,122.2 L557.3,121.9 L557.8,123.7 L559.1,124.1 L558.5,125.8 L560.0,126.5 L560.8,126.9 L562.3,126.3 L562.4,127.1 L560.7,128.4 L560.2,129.2 L559.1,129.6Z\"},{\"name\":\"Montenegro\",\"path\":\"M399.6,85.0 L399.5,84.6 L398.6,85.6 L398.7,86.2 L398.3,86.1 L397.8,85.4 L396.9,85.0 L397.1,84.7 L397.4,83.6 L398.1,83.1 L398.4,83.0 L399.0,83.3 L399.3,83.6 L399.9,83.8 L400.7,84.2 L400.5,84.4 L400.1,84.8 L399.6,85.0Z\"},{\"name\":\"Mongolia\",\"path\":\"M535.5,71.4 L537.6,71.1 L541.4,69.3 L544.5,68.4 L546.2,69.0 L548.3,69.0 L549.6,70.0 L551.6,70.0 L554.5,70.5 L556.5,69.2 L555.7,68.0 L557.7,65.9 L560.0,66.7 L561.8,67.0 L564.1,67.5 L564.5,69.0 L567.4,69.8 L569.2,69.4 L571.8,69.2 L573.8,69.5 L575.7,70.4 L577.0,71.4 L578.8,71.4 L581.3,71.7 L583.2,71.2 L585.8,70.9 L588.7,69.5 L589.9,69.7 L591.0,70.4 L593.4,70.2 L592.4,71.7 L591.0,73.7 L591.5,74.5 L592.6,74.3 L594.6,74.6 L596.1,73.9 L597.7,74.5 L599.5,75.9 L599.3,76.6 L597.7,76.4 L594.8,76.7 L593.4,77.2 L592.0,78.5 L588.9,79.3 L586.9,80.4 L584.9,80.0 L583.7,79.8 L582.7,81.1 L583.3,81.9 L583.7,82.5 L582.3,83.2 L580.8,84.3 L578.5,85.0 L575.5,85.0 L572.3,85.7 L569.9,86.8 L569.0,86.2 L566.6,86.2 L563.7,85.0 L561.7,84.7 L559.0,85.0 L554.9,84.5 L552.7,84.5 L551.5,83.4 L550.6,81.5 L549.4,81.3 L547.0,80.0 L544.3,79.8 L541.9,79.4 L541.2,78.6 L541.9,76.2 L540.6,74.6 L537.7,73.9 L536.0,72.8 L535.5,71.4Z\"},{\"name\":\"Mozambique\",\"path\":\"M429.1,193.0 L430.6,192.9 L433.0,193.4 L433.6,193.2 L434.9,193.1 L435.7,192.5 L436.9,192.6 L439.0,191.8 L440.6,190.6 L441.0,191.5 L440.9,193.5 L441.1,195.3 L441.2,198.4 L441.6,199.4 L441.0,200.8 L440.2,202.2 L438.9,203.4 L437.1,204.2 L434.8,205.2 L432.6,207.3 L431.8,207.7 L430.4,209.1 L429.6,209.6 L429.4,211.0 L430.4,212.5 L430.7,213.7 L430.8,214.3 L431.1,214.2 L431.1,216.1 L430.7,217.1 L431.2,217.4 L430.9,218.2 L430.1,219.0 L428.4,219.6 L426.0,220.7 L425.1,221.5 L425.3,222.3 L425.8,222.4 L425.7,223.5 L424.1,223.5 L424.0,222.6 L423.7,221.7 L423.5,221.0 L423.9,218.7 L423.3,217.3 L422.4,214.5 L424.5,212.2 L425.0,210.8 L425.3,210.6 L425.5,209.4 L425.2,208.8 L425.3,207.3 L425.7,206.0 L425.7,203.4 L424.7,202.8 L423.7,202.6 L423.3,202.1 L422.3,201.7 L420.7,201.8 L420.5,201.0 L420.4,199.6 L426.4,197.9 L427.6,198.9 L428.1,198.7 L428.9,199.2 L429.0,200.0 L428.6,201.0 L428.8,202.4 L430.1,203.6 L430.7,202.2 L431.5,201.8 L431.4,199.2 L430.5,197.8 L429.8,197.1 L429.1,197.2 L428.6,194.6 L429.1,193.0Z\"},{\"name\":\"Mauritania\",\"path\":\"M335.7,140.8 L334.3,139.4 L333.1,137.9 L331.8,137.4 L330.8,136.8 L329.7,136.8 L328.8,137.3 L327.8,137.1 L327.1,137.7 L326.9,136.7 L327.5,135.7 L327.7,133.8 L327.5,131.8 L327.2,130.8 L327.4,129.8 L326.9,128.9 L325.9,128.0 L326.3,127.3 L334.1,127.3 L333.8,124.5 L334.3,123.4 L336.1,123.3 L336.1,118.1 L342.6,118.2 L342.6,115.2 L350.2,120.1 L347.1,120.1 L348.1,128.7 L349.0,137.3 L349.4,137.6 L348.9,139.0 L340.9,139.0 L340.6,139.5 L339.8,139.3 L338.7,139.7 L337.3,139.2 L336.7,139.2 L336.3,140.4 L335.7,140.8Z\"},{\"name\":\"Malawi\",\"path\":\"M429.1,193.0 L428.6,194.6 L429.1,197.2 L429.8,197.1 L430.5,197.8 L431.4,199.2 L431.5,201.8 L430.7,202.2 L430.1,203.6 L428.8,202.4 L428.6,201.0 L429.0,200.0 L428.9,199.2 L428.1,198.7 L427.6,198.9 L426.4,197.9 L425.4,197.4 L426.0,195.6 L426.6,194.9 L426.2,193.2 L426.6,191.6 L427.0,191.1 L426.5,189.4 L425.5,188.5 L427.5,188.8 L427.9,189.4 L428.6,190.3 L429.1,193.0Z\"},{\"name\":\"Malaysia\",\"path\":\"M562.2,157.6 L562.3,158.6 L563.6,158.4 L564.3,157.6 L564.7,157.7 L565.9,159.0 L566.8,160.3 L566.9,161.6 L566.7,162.5 L566.9,163.2 L567.0,164.4 L567.7,165.0 L568.5,166.7 L568.5,167.4 L567.0,167.5 L565.1,166.1 L562.8,164.5 L562.5,163.5 L561.4,162.1 L561.1,160.5 L560.4,159.4 L560.6,157.9 L560.2,157.1 L560.5,156.7 L562.2,157.6ZM597.2,161.0 L595.8,161.7 L594.0,161.4 L591.7,161.4 L591.0,163.7 L590.3,164.4 L589.2,167.1 L587.6,167.6 L585.7,167.0 L584.8,167.2 L583.6,168.2 L582.3,168.0 L581.0,168.5 L579.7,167.3 L579.3,166.0 L580.8,166.7 L582.3,166.3 L582.7,164.6 L583.6,164.2 L586.0,163.8 L587.4,162.2 L588.4,160.9 L589.3,162.0 L589.7,161.3 L590.7,161.4 L590.8,160.1 L590.9,159.1 L592.4,157.7 L593.5,156.2 L594.3,156.1 L595.3,157.2 L595.4,158.0 L596.7,158.6 L598.4,159.2 L598.2,160.0 L596.9,160.1 L597.2,161.0Z\"},{\"name\":\"Namibia\",\"path\":\"M392.7,227.2 L391.2,225.6 L390.4,224.2 L390.0,222.2 L389.5,220.8 L388.8,217.7 L388.8,215.3 L388.5,214.2 L387.7,213.4 L386.7,211.7 L385.7,209.3 L385.2,208.1 L383.6,206.1 L383.5,204.6 L384.4,204.2 L385.6,203.9 L386.9,203.9 L388.1,204.8 L388.4,204.7 L396.5,204.6 L397.9,205.6 L402.8,205.9 L406.4,205.0 L408.1,204.6 L409.4,204.7 L410.2,205.2 L410.2,205.3 L409.0,205.8 L408.4,205.8 L407.2,206.6 L406.4,205.7 L403.3,206.4 L401.8,206.5 L401.8,213.6 L399.8,213.7 L399.8,219.5 L399.8,226.9 L398.0,227.9 L396.9,228.1 L395.7,227.7 L394.8,227.6 L394.4,226.7 L393.6,226.2 L392.7,227.2Z\"},{\"name\":\"New Caledonia\",\"path\":\"M691.6,212.2 L693.2,213.4 L694.2,214.3 L693.5,214.8 L692.4,214.3 L690.9,213.4 L689.7,212.3 L688.3,210.9 L688.1,210.2 L688.9,210.2 L690.0,210.9 L690.9,211.6 L691.6,212.2Z\"},{\"name\":\"Niger\",\"path\":\"M364.3,146.1 L364.4,144.7 L362.0,144.3 L362.0,143.3 L360.9,142.0 L360.6,141.1 L360.7,140.1 L362.0,140.1 L362.8,139.4 L365.5,139.2 L367.3,138.9 L367.4,137.6 L368.5,136.3 L368.5,131.7 L371.4,130.8 L377.1,126.9 L384.0,123.1 L387.2,123.9 L388.3,125.0 L389.7,124.3 L390.2,127.4 L390.9,127.9 L391.0,128.5 L391.8,129.2 L391.4,130.1 L390.6,134.1 L390.5,136.7 L387.9,138.6 L387.1,141.3 L387.9,142.0 L387.9,143.3 L389.2,143.3 L389.0,144.3 L388.4,144.4 L388.4,145.0 L388.0,145.1 L386.6,142.9 L386.2,142.8 L384.6,143.9 L383.1,143.3 L382.0,143.2 L381.4,143.5 L380.2,143.4 L379.0,144.3 L378.0,144.3 L375.6,143.3 L374.7,143.8 L373.6,143.8 L372.9,143.0 L370.9,142.3 L368.7,142.5 L368.2,142.9 L367.9,144.1 L367.4,144.9 L367.2,146.7 L365.7,145.5 L365.0,145.5 L364.3,146.1Z\"},{\"name\":\"Nigeria\",\"path\":\"M377.0,160.5 L374.9,161.2 L374.2,161.1 L373.4,161.5 L371.8,161.5 L370.7,160.2 L370.1,158.8 L368.7,157.5 L367.1,157.5 L365.4,157.5 L365.5,154.3 L365.4,153.0 L365.8,151.7 L366.4,151.1 L367.4,149.9 L367.2,149.3 L367.6,148.5 L367.1,147.3 L367.2,146.7 L367.4,144.9 L367.9,144.1 L368.2,142.9 L368.7,142.5 L370.9,142.3 L372.9,143.0 L373.6,143.8 L374.7,143.8 L375.6,143.3 L378.0,144.3 L379.0,144.3 L380.2,143.4 L381.4,143.5 L382.0,143.2 L383.1,143.3 L384.6,143.9 L386.2,142.8 L386.6,142.9 L388.0,145.1 L388.4,145.0 L389.2,145.8 L388.9,146.2 L388.8,146.9 L387.1,148.4 L386.6,149.7 L386.3,150.7 L385.9,151.2 L385.5,152.6 L384.4,153.4 L384.1,154.4 L383.7,155.2 L383.5,156.0 L382.1,156.7 L381.0,155.9 L380.2,155.9 L379.0,157.1 L378.5,157.1 L377.5,159.0 L377.0,160.5Z\"},{\"name\":\"Nicaragua\",\"path\":\"M188.6,147.8 L187.9,147.2 L186.9,146.4 L186.5,145.7 L185.7,145.1 L184.7,144.2 L184.9,143.9 L185.2,144.2 L185.4,144.0 L186.0,143.9 L186.2,143.5 L186.5,143.5 L186.5,142.5 L187.0,142.4 L187.4,142.5 L187.8,141.9 L188.4,142.3 L188.6,142.1 L189.0,141.8 L189.7,141.3 L189.7,140.9 L189.9,140.9 L190.2,140.4 L190.4,140.4 L190.7,140.7 L191.1,140.8 L191.5,140.5 L192.0,140.5 L192.7,140.2 L193.0,140.0 L193.7,140.0 L193.5,140.2 L193.4,140.6 L193.6,141.4 L193.2,142.1 L193.0,142.9 L192.9,143.7 L193.0,144.3 L193.1,145.2 L192.7,145.4 L192.6,146.2 L192.7,146.7 L192.3,147.3 L192.4,147.8 L192.7,148.1 L192.2,148.5 L191.6,148.4 L191.3,148.0 L190.7,147.8 L190.2,148.1 L188.9,147.6 L188.6,147.8Z\"},{\"name\":\"Netherlands\",\"path\":\"M372.1,63.0 L373.8,63.0 L374.2,63.7 L373.7,65.5 L373.2,66.3 L372.0,66.3 L372.3,68.4 L371.2,67.9 L369.9,67.0 L368.1,67.5 L366.6,67.3 L367.7,66.8 L369.4,63.8 L372.1,63.0Z\"},{\"name\":\"Norway\",\"path\":\"M416.3,27.6 L422.6,29.1 L420.0,29.6 L422.2,30.9 L418.8,31.7 L417.2,31.9 L418.0,30.5 L415.5,29.7 L412.4,30.3 L411.4,31.8 L409.5,32.7 L407.3,32.2 L404.7,32.3 L402.5,31.3 L401.3,31.8 L400.1,31.9 L399.8,33.2 L396.0,32.9 L395.5,34.0 L393.5,34.0 L392.2,35.4 L390.2,37.6 L387.1,40.4 L387.8,41.1 L387.1,41.9 L385.2,41.9 L383.9,43.7 L384.0,46.4 L385.3,47.4 L384.6,49.8 L382.9,51.1 L382.1,52.3 L380.7,51.1 L376.8,53.4 L374.1,53.8 L371.3,52.8 L370.6,50.7 L370.0,46.1 L371.8,44.8 L377.1,43.1 L381.1,41.0 L384.7,38.2 L389.5,34.4 L392.9,32.9 L398.4,30.4 L402.8,29.5 L406.0,29.6 L409.1,27.9 L412.7,28.0 L416.3,27.6ZM409.4,14.3 L405.0,15.1 L401.5,14.6 L402.8,14.1 L401.6,13.5 L405.8,13.1 L406.6,13.8 L409.4,14.3ZM396.5,10.6 L403.1,12.1 L398.1,12.9 L396.9,14.3 L395.2,14.7 L394.2,16.4 L391.8,16.5 L387.5,15.2 L389.3,14.5 L386.3,14.0 L382.4,12.3 L380.9,10.7 L386.3,10.0 L387.4,10.7 L390.3,10.7 L391.0,10.0 L394.0,9.9 L396.5,10.6ZM410.9,9.2 L414.8,9.9 L411.8,11.0 L406.0,11.2 L400.2,10.9 L399.8,10.3 L396.9,10.3 L394.7,9.4 L400.9,8.8 L403.8,9.3 L405.8,8.7 L410.9,9.2Z\"},{\"name\":\"Nepal\",\"path\":\"M536.2,114.2 L536.1,115.1 L536.3,116.4 L536.1,117.2 L534.5,117.2 L532.0,116.7 L530.5,116.5 L529.4,115.5 L526.6,115.3 L524.0,114.1 L522.1,113.2 L520.2,112.4 L521.0,110.5 L522.2,109.6 L523.1,109.2 L524.7,109.8 L526.7,111.1 L527.8,111.4 L528.5,112.3 L530.0,112.7 L531.6,113.6 L533.9,114.1 L536.2,114.2Z\"},{\"name\":\"New Zealand\",\"path\":\"M706.0,251.8 L706.5,252.7 L707.9,251.9 L708.5,252.7 L708.5,253.5 L707.8,254.5 L706.4,255.9 L705.4,256.7 L706.2,257.7 L704.6,257.7 L702.9,258.5 L702.4,259.8 L701.2,261.8 L699.7,262.7 L698.7,263.3 L696.8,263.2 L695.5,262.6 L693.4,262.4 L693.0,261.7 L694.1,260.2 L696.6,258.2 L697.9,257.9 L699.3,257.1 L701.0,256.1 L702.3,255.0 L703.1,253.5 L703.9,253.0 L704.2,251.9 L705.6,251.0 L706.0,251.8ZM709.2,242.3 L710.7,244.4 L710.7,243.1 L711.6,243.6 L711.9,245.1 L713.5,245.8 L714.9,245.9 L716.0,245.2 L717.0,245.4 L716.5,247.2 L715.9,248.3 L714.4,248.3 L713.9,248.9 L714.1,249.8 L713.8,250.1 L713.0,251.2 L712.0,252.6 L710.5,253.4 L710.1,252.9 L709.3,252.6 L710.5,250.9 L709.8,249.8 L707.6,249.0 L707.7,248.3 L709.1,247.6 L709.5,246.1 L709.4,244.8 L708.6,243.4 L708.6,243.1 L707.7,242.2 L706.1,240.5 L705.3,239.1 L706.0,238.9 L707.1,240.0 L708.7,240.5 L709.2,242.3Z\"},{\"name\":\"Oman\",\"path\":\"M477.7,127.8 L477.0,129.1 L476.1,129.0 L475.7,129.5 L475.3,130.5 L475.6,131.9 L475.4,132.1 L474.5,132.1 L473.2,132.9 L473.0,133.8 L472.6,134.2 L471.3,134.2 L470.5,134.7 L470.5,135.5 L469.6,136.1 L468.5,135.9 L467.1,136.6 L466.2,136.7 L465.6,135.3 L464.0,132.0 L470.0,130.0 L471.3,126.0 L470.4,124.6 L470.5,123.8 L471.1,123.0 L471.1,122.1 L472.0,121.7 L471.6,121.5 L471.8,120.2 L472.8,120.2 L473.7,121.5 L474.8,122.2 L476.3,122.5 L477.5,122.9 L478.4,124.0 L478.9,124.7 L479.6,124.9 L479.6,125.4 L478.9,126.6 L478.6,127.1 L477.7,127.8ZM472.8,118.2 L472.5,118.6 L472.1,117.9 L472.7,117.2 L473.0,117.4 L472.8,118.2Z\"},{\"name\":\"Pakistan\",\"path\":\"M510.3,95.7 L511.8,96.7 L512.4,98.2 L515.7,99.0 L513.7,100.7 L511.5,101.0 L508.5,100.5 L507.5,101.4 L508.2,103.1 L508.9,104.5 L510.5,105.5 L508.8,106.6 L508.8,108.0 L506.9,110.0 L505.6,112.1 L503.6,114.2 L501.2,114.0 L499.0,116.1 L500.3,117.0 L500.6,118.6 L501.7,119.6 L502.1,121.3 L497.7,121.3 L496.4,122.6 L494.9,122.1 L494.3,120.7 L492.7,119.1 L489.1,119.5 L485.8,119.6 L483.0,119.8 L483.7,117.5 L486.6,116.5 L486.5,115.6 L485.5,115.2 L485.5,113.5 L483.5,112.6 L482.7,111.4 L481.7,110.3 L485.1,111.4 L487.1,111.1 L488.3,111.3 L488.7,110.9 L490.1,111.1 L492.7,110.2 L492.8,108.5 L493.9,107.4 L495.4,107.4 L495.6,106.8 L497.1,106.6 L497.9,106.8 L498.6,106.2 L498.5,105.0 L499.4,103.8 L500.6,103.3 L499.9,102.0 L501.8,102.0 L502.3,101.3 L502.2,100.5 L503.2,99.7 L503.0,98.7 L502.5,97.9 L503.7,97.0 L505.8,96.6 L508.1,96.3 L509.2,96.0 L510.3,95.7Z\"},{\"name\":\"Panama\",\"path\":\"M204.2,155.6 L203.6,155.0 L203.1,153.9 L203.6,153.4 L203.1,153.2 L202.8,152.6 L201.8,152.0 L200.9,152.1 L200.5,152.8 L199.7,153.3 L199.2,153.4 L199.0,153.8 L200.0,154.9 L199.4,155.2 L199.2,155.5 L198.2,155.6 L197.9,154.4 L197.6,154.7 L197.0,154.6 L196.6,153.8 L195.7,153.6 L195.2,153.4 L194.4,153.4 L194.3,153.9 L194.1,153.5 L194.2,153.2 L194.3,152.7 L194.3,152.4 L194.6,152.1 L194.1,151.9 L194.1,151.0 L194.9,150.9 L195.6,151.6 L195.6,152.0 L196.4,152.1 L196.6,151.9 L197.1,152.4 L198.1,152.3 L199.0,151.8 L200.2,151.4 L200.9,150.8 L202.0,150.9 L201.9,151.1 L203.0,151.2 L203.9,151.5 L204.5,152.1 L205.3,152.7 L205.1,153.0 L205.5,154.1 L205.1,154.7 L204.5,154.6 L204.2,155.6Z\"},{\"name\":\"Peru\",\"path\":\"M220.8,205.2 L220.3,206.2 L219.3,206.7 L217.2,205.5 L217.1,204.7 L213.1,202.7 L209.5,200.5 L208.0,199.3 L207.2,197.6 L207.5,197.1 L205.8,194.4 L203.8,190.8 L201.9,186.8 L201.1,185.9 L200.5,184.4 L198.9,183.1 L197.5,182.3 L198.1,181.4 L197.2,179.5 L197.8,178.1 L199.4,176.8 L199.6,177.6 L199.1,178.1 L199.1,178.9 L199.9,178.7 L200.8,178.9 L201.6,179.9 L202.7,179.1 L203.1,177.7 L204.3,176.0 L206.7,175.2 L208.9,173.1 L209.5,171.8 L209.3,170.3 L209.8,170.1 L211.1,171.1 L211.8,172.0 L212.7,172.5 L213.9,174.6 L215.3,174.9 L216.5,174.3 L217.2,174.7 L218.4,174.5 L219.9,175.5 L218.6,177.5 L219.2,177.5 L220.2,178.6 L218.4,178.5 L218.1,178.8 L216.5,179.2 L214.2,180.5 L214.1,181.5 L213.6,182.2 L213.8,183.3 L212.6,183.8 L212.6,184.7 L212.0,185.0 L212.9,186.8 L214.0,188.1 L213.5,188.9 L214.9,189.0 L215.6,190.1 L217.4,190.2 L219.0,189.0 L218.9,192.0 L219.8,192.2 L220.9,191.9 L222.7,195.1 L222.2,195.8 L222.1,197.2 L222.1,198.9 L221.3,199.9 L221.7,200.6 L221.2,201.3 L222.1,203.0 L220.8,205.2Z\"},{\"name\":\"Philippines\",\"path\":\"M612.8,153.2 L613.0,154.5 L613.1,155.6 L612.4,157.5 L611.7,155.4 L610.7,156.4 L611.4,157.9 L610.8,158.8 L608.4,157.7 L607.9,156.2 L608.5,155.3 L607.2,154.3 L606.6,155.2 L605.7,155.1 L604.2,156.2 L603.8,155.6 L604.6,153.9 L605.9,153.4 L607.0,152.6 L607.7,153.5 L609.2,153.0 L609.5,152.1 L610.9,152.0 L610.8,150.5 L612.4,151.4 L612.6,152.4 L612.8,153.2ZM608.0,149.4 L607.2,150.1 L606.6,151.4 L606.0,152.0 L604.8,150.6 L605.2,150.0 L605.7,149.5 L605.9,148.2 L607.0,148.1 L606.7,149.5 L608.2,147.5 L608.0,149.4ZM597.0,151.4 L594.3,153.3 L595.3,151.9 L596.8,150.6 L598.0,149.2 L599.0,147.3 L599.4,148.9 L598.1,150.0 L597.0,151.4ZM603.8,146.2 L605.0,146.8 L606.2,146.8 L606.2,147.7 L605.3,148.5 L604.0,149.1 L603.9,148.2 L604.1,147.2 L603.8,146.2ZM611.0,145.7 L611.6,147.9 L610.0,147.4 L610.1,148.0 L610.6,149.3 L609.6,149.7 L609.5,148.3 L608.9,148.2 L608.6,147.0 L609.8,147.2 L609.8,146.4 L608.5,144.9 L610.5,144.9 L611.0,145.7ZM603.1,143.9 L602.5,145.6 L601.7,144.6 L600.6,143.1 L602.4,143.1 L603.1,143.9ZM602.6,133.0 L603.9,133.6 L604.5,133.0 L604.7,133.6 L604.3,134.4 L605.0,135.8 L604.5,137.5 L603.3,138.1 L603.0,139.8 L603.5,141.3 L604.5,141.6 L605.4,141.3 L607.9,142.4 L607.7,143.5 L608.4,144.0 L608.2,144.9 L606.6,143.9 L605.9,142.9 L605.3,143.6 L604.1,142.4 L602.3,142.7 L601.3,142.3 L601.4,141.5 L602.0,140.9 L601.4,140.5 L601.1,141.2 L600.1,140.1 L599.8,139.2 L599.8,137.3 L600.6,137.9 L600.8,134.8 L601.4,133.0 L602.6,133.0Z\"},{\"name\":\"Papua New Guinea\",\"path\":\"M671.8,183.6 L671.2,183.8 L670.3,183.1 L669.5,181.8 L669.0,180.3 L669.3,180.1 L669.5,180.7 L670.1,181.1 L671.1,182.4 L672.0,183.1 L671.8,183.6ZM664.0,181.0 L662.9,181.1 L662.6,181.7 L661.5,182.2 L660.5,182.6 L659.4,182.6 L657.8,182.1 L656.6,181.5 L656.8,180.9 L658.6,181.2 L659.7,181.0 L660.0,180.1 L660.3,180.0 L660.5,181.1 L661.6,180.9 L662.2,180.2 L663.3,179.5 L663.1,178.3 L664.3,178.3 L664.7,178.6 L664.6,179.7 L664.0,181.0ZM654.4,184.8 L656.2,186.1 L657.5,188.2 L658.6,188.1 L658.5,189.0 L660.1,189.4 L659.5,189.7 L661.6,190.6 L661.4,191.2 L660.1,191.3 L659.6,190.8 L657.8,190.6 L655.8,190.3 L654.3,189.0 L653.1,187.9 L652.1,186.1 L649.5,185.3 L647.8,185.8 L646.6,186.5 L646.8,188.0 L645.3,188.7 L644.1,188.3 L642.1,188.2 L642.0,181.7 L642.0,175.2 L645.5,176.6 L649.2,177.7 L650.5,178.7 L651.7,179.8 L652.0,180.9 L655.3,182.2 L655.8,183.2 L653.9,183.4 L654.4,184.8ZM666.3,179.0 L665.7,179.5 L665.3,178.4 L664.8,177.6 L663.9,176.9 L662.8,176.1 L661.3,175.5 L661.9,175.0 L663.0,175.6 L663.6,176.0 L664.5,176.5 L665.3,177.3 L666.0,178.0 L666.3,179.0Z\"},{\"name\":\"Poland\",\"path\":\"M390.0,67.8 L389.2,66.5 L389.4,65.8 L388.9,64.8 L388.1,64.0 L388.7,63.5 L388.2,62.5 L389.6,61.9 L392.7,61.0 L395.2,60.3 L397.2,60.6 L397.4,61.1 L399.3,61.1 L401.8,61.4 L405.5,61.3 L406.5,61.6 L407.0,62.2 L407.1,63.1 L407.6,63.8 L407.6,64.6 L406.4,65.0 L407.0,66.0 L407.1,66.8 L408.1,68.6 L407.8,69.2 L406.9,69.4 L405.0,71.0 L405.6,71.9 L405.1,71.8 L403.2,71.1 L401.8,71.3 L400.8,71.1 L399.7,71.6 L398.6,70.9 L397.8,71.1 L397.7,71.0 L396.8,70.0 L395.3,69.9 L395.1,69.3 L393.7,69.1 L393.4,69.6 L392.4,69.2 L392.5,68.6 L391.0,68.4 L390.0,67.8Z\"},{\"name\":\"Puerto Rico\",\"path\":\"M227.4,133.0 L228.5,133.1 L228.8,133.5 L228.3,134.0 L226.8,134.0 L225.6,134.1 L225.5,133.3 L225.8,133.0 L227.4,133.0Z\"},{\"name\":\"Dem. Rep. Korea\",\"path\":\"M621.3,85.2 L621.6,85.6 L620.8,85.4 L619.9,86.1 L619.3,86.8 L619.4,88.2 L618.4,88.7 L618.0,89.0 L617.3,89.6 L615.9,89.9 L615.1,90.5 L615.0,91.4 L614.8,91.6 L615.6,91.9 L616.7,92.8 L616.4,93.3 L615.6,93.4 L614.1,93.5 L613.4,94.4 L612.5,94.3 L612.3,94.5 L611.4,94.1 L611.1,94.5 L610.6,94.7 L610.5,94.3 L610.0,94.1 L609.4,93.8 L610.0,92.9 L610.4,92.7 L610.3,92.3 L610.8,91.2 L610.6,90.9 L609.5,90.7 L608.5,90.1 L610.2,88.9 L612.4,87.8 L613.7,86.4 L614.7,87.0 L616.4,87.1 L616.1,86.0 L619.2,85.2 L620.0,84.0 L621.3,85.2Z\"},{\"name\":\"Portugal\",\"path\":\"M341.9,86.2 L342.7,85.7 L343.5,85.4 L344.0,86.4 L345.2,86.4 L345.5,86.2 L346.7,86.2 L347.2,87.2 L346.3,87.8 L346.3,89.3 L345.9,89.6 L345.9,90.6 L345.0,90.7 L345.8,91.9 L345.3,93.3 L345.9,93.8 L345.7,94.4 L344.9,95.1 L345.1,95.8 L344.3,96.3 L343.2,96.0 L342.2,96.3 L342.5,94.7 L342.3,93.5 L341.4,93.3 L340.9,92.5 L341.1,91.2 L341.9,90.5 L342.0,89.7 L342.5,88.5 L342.4,87.6 L342.0,86.9 L341.9,86.2Z\"},{\"name\":\"Paraguay\",\"path\":\"M234.6,214.5 L235.4,212.1 L235.5,211.0 L236.4,209.3 L239.9,208.7 L241.8,208.7 L243.6,209.7 L243.7,210.4 L244.3,211.5 L244.1,214.2 L246.2,214.6 L247.1,214.2 L248.4,214.7 L248.8,215.3 L249.0,217.1 L249.2,217.9 L249.9,218.0 L250.7,217.7 L251.4,218.0 L251.4,219.1 L251.1,220.3 L250.7,221.5 L250.4,223.2 L248.6,224.8 L247.0,225.1 L244.8,224.8 L242.8,224.2 L244.7,221.2 L244.4,220.3 L242.4,219.5 L239.9,218.1 L238.3,217.8 L234.6,214.5Z\"},{\"name\":\"Palestine\",\"path\":\"M431.1,105.2 L431.1,106.4 L430.8,107.0 L429.9,107.3 L429.9,106.8 L430.5,106.5 L429.9,106.3 L430.4,104.9 L431.1,105.2Z\"},{\"name\":\"Qatar\",\"path\":\"M461.6,120.5 L461.5,119.0 L462.0,118.0 L462.6,117.8 L463.2,118.4 L463.2,119.6 L462.8,120.7 L462.2,120.9 L461.6,120.5Z\"},{\"name\":\"Romania\",\"path\":\"M405.4,74.2 L406.3,73.8 L407.5,74.0 L408.8,74.0 L409.7,74.5 L410.4,74.2 L411.9,74.0 L412.4,73.6 L413.2,73.6 L413.8,73.8 L414.5,74.3 L415.1,75.2 L416.3,76.4 L416.3,77.3 L416.1,78.1 L416.5,79.0 L417.4,79.4 L418.3,79.1 L419.2,79.4 L419.3,79.9 L418.3,80.4 L417.7,80.2 L417.1,82.6 L415.9,82.4 L414.5,81.6 L412.1,82.1 L411.1,82.6 L408.2,82.5 L406.7,82.2 L405.9,82.4 L405.3,81.5 L404.9,81.2 L405.4,80.8 L404.9,80.6 L404.3,81.0 L403.1,80.5 L403.0,79.6 L401.7,79.2 L401.5,78.5 L400.4,77.7 L402.0,77.4 L403.3,76.0 L404.2,74.7 L405.4,74.2Z\"},{\"name\":\"Russia\",\"path\":\"M647.3,68.5 L649.3,72.0 L646.3,71.4 L645.1,74.3 L647.1,76.3 L647.0,77.7 L645.5,76.5 L644.2,78.1 L643.8,76.4 L644.0,74.4 L643.8,72.3 L644.3,70.8 L644.4,68.1 L643.2,66.1 L643.4,63.4 L645.2,62.5 L644.4,61.5 L645.3,61.3 L645.8,62.6 L646.5,64.5 L646.5,66.5 L647.3,68.5ZM405.5,61.3 L401.8,61.4 L399.3,61.1 L399.8,60.3 L402.5,59.6 L404.6,60.0 L405.5,60.3 L405.3,60.8 L405.5,61.3ZM10.0,36.8 L11.3,37.3 L10.9,35.9 L16.3,36.2 L20.2,38.0 L18.2,38.9 L14.9,39.1 L14.9,41.1 L14.1,41.5 L12.2,41.4 L10.7,40.7 L8.0,40.2 L7.6,39.3 L5.6,39.0 L3.3,39.2 L2.2,38.5 L2.6,37.8 L0.2,38.3 L1.1,39.2 L0.0,40.0 L0.0,32.1 L4.9,33.6 L10.1,35.6 L10.0,36.8ZM720.0,28.3 L717.8,28.4 L717.5,27.8 L720.0,27.0 L720.0,28.3ZM2.6,28.2 L0.0,28.3 L0.0,27.0 L0.3,26.9 L2.0,26.9 L4.8,27.5 L4.7,27.7 L2.6,28.2ZM647.2,23.6 L644.2,23.6 L640.1,23.4 L639.7,23.3 L641.6,22.5 L644.1,22.3 L647.0,23.0 L647.2,23.6ZM661.5,19.8 L659.2,20.6 L656.0,20.4 L652.2,19.7 L652.7,19.0 L656.4,19.3 L661.5,19.8ZM650.2,18.9 L648.6,20.4 L641.2,20.3 L637.9,20.8 L633.9,19.5 L635.0,18.1 L637.7,17.7 L642.9,17.8 L650.2,18.9ZM475.1,28.6 L473.9,28.7 L467.4,28.5 L466.8,27.6 L463.2,27.1 L462.9,26.0 L465.0,25.5 L464.9,24.5 L468.9,22.7 L467.0,22.5 L471.8,20.7 L471.3,19.8 L475.7,18.8 L482.3,17.5 L489.0,17.1 L492.4,16.4 L496.3,16.1 L497.7,16.9 L496.4,17.5 L489.3,18.5 L483.2,19.5 L477.0,21.4 L474.0,23.3 L470.8,25.3 L471.2,26.9 L475.1,28.6ZM573.9,16.1 L574.5,17.0 L576.3,16.6 L582.2,16.6 L586.7,17.6 L588.3,18.3 L587.8,19.3 L585.6,19.9 L580.3,21.0 L578.8,21.6 L581.3,21.9 L584.2,22.4 L586.0,22.0 L587.1,23.3 L587.9,22.8 L591.1,22.5 L597.6,22.8 L598.0,23.8 L606.4,24.1 L606.5,22.5 L610.8,22.9 L614.0,22.9 L617.2,23.9 L618.1,25.2 L616.9,26.0 L619.4,27.6 L622.6,28.4 L624.5,26.3 L627.7,27.2 L631.1,26.7 L635.0,27.3 L636.5,26.7 L639.7,27.0 L638.3,25.2 L640.9,24.3 L659.0,25.6 L660.7,26.8 L665.9,28.3 L674.0,27.9 L678.0,28.3 L679.7,29.1 L679.4,30.6 L681.9,31.1 L684.6,30.7 L688.1,30.7 L691.9,31.1 L695.7,30.8 L699.2,32.6 L701.6,32.0 L700.0,30.7 L700.9,29.8 L707.3,30.4 L711.4,30.2 L717.2,31.2 L720.0,32.1 L720.0,40.0 L720.0,40.1 L717.4,40.9 L714.8,40.8 L716.6,41.8 L717.8,43.5 L718.7,44.0 L719.0,44.9 L718.5,45.4 L714.7,45.0 L709.1,46.5 L707.4,46.7 L704.3,48.1 L701.4,49.3 L700.7,50.2 L697.8,48.9 L692.6,50.4 L691.7,49.7 L689.8,50.5 L687.1,50.3 L686.4,51.6 L684.0,53.5 L684.1,54.3 L686.4,54.8 L686.1,57.7 L684.3,57.8 L683.4,59.4 L684.2,60.3 L680.7,61.3 L680.0,63.6 L677.1,64.1 L676.5,66.1 L673.6,68.0 L672.8,66.6 L672.0,63.7 L670.9,59.2 L671.8,56.5 L673.5,55.3 L673.6,54.3 L676.7,53.9 L680.3,51.4 L683.7,49.3 L687.3,47.7 L688.9,44.9 L686.5,45.1 L685.3,46.7 L680.2,48.9 L678.6,46.5 L673.4,47.1 L668.4,50.5 L670.1,51.7 L665.6,52.2 L662.5,52.4 L662.7,51.0 L659.6,50.7 L657.1,51.7 L651.0,51.3 L644.4,51.9 L637.9,55.8 L630.3,60.5 L633.4,60.8 L634.4,62.0 L636.3,62.5 L637.6,61.5 L639.8,61.6 L642.7,63.8 L642.8,65.5 L641.2,67.5 L641.0,69.9 L640.1,73.1 L637.1,76.0 L636.4,77.4 L633.7,79.7 L631.0,82.0 L629.7,83.2 L627.1,84.4 L625.8,84.4 L624.6,83.4 L621.9,84.9 L621.6,85.6 L621.3,85.2 L621.3,84.2 L622.3,84.1 L622.6,81.8 L622.1,80.1 L623.8,79.4 L626.2,79.7 L627.5,77.8 L628.2,75.6 L629.0,74.8 L630.1,73.0 L626.7,73.6 L625.0,74.4 L622.0,74.4 L621.2,72.5 L618.8,71.1 L615.3,70.5 L614.6,68.5 L613.9,67.3 L613.1,66.4 L611.9,64.4 L610.1,63.7 L607.1,63.1 L604.5,63.1 L602.0,63.5 L600.4,64.5 L601.5,65.0 L601.5,66.1 L600.4,66.7 L598.6,68.8 L598.6,69.7 L595.8,71.0 L593.4,70.2 L591.0,70.4 L589.9,69.7 L588.7,69.5 L585.8,70.9 L583.2,71.2 L581.3,71.7 L578.8,71.4 L577.0,71.4 L575.7,70.4 L573.8,69.5 L571.8,69.2 L569.2,69.4 L567.4,69.8 L564.5,69.0 L564.1,67.5 L561.8,67.0 L560.0,66.7 L557.7,65.9 L555.7,68.0 L556.5,69.2 L554.5,70.5 L551.6,70.0 L549.6,70.0 L548.3,69.0 L546.2,69.0 L544.5,68.4 L541.4,69.3 L537.6,71.1 L535.5,71.4 L534.7,71.6 L533.7,70.3 L531.1,70.6 L530.2,69.8 L528.8,69.4 L527.9,68.2 L526.8,67.9 L523.9,68.4 L521.1,67.2 L520.1,68.3 L515.6,63.2 L513.1,61.6 L513.8,61.0 L508.8,62.9 L506.9,63.0 L507.0,61.9 L504.4,61.2 L502.4,61.7 L501.7,59.7 L498.1,59.2 L496.3,60.1 L491.3,60.8 L490.4,61.3 L482.9,62.0 L482.0,62.7 L483.4,64.0 L481.5,64.6 L481.9,65.1 L479.9,66.1 L483.2,67.5 L482.7,68.4 L479.9,68.3 L479.3,68.9 L476.7,67.9 L473.6,67.9 L471.4,68.8 L469.1,67.9 L464.7,66.6 L461.5,66.6 L457.4,68.8 L457.2,70.3 L455.1,69.1 L453.5,71.3 L454.1,71.7 L452.9,73.2 L454.6,74.6 L456.1,74.5 L457.4,75.8 L457.2,76.9 L458.2,77.2 L457.3,78.4 L455.4,78.7 L453.4,80.8 L455.2,82.7 L455.0,84.0 L457.2,86.4 L456.0,87.2 L455.6,87.7 L454.7,87.6 L453.4,86.3 L452.8,86.3 L451.6,85.8 L450.9,85.0 L449.1,84.6 L447.9,84.9 L447.5,84.5 L444.8,83.6 L441.8,83.2 L440.2,82.9 L439.9,83.1 L437.4,81.4 L435.1,80.7 L433.4,79.5 L434.8,79.2 L436.5,77.5 L435.3,76.7 L438.3,75.9 L438.2,75.5 L436.4,75.8 L436.5,74.9 L437.5,74.3 L439.5,74.2 L439.8,73.5 L439.3,72.4 L440.2,71.4 L440.1,70.8 L437.2,70.1 L436.0,70.2 L434.8,69.2 L433.3,69.5 L430.7,68.8 L430.8,68.5 L430.0,67.6 L428.4,67.5 L428.3,66.9 L428.8,66.5 L427.5,65.3 L425.4,65.5 L424.8,65.4 L424.3,65.9 L423.6,65.8 L423.1,64.5 L422.6,63.9 L423.0,63.7 L424.6,63.7 L425.4,63.3 L424.8,62.8 L423.5,62.4 L423.6,62.1 L422.8,61.7 L421.5,60.4 L421.9,59.8 L421.7,58.9 L419.8,58.4 L418.7,58.7 L418.5,58.2 L416.4,57.7 L415.7,56.5 L415.5,55.5 L414.6,55.1 L415.4,54.4 L414.8,52.6 L416.3,51.4 L416.0,51.0 L418.2,49.9 L416.1,49.0 L420.4,46.4 L422.3,45.3 L423.0,44.3 L420.1,42.9 L420.9,41.6 L419.1,40.1 L420.4,38.4 L418.1,36.1 L420.0,34.6 L416.9,33.3 L417.2,31.9 L418.8,31.7 L422.2,30.9 L424.3,30.2 L427.6,31.4 L433.0,31.9 L440.6,34.1 L442.1,35.1 L442.3,36.4 L440.0,37.5 L436.8,38.0 L427.8,36.5 L426.4,36.7 L429.6,38.2 L429.8,39.1 L429.9,41.2 L432.5,41.8 L434.0,42.3 L434.3,41.3 L433.1,40.5 L434.4,39.7 L439.2,41.0 L440.9,40.5 L439.5,39.0 L444.2,37.0 L446.0,37.2 L447.9,37.9 L449.1,36.5 L447.4,35.3 L448.4,34.1 L446.9,32.9 L452.5,33.5 L453.6,34.6 L451.1,34.9 L451.1,36.0 L452.7,36.7 L455.8,36.2 L456.3,35.0 L460.5,34.0 L467.4,32.3 L468.9,32.4 L467.0,33.6 L469.5,33.8 L470.9,33.1 L474.6,33.1 L477.6,32.2 L479.9,33.4 L482.2,32.1 L480.1,31.0 L481.1,30.3 L487.0,30.9 L489.8,31.5 L497.0,33.8 L498.4,32.8 L496.3,31.7 L496.3,31.3 L493.9,31.1 L494.5,30.1 L493.4,28.6 L493.4,27.9 L497.1,26.1 L498.4,24.3 L499.9,23.9 L505.2,24.4 L505.6,25.6 L503.7,27.2 L504.9,27.8 L505.6,29.2 L505.1,32.0 L507.3,33.2 L506.5,34.5 L502.6,37.4 L504.8,37.7 L505.6,36.9 L507.8,36.4 L508.4,35.4 L510.1,34.5 L508.9,33.3 L509.9,32.0 L507.7,31.9 L507.2,30.7 L508.8,28.7 L506.2,27.1 L509.8,25.8 L509.3,24.3 L510.3,24.3 L511.4,25.4 L510.6,27.3 L512.7,27.7 L511.8,26.3 L515.2,25.5 L519.3,25.4 L523.0,26.5 L521.2,24.8 L521.0,22.7 L524.5,22.3 L529.3,22.4 L533.6,22.1 L532.0,21.1 L534.3,19.8 L536.6,19.7 L540.5,18.7 L545.8,18.5 L546.5,17.9 L551.7,17.7 L553.4,18.2 L557.8,17.1 L561.5,17.1 L562.1,16.3 L564.0,15.4 L568.7,14.6 L572.1,15.3 L569.4,15.7 L573.9,16.1ZM570.2,13.4 L558.9,14.2 L562.5,11.5 L564.2,11.3 L565.7,11.4 L570.7,12.6 L570.2,13.4ZM462.3,8.9 L459.6,9.2 L457.8,9.3 L457.5,9.6 L455.2,10.0 L453.0,9.5 L454.1,8.9 L449.7,8.8 L453.6,8.5 L456.6,8.4 L457.0,9.0 L458.2,8.5 L460.1,8.2 L463.0,8.6 L462.3,8.9ZM559.9,12.2 L555.5,12.5 L549.9,11.9 L546.6,11.1 L545.1,9.7 L542.4,9.3 L547.6,8.0 L551.9,7.5 L555.8,8.5 L560.4,10.4 L559.9,12.2Z\"},{\"name\":\"Rwanda\",\"path\":\"M420.8,172.3 L421.6,173.4 L421.5,174.6 L420.9,174.8 L419.9,174.7 L419.3,175.8 L418.0,175.7 L418.2,174.6 L418.5,174.4 L418.6,173.2 L419.2,172.7 L419.6,172.9 L420.8,172.3Z\"},{\"name\":\"W. Sahara\",\"path\":\"M342.4,115.8 L342.4,114.7 L342.7,114.7 L342.7,114.8 L342.6,115.2 L342.6,118.2 L336.1,118.1 L336.1,123.3 L334.3,123.4 L333.8,124.5 L334.1,127.3 L326.3,127.3 L325.9,128.0 L326.0,127.2 L326.0,127.2 L330.5,127.0 L330.7,126.3 L331.6,125.4 L332.2,122.6 L335.0,120.5 L335.9,117.9 L336.6,117.8 L337.2,116.2 L338.9,116.0 L339.6,116.3 L340.5,116.3 L341.2,115.8 L342.4,115.8Z\"},{\"name\":\"Saudi Arabia\",\"path\":\"M445.6,137.3 L445.3,136.5 L444.7,135.8 L444.5,135.1 L443.5,134.3 L442.4,132.7 L441.9,131.0 L440.5,129.7 L439.6,129.3 L438.3,127.4 L438.0,126.0 L438.1,124.8 L437.0,122.6 L436.0,121.8 L435.0,121.4 L434.3,120.3 L434.4,119.8 L433.9,118.8 L433.3,118.3 L432.5,116.9 L431.3,115.2 L430.3,113.9 L429.3,113.9 L429.6,112.8 L429.7,112.1 L429.9,111.3 L432.1,111.6 L433.0,111.0 L433.5,110.3 L435.0,110.0 L435.3,109.3 L436.0,109.0 L434.0,107.0 L438.0,106.0 L438.4,105.7 L440.8,106.2 L443.8,107.6 L449.4,111.6 L453.1,111.8 L454.9,112.0 L455.4,112.9 L456.8,112.9 L457.6,114.6 L458.6,115.1 L458.9,115.8 L460.3,116.6 L460.4,117.4 L460.2,118.1 L460.5,118.8 L461.1,119.3 L461.3,120.0 L461.6,120.5 L462.2,120.9 L462.8,120.7 L463.2,121.5 L463.2,122.0 L464.0,124.0 L470.0,125.0 L470.4,124.6 L471.3,126.0 L470.0,130.0 L464.0,132.0 L458.2,132.8 L456.4,133.7 L454.9,135.8 L454.0,136.1 L453.5,135.4 L452.7,135.5 L450.8,135.3 L450.4,135.1 L448.1,135.2 L447.6,135.4 L446.8,134.8 L446.2,135.8 L446.4,136.7 L445.6,137.3Z\"},{\"name\":\"Sudan\",\"path\":\"M427.9,151.1 L427.6,151.0 L427.7,150.0 L427.4,149.3 L426.4,148.6 L426.2,147.1 L426.4,145.6 L425.5,145.5 L425.3,146.0 L424.1,146.1 L424.6,146.6 L424.8,147.8 L423.7,148.9 L422.7,150.4 L421.7,150.6 L420.0,149.4 L419.2,149.8 L419.0,150.4 L418.0,150.8 L417.9,151.2 L415.9,151.2 L415.7,150.8 L414.2,150.7 L413.5,151.1 L413.0,150.9 L411.9,149.7 L411.6,149.2 L410.1,149.5 L409.6,150.4 L409.1,152.2 L408.4,152.5 L407.8,152.8 L407.6,152.7 L406.9,152.1 L406.8,151.5 L407.1,150.6 L407.1,149.8 L406.0,148.6 L405.7,147.7 L405.8,147.2 L405.0,146.6 L405.0,145.5 L404.6,144.7 L403.9,144.8 L404.1,144.1 L404.6,143.3 L404.4,142.4 L405.0,141.8 L404.6,141.3 L405.1,140.1 L406.0,138.6 L407.8,138.8 L407.7,130.8 L407.7,130.0 L410.0,130.0 L410.0,126.0 L418.0,126.0 L425.8,126.0 L433.7,126.0 L434.4,128.0 L433.9,128.3 L434.2,130.4 L435.0,132.8 L435.7,133.3 L436.8,134.0 L435.8,135.1 L434.3,135.5 L433.7,136.1 L433.5,137.4 L432.6,140.4 L432.9,141.2 L432.5,142.9 L431.7,144.8 L430.5,145.8 L429.7,147.4 L429.5,148.2 L428.5,148.7 L427.9,150.8 L427.9,151.1Z\"},{\"name\":\"S. Sudan\",\"path\":\"M427.9,151.1 L427.9,152.6 L427.7,153.2 L426.6,153.3 L425.9,154.4 L427.1,154.6 L428.2,155.5 L428.5,156.3 L429.4,156.8 L430.6,159.0 L429.2,160.3 L428.0,161.5 L426.8,162.4 L425.4,162.4 L423.8,162.9 L422.5,162.4 L421.7,163.0 L419.9,161.7 L419.4,160.8 L418.3,161.2 L417.4,161.1 L416.9,161.4 L416.0,161.2 L414.7,159.5 L414.4,158.9 L412.9,158.1 L412.4,156.9 L411.6,156.0 L410.2,155.0 L410.2,154.3 L409.1,153.5 L407.8,152.8 L408.4,152.5 L409.1,152.2 L409.6,150.4 L410.1,149.5 L411.6,149.2 L411.9,149.7 L413.0,150.9 L413.5,151.1 L414.2,150.7 L415.7,150.8 L415.9,151.2 L417.9,151.2 L418.0,150.8 L419.0,150.4 L419.2,149.8 L420.0,149.4 L421.7,150.6 L422.7,150.4 L423.7,148.9 L424.8,147.8 L424.6,146.6 L424.1,146.1 L425.3,146.0 L425.5,145.5 L426.4,145.6 L426.2,147.1 L426.4,148.6 L427.4,149.3 L427.7,150.0 L427.6,151.0 L427.9,151.1Z\"},{\"name\":\"Senegal\",\"path\":\"M326.6,142.8 L325.7,141.3 L324.7,140.5 L325.6,140.2 L326.6,138.8 L327.1,137.7 L327.8,137.1 L328.8,137.3 L329.7,136.8 L330.8,136.8 L331.8,137.4 L333.1,137.9 L334.3,139.4 L335.7,140.8 L335.8,142.0 L336.1,143.2 L336.9,143.7 L337.1,144.5 L337.0,145.1 L336.7,145.2 L335.6,145.1 L335.4,145.3 L335.0,145.3 L333.6,144.8 L332.6,144.8 L328.9,144.7 L328.4,145.0 L327.7,144.9 L326.6,145.2 L326.3,143.7 L328.1,143.7 L328.6,143.5 L329.0,143.4 L329.7,143.0 L330.6,143.4 L331.4,143.4 L332.3,143.0 L331.9,142.4 L331.2,142.7 L330.6,142.7 L329.8,142.2 L329.2,142.3 L328.8,142.8 L326.6,142.8Z\"},{\"name\":\"Solomon Is.\",\"path\":\"M684.2,191.0 L684.8,191.7 L683.4,191.6 L682.6,190.4 L683.8,190.9 L684.2,191.0ZM681.7,189.7 L680.9,189.8 L679.7,189.6 L679.3,189.3 L679.4,188.5 L680.7,188.8 L681.4,189.2 L681.7,189.7ZM683.4,189.2 L683.1,189.6 L681.6,187.8 L681.2,186.6 L681.8,186.6 L682.6,188.2 L683.4,189.2ZM679.8,186.7 L679.8,187.1 L678.3,186.2 L677.2,185.5 L676.4,184.8 L676.7,184.6 L677.6,185.1 L679.3,186.0 L679.8,186.7ZM675.1,184.7 L674.7,184.8 L673.8,184.4 L673.0,183.5 L673.1,183.2 L674.3,184.0 L675.1,184.7Z\"},{\"name\":\"Sierra Leone\",\"path\":\"M337.1,156.4 L336.6,156.3 L335.1,155.5 L334.1,154.4 L333.8,153.7 L333.5,152.2 L334.6,151.3 L334.8,150.8 L335.1,150.3 L335.7,150.3 L336.2,149.9 L337.8,149.9 L338.3,150.6 L338.8,151.5 L338.7,152.0 L339.0,152.6 L339.0,153.3 L339.5,153.2 L338.6,154.1 L337.7,155.2 L337.6,155.8 L337.1,156.4Z\"},{\"name\":\"El Salvador\",\"path\":\"M184.4,143.2 L184.2,143.7 L183.0,143.7 L182.3,143.5 L181.5,143.1 L180.4,143.0 L179.8,142.5 L179.9,142.2 L180.6,141.7 L180.9,141.5 L180.8,141.3 L181.3,141.2 L181.9,141.3 L182.3,141.7 L182.9,142.0 L183.0,142.3 L183.9,142.1 L184.3,142.2 L184.6,142.4 L184.4,143.2Z\"},{\"name\":\"Somaliland\",\"path\":\"M457.9,151.1 L457.0,152.3 L455.6,154.0 L453.9,154.0 L447.4,151.6 L446.6,150.9 L445.9,150.0 L445.1,148.9 L445.6,148.1 L446.3,147.1 L446.9,147.4 L447.3,148.3 L448.2,149.1 L449.2,149.1 L451.1,148.6 L453.3,148.4 L455.1,147.7 L456.0,147.6 L456.8,147.2 L457.9,147.2 L457.9,147.2 L457.9,148.0 L457.9,150.1 L457.9,151.1Z\"},{\"name\":\"Somalia\",\"path\":\"M459.5,146.8 L460.5,146.6 L461.5,146.0 L462.2,146.0 L462.3,146.5 L462.1,147.7 L462.1,148.7 L461.7,149.4 L461.1,151.6 L460.1,153.8 L458.9,156.4 L457.2,159.3 L455.5,161.6 L453.1,164.3 L451.1,165.9 L448.1,167.9 L446.3,169.4 L444.1,171.8 L443.6,172.9 L443.2,173.4 L442.0,171.7 L442.0,164.4 L443.7,162.2 L444.3,161.5 L445.5,161.5 L447.3,160.1 L449.9,160.0 L455.6,154.0 L457.0,152.3 L457.9,151.1 L457.9,150.1 L457.9,148.0 L457.9,147.2 L457.9,147.2 L458.5,147.1 L459.5,146.8Z\"},{\"name\":\"Serbia\",\"path\":\"M401.7,79.2 L403.0,79.6 L403.1,80.5 L404.3,81.0 L404.9,80.6 L405.4,80.8 L404.9,81.2 L405.3,81.5 L404.8,82.0 L405.0,82.7 L406.0,83.6 L405.2,84.2 L404.9,84.8 L405.1,85.1 L404.8,85.4 L403.8,85.4 L403.2,85.5 L403.1,85.4 L403.3,85.1 L403.6,84.6 L403.3,84.6 L402.9,84.3 L402.5,84.2 L402.3,83.9 L401.9,83.7 L401.6,83.5 L401.3,83.6 L401.0,84.2 L400.5,84.4 L400.7,84.2 L399.9,83.8 L399.3,83.6 L399.0,83.3 L398.4,83.0 L398.9,82.9 L399.2,81.9 L398.2,81.2 L398.7,80.3 L398.0,80.3 L398.8,79.5 L398.1,79.0 L397.7,78.2 L399.2,77.7 L400.4,77.7 L401.5,78.5 L401.7,79.2Z\"},{\"name\":\"Suriname\",\"path\":\"M245.7,158.1 L248.1,158.5 L248.3,158.1 L249.9,157.9 L252.1,158.5 L251.0,160.2 L251.2,161.6 L252.0,162.8 L251.6,163.6 L251.5,164.5 L251.0,165.4 L249.8,165.0 L248.9,165.2 L248.1,165.0 L247.9,165.6 L248.2,166.0 L248.0,166.4 L246.9,166.2 L245.7,164.5 L245.4,163.3 L244.8,163.3 L243.9,161.9 L244.3,160.8 L244.2,160.4 L245.4,159.9 L245.7,158.1Z\"},{\"name\":\"Slovakia\",\"path\":\"M397.7,71.0 L397.8,71.1 L398.6,70.9 L399.7,71.6 L400.8,71.1 L401.8,71.3 L403.2,71.1 L405.1,71.8 L404.6,72.3 L404.2,73.2 L403.7,73.4 L401.6,72.8 L400.9,72.9 L400.5,73.3 L399.5,73.6 L399.3,73.5 L398.3,73.8 L397.6,73.8 L397.4,74.2 L395.7,74.5 L395.0,74.3 L394.0,73.8 L393.8,73.1 L393.9,72.8 L394.2,72.4 L395.1,72.4 L395.8,72.2 L395.8,72.0 L396.2,71.9 L396.3,71.5 L396.8,71.4 L397.1,71.0 L397.7,71.0Z\"},{\"name\":\"Slovenia\",\"path\":\"M387.6,77.0 L389.3,77.1 L390.3,76.7 L392.0,76.6 L392.4,76.3 L392.7,76.3 L393.1,77.0 L391.5,77.5 L391.3,78.3 L390.6,78.5 L390.7,79.1 L389.9,79.1 L389.2,78.7 L388.8,79.1 L387.4,79.0 L387.9,78.8 L387.4,78.0 L387.6,77.0Z\"},{\"name\":\"Sweden\",\"path\":\"M404.4,38.6 L402.4,39.9 L402.7,41.2 L399.6,42.8 L395.7,44.5 L394.2,47.3 L395.7,48.7 L397.6,49.8 L395.7,52.1 L393.7,52.6 L392.9,55.9 L391.8,57.8 L389.3,57.6 L388.2,59.2 L385.9,59.3 L385.3,57.4 L383.6,55.1 L382.1,52.3 L382.9,51.1 L384.6,49.8 L385.3,47.4 L384.0,46.4 L383.9,43.7 L385.2,41.9 L387.1,41.9 L387.8,41.1 L387.1,40.4 L390.2,37.6 L392.2,35.4 L393.5,34.0 L395.5,34.0 L396.0,32.9 L399.8,33.2 L400.1,31.9 L401.3,31.8 L404.0,32.8 L407.1,34.1 L407.1,37.2 L407.8,38.0 L404.4,38.6Z\"},{\"name\":\"Swaziland\",\"path\":\"M424.1,223.5 L423.7,224.4 L422.6,224.6 L421.4,223.5 L421.4,222.8 L421.9,222.0 L422.1,221.5 L422.7,221.3 L423.7,221.7 L424.0,222.6 L424.1,223.5Z\"},{\"name\":\"Syria\",\"path\":\"M437.6,103.2 L433.7,105.4 L431.4,104.6 L431.4,104.6 L431.7,104.3 L431.6,103.4 L432.1,102.4 L433.2,101.6 L432.9,100.8 L432.0,100.7 L431.8,99.2 L432.3,98.4 L432.8,97.9 L433.4,97.5 L433.5,96.4 L434.1,96.8 L436.3,96.2 L437.4,96.6 L439.0,96.6 L441.3,95.8 L442.4,95.9 L444.7,95.5 L443.7,96.8 L442.6,97.3 L442.8,98.7 L442.0,101.2 L437.6,103.2Z\"},{\"name\":\"Chad\",\"path\":\"M389.0,144.3 L389.2,143.3 L387.9,143.3 L387.9,142.0 L387.1,141.3 L387.9,138.6 L390.5,136.7 L390.6,134.1 L391.4,130.1 L391.8,129.2 L391.0,128.5 L390.9,127.9 L390.2,127.4 L389.7,124.3 L391.7,123.2 L399.7,127.0 L407.7,130.8 L407.8,138.8 L406.0,138.6 L405.1,140.1 L404.6,141.3 L405.0,141.8 L404.4,142.4 L404.6,143.3 L404.1,144.1 L403.9,144.8 L404.6,144.7 L405.0,145.5 L405.0,146.6 L405.8,147.2 L405.7,147.7 L404.5,148.1 L403.4,148.9 L402.0,151.0 L400.1,152.0 L398.2,151.9 L397.6,152.0 L397.8,152.7 L396.8,153.4 L395.9,154.2 L393.4,155.0 L392.9,154.5 L392.6,154.5 L392.2,155.0 L390.6,155.2 L390.9,154.6 L390.2,153.2 L390.0,152.4 L389.1,152.1 L387.9,150.9 L388.3,150.0 L389.3,150.2 L389.8,150.0 L390.9,150.0 L389.8,148.2 L389.9,146.9 L389.8,145.6 L389.0,144.3Z\"},{\"name\":\"Togo\",\"path\":\"M363.7,157.7 L362.1,158.1 L361.7,157.4 L361.1,156.2 L361.0,155.2 L361.4,153.4 L360.9,152.6 L360.7,151.1 L360.7,149.6 L359.9,148.6 L360.0,148.0 L361.8,148.0 L361.5,149.1 L362.2,149.6 L362.9,150.3 L362.9,151.3 L363.3,151.7 L363.2,156.3 L363.7,157.7Z\"},{\"name\":\"Thailand\",\"path\":\"M565.2,145.6 L563.4,144.7 L561.7,144.7 L562.0,143.2 L560.2,143.2 L560.0,145.4 L559.0,148.3 L558.3,150.1 L558.4,151.5 L559.7,151.6 L560.6,153.4 L560.9,155.1 L562.0,156.3 L563.2,156.5 L564.3,157.6 L563.6,158.4 L562.3,158.6 L562.2,157.6 L560.5,156.7 L560.2,157.1 L559.4,156.3 L559.0,155.3 L558.0,154.2 L557.0,153.2 L556.7,154.4 L556.3,153.3 L556.5,152.1 L557.1,150.1 L558.1,148.1 L559.2,146.2 L558.4,144.4 L558.4,143.5 L558.2,142.3 L556.9,140.8 L556.4,139.8 L557.1,139.4 L557.8,137.6 L557.0,136.3 L555.7,134.9 L554.8,133.1 L555.6,132.7 L556.5,130.6 L557.9,130.5 L559.1,129.6 L560.2,129.2 L561.1,129.8 L561.2,131.0 L562.6,131.1 L562.1,133.2 L562.1,135.0 L564.2,133.8 L564.8,134.1 L566.0,134.1 L566.4,133.4 L567.9,133.5 L569.4,135.1 L569.6,137.1 L571.2,138.9 L571.1,140.6 L570.4,141.5 L568.6,141.2 L566.0,141.5 L564.7,143.2 L565.2,145.6Z\"},{\"name\":\"Tajikistan\",\"path\":\"M502.0,89.5 L501.3,90.1 L499.1,89.8 L498.9,90.9 L501.1,90.8 L503.6,91.4 L507.4,91.1 L507.9,93.0 L508.5,92.8 L509.7,93.2 L509.7,94.0 L510.0,95.2 L507.9,95.2 L506.5,95.0 L505.3,95.9 L504.4,96.1 L503.7,96.5 L502.9,95.9 L503.1,94.2 L502.5,94.1 L502.7,93.5 L501.6,93.0 L500.8,93.7 L500.5,94.5 L500.2,94.8 L499.0,94.8 L498.4,95.7 L497.7,95.3 L496.3,96.0 L495.7,95.7 L496.8,93.7 L496.4,92.2 L494.9,91.7 L495.4,90.8 L497.1,90.9 L498.0,89.8 L498.7,88.5 L501.3,88.1 L500.9,89.0 L501.2,89.6 L502.0,89.5Z\"},{\"name\":\"Turkmenistan\",\"path\":\"M482.4,98.7 L482.2,97.0 L480.8,96.9 L478.5,95.2 L476.9,95.0 L474.7,93.9 L473.2,93.8 L472.4,94.1 L471.0,94.1 L469.6,95.2 L467.8,95.6 L467.5,94.2 L467.8,92.1 L466.2,91.4 L466.7,90.0 L465.4,89.9 L465.8,88.2 L467.7,88.7 L469.5,88.1 L468.0,86.9 L467.4,85.8 L465.8,86.3 L465.6,87.7 L465.0,86.4 L465.9,85.8 L468.2,85.4 L469.5,85.9 L470.9,87.5 L471.9,87.4 L474.2,87.4 L473.9,86.3 L475.6,85.7 L477.3,84.5 L480.0,85.6 L480.2,87.1 L480.9,87.6 L483.1,87.5 L483.8,87.8 L484.7,89.9 L487.0,91.3 L488.3,92.2 L490.4,93.2 L493.1,94.1 L493.0,95.3 L492.4,95.2 L491.5,94.7 L491.2,95.4 L489.5,95.8 L489.1,97.4 L488.0,98.0 L486.4,98.3 L486.0,99.2 L484.5,99.5 L482.4,98.7Z\"},{\"name\":\"Timor-Leste\",\"path\":\"M609.9,187.8 L610.2,187.3 L611.9,186.9 L613.3,186.8 L613.9,186.5 L614.7,186.8 L613.9,187.3 L611.9,188.2 L610.2,188.8 L610.1,188.2 L609.9,187.8Z\"},{\"name\":\"Trinidad and Tobago\",\"path\":\"M236.6,148.5 L237.8,148.2 L238.2,148.3 L238.1,149.8 L236.5,150.0 L236.1,149.8 L236.7,149.3 L236.6,148.5Z\"},{\"name\":\"Tunisia\",\"path\":\"M379.0,109.4 L378.1,105.8 L376.9,105.0 L376.9,104.5 L375.2,103.3 L375.0,101.8 L376.3,100.7 L376.8,99.0 L376.4,97.1 L376.8,96.1 L379.0,95.3 L380.4,95.5 L380.4,96.6 L382.1,95.8 L382.2,96.2 L381.2,97.2 L381.2,98.1 L381.9,98.6 L381.6,100.3 L380.3,101.3 L380.7,102.4 L381.7,102.5 L382.2,103.4 L383.0,103.7 L382.9,105.3 L381.9,105.8 L381.3,106.5 L379.9,107.2 L380.1,108.1 L379.9,108.9 L379.0,109.4Z\"},{\"name\":\"Turkey\",\"path\":\"M433.8,87.3 L436.7,88.1 L439.0,87.8 L440.7,88.0 L443.1,86.9 L445.2,86.8 L447.2,87.8 L447.5,88.5 L447.3,89.5 L448.8,90.0 L449.6,90.6 L448.2,91.1 L448.8,93.4 L448.5,94.1 L449.5,95.7 L448.6,96.0 L447.9,95.5 L445.6,95.2 L444.7,95.5 L442.4,95.9 L441.3,95.8 L439.0,96.6 L437.4,96.6 L436.3,96.2 L434.1,96.8 L433.5,96.4 L433.4,97.5 L432.8,97.9 L432.3,98.4 L431.6,97.5 L432.3,96.7 L431.1,96.9 L429.4,96.4 L428.1,97.6 L425.0,97.8 L423.4,96.7 L421.2,96.6 L420.8,97.5 L419.4,97.7 L417.5,96.6 L415.3,96.7 L414.1,94.7 L412.6,93.6 L413.6,92.0 L412.3,91.1 L414.6,89.2 L417.6,89.1 L418.5,87.6 L422.3,87.8 L424.7,86.5 L427.0,86.0 L430.3,85.9 L433.8,87.3ZM414.4,88.6 L412.7,89.7 L412.1,88.8 L412.1,88.4 L412.6,88.1 L413.2,86.9 L412.2,86.3 L414.3,85.7 L416.0,86.0 L416.2,86.8 L418.0,87.4 L417.6,87.9 L415.2,88.0 L414.4,88.6Z\"},{\"name\":\"Taiwan\",\"path\":\"M603.6,121.2 L602.4,124.4 L601.5,126.1 L600.4,124.4 L600.2,122.9 L601.4,120.9 L603.0,119.4 L603.9,120.0 L603.6,121.2Z\"},{\"name\":\"Tanzania\",\"path\":\"M427.8,171.9 L428.1,172.1 L435.4,176.2 L435.5,177.4 L438.4,179.4 L437.5,181.8 L437.6,183.0 L438.9,183.7 L438.9,184.2 L438.4,185.4 L438.5,186.0 L438.4,187.0 L439.1,188.2 L439.9,190.2 L440.6,190.6 L439.0,191.8 L436.9,192.6 L435.7,192.5 L434.9,193.1 L433.6,193.2 L433.0,193.4 L430.6,192.9 L429.1,193.0 L428.6,190.3 L427.9,189.4 L427.5,188.8 L425.5,188.5 L424.4,187.9 L423.1,187.5 L422.3,187.2 L421.5,186.7 L420.4,184.2 L419.2,183.0 L418.8,181.9 L419.0,180.8 L418.7,179.0 L419.5,178.9 L420.2,178.2 L421.0,177.1 L421.5,176.7 L421.5,176.1 L421.1,175.6 L420.9,174.8 L421.5,174.6 L421.6,173.4 L420.8,172.3 L421.5,172.0 L423.7,172.1 L427.8,171.9Z\"},{\"name\":\"Uganda\",\"path\":\"M423.7,172.1 L421.5,172.0 L420.8,172.3 L419.6,172.9 L419.2,172.7 L419.2,171.2 L419.6,170.4 L419.8,168.8 L420.2,167.9 L420.9,166.8 L421.7,166.3 L422.3,165.6 L421.5,165.3 L421.7,163.0 L422.5,162.4 L423.8,162.9 L425.4,162.4 L426.8,162.4 L428.0,161.5 L429.0,162.9 L429.2,163.9 L430.1,166.2 L429.3,167.6 L428.4,169.0 L427.8,169.8 L427.8,171.9 L423.7,172.1Z\"},{\"name\":\"Ukraine\",\"path\":\"M423.6,65.8 L424.3,65.9 L424.8,65.4 L425.4,65.5 L427.5,65.3 L428.8,66.5 L428.3,66.9 L428.4,67.5 L430.0,67.6 L430.8,68.5 L430.7,68.8 L433.3,69.5 L434.8,69.2 L436.0,70.2 L437.2,70.1 L440.1,70.8 L440.2,71.4 L439.3,72.4 L439.8,73.5 L439.5,74.2 L437.5,74.3 L436.5,74.9 L436.4,75.8 L434.9,76.0 L433.5,76.6 L431.6,76.7 L429.9,77.5 L430.0,78.7 L431.0,79.2 L433.1,79.1 L432.7,79.8 L430.5,80.1 L427.8,81.3 L426.7,80.9 L427.1,79.9 L424.9,79.3 L425.3,79.0 L427.2,78.3 L426.6,77.8 L423.5,77.3 L423.4,76.6 L421.5,76.8 L420.8,77.9 L419.2,79.4 L418.3,79.1 L417.4,79.4 L416.5,79.0 L417.0,78.8 L417.3,78.1 L417.9,77.5 L417.7,77.1 L418.1,77.0 L418.3,77.2 L419.5,77.3 L420.0,77.2 L419.7,76.9 L419.8,76.7 L419.1,76.1 L418.8,75.3 L418.1,75.0 L418.2,74.3 L417.3,73.8 L416.5,73.7 L415.0,73.1 L413.7,73.3 L413.2,73.6 L412.4,73.6 L411.9,74.0 L410.4,74.2 L409.7,74.5 L408.8,74.0 L407.5,74.0 L406.3,73.8 L405.4,74.2 L405.3,73.7 L404.2,73.2 L404.6,72.3 L405.1,71.8 L405.6,71.9 L405.0,71.0 L406.9,69.4 L407.8,69.2 L408.1,68.6 L407.1,66.8 L408.0,66.8 L409.1,66.2 L410.7,66.2 L412.7,66.3 L414.9,66.8 L416.5,66.9 L417.2,67.1 L418.0,66.8 L418.5,67.3 L420.3,67.2 L421.1,67.4 L421.2,66.4 L421.9,65.9 L423.6,65.8Z\"},{\"name\":\"Uruguay\",\"path\":\"M244.7,230.4 L246.0,230.2 L248.1,231.8 L248.8,231.7 L250.9,233.0 L252.4,234.1 L253.6,235.5 L252.7,236.4 L253.3,237.5 L252.4,238.8 L250.1,239.9 L248.7,239.5 L247.6,239.7 L245.7,238.9 L244.4,238.9 L243.1,237.8 L243.3,236.5 L243.7,236.1 L243.7,234.1 L244.3,232.0 L244.7,230.4Z\"},{\"name\":\"United States\",\"path\":\"M48.9,131.8 L48.6,132.2 L48.1,131.9 L48.2,131.3 L47.9,130.6 L48.0,130.4 L48.3,130.0 L48.2,129.7 L48.3,129.5 L48.4,129.5 L49.2,129.8 L49.6,130.0 L49.9,130.3 L50.4,131.0 L50.3,131.1 L49.6,131.5 L48.9,131.8ZM47.8,128.7 L47.2,128.9 L46.8,128.4 L46.6,128.3 L46.6,128.1 L46.8,128.0 L47.5,128.2 L48.0,128.5 L47.8,128.7ZM46.5,127.6 L46.4,127.9 L45.3,127.8 L45.5,127.6 L46.5,127.6ZM44.7,127.4 L44.6,127.5 L44.4,127.4 L43.7,127.4 L43.5,126.9 L43.4,126.8 L43.9,126.6 L44.1,126.7 L44.7,127.4ZM41.3,126.0 L41.1,126.2 L40.4,125.9 L40.5,125.7 L40.8,125.5 L41.3,125.6 L41.3,126.0ZM170.4,71.2 L170.7,72.3 L171.3,72.7 L172.7,72.8 L174.8,73.1 L176.7,73.7 L178.3,73.5 L180.8,74.0 L181.5,74.0 L183.2,73.4 L185.1,74.1 L187.1,74.9 L188.7,75.6 L190.2,76.2 L190.4,76.7 L190.9,76.9 L190.8,77.1 L191.3,77.2 L191.7,77.0 L191.8,77.4 L192.2,77.8 L192.8,77.8 L193.1,78.0 L192.8,78.4 L194.9,79.3 L195.3,81.1 L195.7,82.9 L195.1,84.0 L194.2,85.1 L193.8,85.8 L193.7,86.0 L193.9,86.3 L194.6,86.6 L195.1,86.6 L197.4,85.6 L199.5,85.3 L202.1,84.3 L202.2,84.1 L202.0,83.5 L201.7,83.1 L202.6,82.7 L204.5,82.7 L206.4,82.7 L207.0,82.0 L207.2,81.8 L209.4,80.4 L210.3,80.0 L213.3,80.0 L217.0,80.0 L217.2,79.5 L217.8,79.4 L218.7,79.1 L219.4,78.2 L220.0,76.6 L221.5,75.1 L222.2,75.6 L223.5,75.3 L224.4,75.9 L224.4,78.6 L225.7,79.7 L226.1,80.4 L223.9,81.3 L221.9,82.0 L219.8,82.6 L218.7,83.8 L218.4,84.3 L218.3,85.3 L219.0,86.4 L219.8,86.4 L219.6,85.7 L220.2,86.2 L220.1,86.7 L218.7,87.0 L217.8,87.0 L216.3,87.4 L215.4,87.5 L214.2,87.6 L212.6,88.1 L215.5,87.8 L216.1,88.1 L213.3,88.7 L212.0,88.7 L212.1,88.5 L211.5,89.1 L212.1,89.1 L211.6,90.6 L210.2,92.1 L210.0,91.6 L209.6,91.5 L208.9,91.0 L209.4,92.1 L209.9,92.4 L209.9,93.2 L209.2,94.0 L208.1,95.6 L207.9,95.5 L208.6,94.1 L207.5,93.4 L207.3,91.7 L206.9,92.6 L207.3,93.8 L206.0,93.5 L207.4,94.2 L207.5,96.1 L208.1,96.2 L208.3,96.9 L208.5,98.9 L207.3,100.4 L205.2,101.0 L203.9,102.1 L202.9,102.3 L201.9,103.0 L201.6,103.7 L199.4,105.0 L198.3,105.9 L197.3,107.1 L197.0,108.5 L197.4,109.9 L198.0,111.6 L198.9,113.1 L198.9,113.9 L199.9,116.2 L199.8,117.6 L199.7,118.4 L199.2,119.6 L198.6,119.8 L197.7,119.6 L197.3,118.7 L196.6,118.3 L195.5,116.5 L194.6,115.0 L194.3,114.2 L194.7,112.9 L194.1,111.8 L192.6,110.1 L191.8,109.8 L189.8,110.7 L189.4,110.6 L188.5,109.7 L187.2,109.2 L184.9,109.5 L183.2,109.2 L181.6,109.4 L180.8,109.7 L181.2,110.2 L181.1,111.0 L181.6,111.4 L181.2,111.7 L180.4,111.4 L179.7,111.8 L178.2,111.7 L176.7,110.6 L175.0,110.9 L173.5,110.4 L172.3,110.6 L170.6,111.0 L168.8,112.5 L166.8,113.4 L165.7,114.3 L165.3,115.2 L165.2,116.6 L165.3,117.6 L165.7,118.3 L164.9,118.3 L163.5,117.9 L162.0,117.3 L161.4,116.3 L161.0,114.9 L159.8,113.8 L159.1,112.6 L158.1,111.2 L156.7,110.4 L155.0,110.5 L153.8,112.1 L152.1,111.5 L151.1,110.9 L150.6,109.8 L149.9,108.7 L148.7,107.8 L147.7,107.2 L147.0,106.5 L143.5,106.5 L143.5,107.3 L141.9,107.3 L138.0,107.3 L133.4,105.9 L130.4,104.9 L130.6,104.6 L128.0,104.8 L125.7,104.9 L125.4,103.9 L124.1,102.8 L123.2,102.5 L123.0,101.9 L121.8,101.8 L121.1,101.3 L119.3,101.1 L118.8,100.8 L118.5,99.7 L116.6,97.7 L114.9,94.9 L115.0,94.4 L114.1,93.8 L112.5,92.1 L112.3,90.5 L111.2,89.4 L111.6,87.7 L111.6,86.0 L110.9,84.5 L111.7,82.6 L112.0,80.8 L112.2,79.0 L111.8,76.3 L111.2,74.6 L110.6,73.6 L110.9,73.2 L113.8,73.9 L114.8,75.8 L115.3,75.3 L115.0,73.6 L114.3,72.0 L120.0,72.0 L125.9,72.0 L127.9,72.0 L134.0,72.0 L139.9,72.0 L145.9,72.0 L151.9,72.0 L158.7,72.0 L165.5,72.0 L169.7,72.0 L169.7,71.2 L170.4,71.2ZM54.0,55.8 L52.0,56.5 L51.0,56.0 L50.7,55.1 L52.5,54.4 L53.5,54.1 L54.9,54.2 L55.7,54.8 L54.0,55.8ZM28.8,50.2 L27.6,50.5 L26.3,50.1 L25.1,49.6 L27.1,49.2 L28.7,49.4 L28.8,50.2ZM16.5,42.4 L17.8,42.8 L19.0,42.6 L20.6,43.1 L22.6,43.4 L22.5,43.6 L20.9,44.0 L19.4,43.6 L18.7,43.2 L16.9,43.4 L16.4,43.2 L16.5,42.4ZM49.9,27.7 L51.3,28.6 L52.2,28.2 L55.6,28.3 L55.5,28.8 L58.5,29.1 L60.6,28.9 L64.8,29.6 L68.6,29.8 L70.2,30.0 L72.8,29.7 L75.9,30.3 L78.0,30.6 L78.0,30.6 L78.0,38.0 L78.0,49.4 L80.0,49.4 L81.9,50.0 L83.3,50.9 L85.1,52.2 L87.0,51.1 L89.0,50.4 L90.1,51.5 L91.5,52.3 L93.3,53.2 L94.5,54.6 L96.6,56.9 L100.0,58.2 L100.0,59.4 L98.9,60.4 L97.8,59.6 L96.1,59.0 L95.5,57.3 L92.9,55.6 L91.8,53.8 L89.9,53.6 L86.7,53.6 L84.4,53.0 L80.3,50.9 L78.3,50.5 L74.9,49.8 L72.1,50.0 L68.1,49.1 L65.8,48.2 L63.6,48.7 L64.0,50.0 L62.9,50.2 L60.5,50.6 L58.8,51.3 L56.6,51.7 L56.3,50.5 L57.2,48.5 L59.3,47.9 L58.8,47.4 L56.2,48.5 L54.8,49.9 L52.0,51.3 L53.4,52.3 L51.5,53.7 L49.4,54.5 L47.4,55.2 L46.9,56.0 L43.8,57.1 L43.1,58.0 L40.8,58.9 L39.4,58.7 L37.6,59.3 L35.5,60.0 L33.9,60.6 L30.4,61.2 L30.1,60.9 L32.3,59.9 L34.3,59.3 L36.4,58.2 L38.9,58.0 L39.9,57.2 L42.6,56.0 L43.1,55.6 L44.6,54.9 L44.9,53.3 L45.9,52.2 L43.6,52.8 L43.0,52.4 L41.9,53.2 L40.6,52.1 L40.0,52.9 L39.3,51.9 L37.3,52.7 L36.1,52.7 L35.9,51.5 L36.3,50.7 L35.0,50.0 L32.4,50.4 L30.7,49.5 L29.3,49.0 L29.3,47.9 L27.8,47.0 L28.5,45.9 L30.2,44.7 L30.9,43.7 L32.5,43.6 L33.9,43.9 L35.5,42.9 L36.9,43.1 L38.5,42.5 L38.1,41.6 L37.0,41.2 L38.4,40.4 L37.2,40.4 L35.1,40.9 L34.5,41.3 L32.9,40.9 L30.1,41.1 L27.1,40.6 L26.3,39.8 L23.8,38.7 L26.6,37.8 L31.1,36.8 L32.7,36.8 L32.4,37.8 L36.6,37.8 L35.0,36.5 L32.6,35.8 L31.1,34.8 L29.2,33.9 L26.5,33.3 L27.6,32.2 L31.1,32.2 L33.7,31.3 L34.1,30.3 L36.2,29.3 L38.1,29.1 L41.9,28.2 L43.8,28.4 L46.8,27.3 L49.9,27.7Z\"},{\"name\":\"Uzbekistan\",\"path\":\"M493.0,95.3 L493.1,94.1 L490.4,93.2 L488.3,92.2 L487.0,91.3 L484.7,89.9 L483.8,87.8 L483.1,87.5 L480.9,87.6 L480.2,87.1 L480.0,85.6 L477.3,84.5 L475.6,85.7 L473.9,86.3 L474.2,87.4 L471.9,87.4 L471.9,80.0 L477.0,78.8 L477.4,79.0 L480.5,80.4 L482.1,81.2 L484.0,83.0 L486.4,82.7 L489.8,82.5 L492.2,84.0 L492.0,86.0 L493.0,86.0 L493.4,87.7 L496.0,87.7 L496.5,88.7 L497.3,88.7 L498.1,87.2 L500.8,85.8 L501.9,85.5 L502.5,85.7 L500.8,87.0 L502.3,87.7 L503.7,87.2 L506.1,88.3 L503.5,89.7 L502.0,89.5 L501.2,89.6 L500.9,89.0 L501.3,88.1 L498.7,88.5 L498.0,89.8 L497.1,90.9 L495.4,90.8 L494.9,91.7 L496.4,92.2 L496.8,93.7 L495.7,95.7 L494.2,95.3 L493.0,95.3Z\"},{\"name\":\"Venezuela\",\"path\":\"M217.3,146.4 L217.3,146.9 L216.1,147.2 L216.8,148.1 L216.7,149.1 L215.9,150.3 L216.6,151.9 L217.5,151.7 L217.9,150.3 L217.3,149.6 L217.2,148.1 L219.7,147.2 L219.4,146.3 L220.1,145.7 L220.8,147.1 L222.2,147.1 L223.5,148.2 L223.6,148.9 L225.4,148.9 L227.5,148.7 L228.7,149.6 L230.2,149.8 L231.3,149.2 L231.4,148.7 L233.8,148.6 L236.2,148.6 L234.5,149.2 L235.2,150.1 L236.8,150.3 L238.3,151.2 L238.7,152.8 L239.7,152.8 L240.5,153.3 L238.9,154.4 L238.7,155.2 L239.4,155.9 L238.9,156.3 L237.7,156.6 L237.7,157.5 L237.2,158.1 L238.5,159.6 L238.8,160.2 L238.1,160.9 L235.8,161.7 L234.4,162.0 L233.8,162.5 L232.2,162.0 L230.7,161.7 L230.4,161.9 L231.3,162.4 L231.2,163.7 L231.5,165.0 L233.2,165.2 L233.3,165.6 L231.8,166.2 L231.6,167.0 L230.8,167.3 L229.3,167.8 L228.9,168.4 L227.3,168.6 L226.2,167.5 L225.6,165.5 L225.1,164.8 L224.4,164.4 L225.4,163.4 L225.3,162.9 L224.8,162.3 L224.4,161.0 L224.5,159.6 L225.0,158.9 L225.3,157.8 L224.6,157.5 L223.5,157.7 L222.0,157.6 L221.2,157.8 L219.8,156.1 L218.7,155.8 L216.1,156.0 L215.6,155.3 L215.1,155.2 L215.0,154.7 L215.3,154.0 L215.1,153.2 L214.7,152.7 L214.4,151.8 L213.4,151.7 L213.9,150.5 L214.2,149.1 L214.8,148.4 L215.5,147.8 L216.1,146.8 L217.3,146.4Z\"},{\"name\":\"Vietnam\",\"path\":\"M576.1,126.9 L573.4,128.6 L571.8,130.5 L571.3,131.9 L572.9,134.0 L574.7,136.6 L576.5,137.8 L577.8,139.4 L578.7,143.1 L578.4,146.7 L576.7,148.0 L574.4,149.3 L572.8,150.9 L570.3,152.8 L569.6,151.5 L570.2,150.2 L568.7,149.0 L570.4,148.2 L572.5,148.1 L571.6,146.9 L575.0,145.3 L575.2,142.9 L574.8,141.6 L575.1,139.6 L574.6,138.2 L573.1,136.8 L571.9,135.0 L570.2,132.7 L567.8,131.5 L568.4,130.8 L569.6,130.2 L568.9,128.5 L566.4,128.5 L565.5,126.6 L564.3,125.1 L565.4,124.6 L567.0,124.6 L569.0,124.4 L570.7,123.3 L571.6,124.0 L573.5,124.4 L573.1,125.6 L574.1,126.4 L576.1,126.9Z\"},{\"name\":\"Vanuatu\",\"path\":\"M695.7,202.9 L695.0,203.2 L694.4,202.3 L694.4,201.8 L695.7,202.9ZM694.2,199.9 L694.5,201.5 L694.0,201.2 L693.6,201.3 L693.3,200.8 L693.3,199.3 L694.2,199.9Z\"},{\"name\":\"Yemen\",\"path\":\"M466.2,136.7 L464.8,137.2 L464.4,138.1 L464.3,138.8 L462.3,139.6 L459.1,140.6 L457.4,142.0 L456.5,142.1 L455.9,142.0 L454.7,142.8 L453.4,143.2 L451.8,143.3 L451.3,143.4 L450.8,143.9 L450.3,144.1 L450.0,144.6 L449.0,144.6 L448.4,144.8 L447.0,144.7 L446.4,143.6 L446.5,142.5 L446.2,141.9 L445.8,140.4 L445.2,139.6 L445.6,139.5 L445.4,138.6 L445.6,138.2 L445.6,137.3 L446.4,136.7 L446.2,135.8 L446.8,134.8 L447.6,135.4 L448.1,135.2 L450.4,135.1 L450.8,135.3 L452.7,135.5 L453.5,135.4 L454.0,136.1 L454.9,135.8 L456.4,133.7 L458.2,132.8 L464.0,132.0 L465.6,135.3 L466.2,136.7Z\"},{\"name\":\"South Africa\",\"path\":\"M423.0,228.5 L422.7,228.8 L421.8,229.8 L421.2,230.8 L420.1,232.3 L417.9,234.3 L416.4,235.5 L414.9,236.5 L412.8,237.2 L411.8,237.3 L411.6,237.9 L410.3,237.6 L409.4,238.0 L407.2,237.6 L406.0,237.8 L405.1,237.7 L403.1,238.5 L401.4,238.8 L400.1,239.6 L399.2,239.6 L398.4,238.9 L397.7,238.9 L396.8,238.0 L396.8,238.3 L396.5,237.7 L396.5,236.6 L395.9,235.2 L396.5,234.9 L396.4,233.3 L395.1,231.5 L394.1,229.8 L394.1,229.8 L392.7,227.2 L393.6,226.2 L394.4,226.7 L394.8,227.6 L395.7,227.7 L396.9,228.1 L398.0,227.9 L399.8,226.9 L399.8,219.5 L400.3,219.8 L401.5,221.7 L401.3,223.0 L401.8,223.7 L403.2,223.5 L404.2,222.6 L405.2,222.0 L405.6,221.0 L406.6,220.5 L407.5,220.8 L408.4,221.3 L410.1,221.4 L411.3,221.0 L411.5,220.3 L411.9,219.4 L413.0,219.2 L413.6,218.5 L414.2,217.1 L416.0,215.7 L418.9,214.2 L419.7,214.2 L420.6,214.5 L421.3,214.3 L422.4,214.5 L423.3,217.3 L423.9,218.7 L423.5,221.0 L423.7,221.7 L422.7,221.3 L422.1,221.5 L421.9,222.0 L421.4,222.8 L421.4,223.5 L422.6,224.6 L423.7,224.4 L424.1,223.5 L425.7,223.5 L425.2,224.9 L424.9,226.6 L424.4,227.5 L423.0,228.5ZM418.0,227.9 L417.1,227.3 L416.1,227.7 L415.1,228.5 L414.0,229.8 L415.5,231.3 L416.2,231.1 L416.6,230.5 L417.7,230.1 L418.0,229.5 L418.7,228.5 L418.0,227.9Z\"},{\"name\":\"Zambia\",\"path\":\"M425.5,188.5 L426.5,189.4 L427.0,191.1 L426.6,191.6 L426.2,193.2 L426.6,194.9 L426.0,195.6 L425.4,197.4 L426.4,197.9 L420.4,199.6 L420.5,201.0 L419.0,201.3 L417.9,202.1 L417.7,202.8 L416.9,202.9 L415.2,204.6 L414.1,205.9 L413.4,205.9 L412.8,205.7 L410.5,205.5 L410.2,205.3 L410.2,205.2 L409.4,204.7 L408.1,204.6 L406.4,205.0 L405.1,203.8 L403.8,202.2 L403.9,195.8 L408.0,195.8 L407.9,195.1 L408.2,194.4 L407.8,193.4 L408.0,192.5 L407.8,191.9 L408.5,191.9 L408.6,192.5 L409.6,192.5 L410.8,192.7 L411.5,193.6 L413.1,193.8 L414.3,193.2 L414.8,194.3 L416.3,194.5 L417.0,195.4 L417.9,196.5 L419.4,196.5 L419.2,194.4 L418.7,194.7 L417.3,193.9 L416.7,193.6 L417.0,191.6 L417.3,189.2 L416.9,188.3 L417.5,187.1 L418.0,186.8 L420.7,186.5 L421.5,186.7 L422.3,187.2 L423.1,187.5 L424.4,187.9 L425.5,188.5Z\"},{\"name\":\"Zimbabwe\",\"path\":\"M422.4,214.5 L421.3,214.3 L420.6,214.5 L419.7,214.2 L418.9,214.2 L417.6,213.3 L416.0,213.0 L415.5,211.7 L415.4,211.0 L414.6,210.8 L412.3,208.6 L411.7,207.4 L411.3,207.1 L410.5,205.5 L412.8,205.7 L413.4,205.9 L414.1,205.9 L415.2,204.6 L416.9,202.9 L417.7,202.8 L417.9,202.1 L419.0,201.3 L420.5,201.0 L420.7,201.8 L422.3,201.7 L423.3,202.1 L423.7,202.6 L424.7,202.8 L425.7,203.4 L425.7,206.0 L425.3,207.3 L425.2,208.8 L425.5,209.4 L425.3,210.6 L425.0,210.8 L424.5,212.2 L422.4,214.5Z\"}]");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_19csu5k3qqlsy._.js.map