(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/newsletter.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Newsletter",
    ()=>Newsletter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$action$2d$link$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shared/action-link.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hook-form/dist/index.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$hookform$2f$resolvers$2f$zod$2f$dist$2f$zod$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@hookform/resolvers/zod/dist/zod.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$email$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z .email>");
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
const newsletterSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    firstName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, "Please enter your first name.").max(80, "Please use no more than 80 characters."),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$email$3e$__["z"].email("Please enter a valid email address.").max(254)
});
function Newsletter() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(37);
    if ($[0] !== "425ed46426c977de12f702a55e2dc7f62c9551b48bdd4336acb163dceb0381ed") {
        for(let $i = 0; $i < 37; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "425ed46426c977de12f702a55e2dc7f62c9551b48bdd4336acb163dceb0381ed";
    }
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = {
            resolver: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$hookform$2f$resolvers$2f$zod$2f$dist$2f$zod$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["zodResolver"])(newsletterSchema)
        };
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const { register, handleSubmit, formState: t1 } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useForm"])(t0);
    const { errors } = t1;
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "eyebrow",
            children: "STAY AHEAD OF THE CONVERSATION"
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 43,
            columnNumber: 10
        }, this);
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "unified-contact-copy",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: [
                        "Your next chapter",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                            fileName: "[project]/src/components/newsletter.tsx",
                            lineNumber: 50,
                            columnNumber: 73
                        }, this),
                        "deserves to be seen."
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/newsletter.tsx",
                    lineNumber: 50,
                    columnNumber: 52
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Tell us what you’re building, or join our newsletter for ideas on brands, communications and experiences."
                }, void 0, false, {
                    fileName: "[project]/src/components/newsletter.tsx",
                    lineNumber: 50,
                    columnNumber: 104
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$action$2d$link$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ActionLink"], {
                    href: "mailto:admin@enibrand.com",
                    variant: "yellow",
                    children: "Start a Conversation"
                }, void 0, false, {
                    fileName: "[project]/src/components/newsletter.tsx",
                    lineNumber: 50,
                    columnNumber: 216
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 50,
            columnNumber: 10
        }, this);
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    let t4;
    let t5;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            children: "Keep the ideas coming."
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 58,
            columnNumber: 10
        }, this);
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Practical thinking from EBA, delivered to your inbox."
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 59,
            columnNumber: 10
        }, this);
        $[4] = t4;
        $[5] = t5;
    } else {
        t4 = $[4];
        t5 = $[5];
    }
    let t6;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ({
            "Newsletter[handleSubmit()]": ()=>setStatus("Newsletter signup will be available when our email service is connected.")
        })["Newsletter[handleSubmit()]"];
        $[6] = t6;
    } else {
        t6 = $[6];
    }
    let t7;
    if ($[7] !== handleSubmit) {
        t7 = handleSubmit(t6);
        $[7] = handleSubmit;
        $[8] = t7;
    } else {
        t7 = $[8];
    }
    let t8;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            htmlFor: "newsletter-name",
            children: "FIRST NAME"
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 85,
            columnNumber: 10
        }, this);
        $[9] = t8;
    } else {
        t8 = $[9];
    }
    let t9;
    if ($[10] !== register) {
        t9 = register("firstName");
        $[10] = register;
        $[11] = t9;
    } else {
        t9 = $[11];
    }
    const t10 = Boolean(errors.firstName);
    const t11 = errors.firstName ? "name-error" : undefined;
    let t12;
    if ($[12] !== t10 || $[13] !== t11 || $[14] !== t9) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            id: "newsletter-name",
            ...t9,
            placeholder: "Your first name",
            required: true,
            autoComplete: "given-name",
            "aria-invalid": t10,
            "aria-describedby": t11
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 102,
            columnNumber: 11
        }, this);
        $[12] = t10;
        $[13] = t11;
        $[14] = t9;
        $[15] = t12;
    } else {
        t12 = $[15];
    }
    let t13;
    if ($[16] !== errors.firstName) {
        t13 = errors.firstName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "field-error",
            id: "name-error",
            role: "alert",
            children: errors.firstName.message
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 112,
            columnNumber: 31
        }, this);
        $[16] = errors.firstName;
        $[17] = t13;
    } else {
        t13 = $[17];
    }
    let t14;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "sr-only",
            htmlFor: "newsletter-email",
            children: "Email address"
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 120,
            columnNumber: 11
        }, this);
        $[18] = t14;
    } else {
        t14 = $[18];
    }
    let t15;
    if ($[19] !== register) {
        t15 = register("email");
        $[19] = register;
        $[20] = t15;
    } else {
        t15 = $[20];
    }
    const t16 = Boolean(errors.email);
    const t17 = errors.email ? "email-error" : undefined;
    let t18;
    if ($[21] !== t15 || $[22] !== t16 || $[23] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            id: "newsletter-email",
            ...t15,
            type: "email",
            placeholder: "Your email address",
            required: true,
            autoComplete: "email",
            "aria-invalid": t16,
            "aria-describedby": t17
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 137,
            columnNumber: 11
        }, this);
        $[21] = t15;
        $[22] = t16;
        $[23] = t17;
        $[24] = t18;
    } else {
        t18 = $[24];
    }
    let t19;
    if ($[25] !== errors.email) {
        t19 = errors.email && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "field-error",
            id: "email-error",
            role: "alert",
            children: errors.email.message
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 147,
            columnNumber: 27
        }, this);
        $[25] = errors.email;
        $[26] = t19;
    } else {
        t19 = $[26];
    }
    let t20;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "pill yellow",
            type: "submit",
            children: [
                "Join The Newsletter ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                    size: 14
                }, void 0, false, {
                    fileName: "[project]/src/components/newsletter.tsx",
                    lineNumber: 155,
                    columnNumber: 77
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 155,
            columnNumber: 11
        }, this);
        $[27] = t20;
    } else {
        t20 = $[27];
    }
    let t21;
    if ($[28] !== status) {
        t21 = status && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            role: "status",
            children: status
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 162,
            columnNumber: 21
        }, this);
        $[28] = status;
        $[29] = t21;
    } else {
        t21 = $[29];
    }
    let t22;
    if ($[30] !== t12 || $[31] !== t13 || $[32] !== t18 || $[33] !== t19 || $[34] !== t21 || $[35] !== t7) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "unified-contact",
            id: "contact",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "unified-contact-shell",
                children: [
                    t3,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "unified-contact-form",
                        children: [
                            t4,
                            t5,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                noValidate: true,
                                onSubmit: t7,
                                children: [
                                    t8,
                                    t12,
                                    t13,
                                    t14,
                                    t18,
                                    t19,
                                    t20,
                                    t21
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/newsletter.tsx",
                                lineNumber: 170,
                                columnNumber: 150
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/newsletter.tsx",
                        lineNumber: 170,
                        columnNumber: 104
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/newsletter.tsx",
                lineNumber: 170,
                columnNumber: 61
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/newsletter.tsx",
            lineNumber: 170,
            columnNumber: 11
        }, this);
        $[30] = t12;
        $[31] = t13;
        $[32] = t18;
        $[33] = t19;
        $[34] = t21;
        $[35] = t7;
        $[36] = t22;
    } else {
        t22 = $[36];
    }
    return t22;
}
_s(Newsletter, "3HWw9dBZEkNFYRULvRzbJokJptQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useForm"]
    ];
});
_c = Newsletter;
var _c;
__turbopack_context__.k.register(_c, "Newsletter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/shared/action-link.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ActionLink",
    ()=>ActionLink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
;
;
;
;
function ActionLink(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(18);
    if ($[0] !== "3f9860ed109b65854e70616285bc11971c8f862185c081713ed8e0bb663694bb") {
        for(let $i = 0; $i < 18; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "3f9860ed109b65854e70616285bc11971c8f862185c081713ed8e0bb663694bb";
    }
    let children;
    let props;
    let t1;
    let t2;
    let t3;
    let t4;
    if ($[1] !== t0) {
        ({ children, variant: t1, showArrow: t2, arrowSize: t3, className: t4, ...props } = t0);
        $[1] = t0;
        $[2] = children;
        $[3] = props;
        $[4] = t1;
        $[5] = t2;
        $[6] = t3;
        $[7] = t4;
    } else {
        children = $[2];
        props = $[3];
        t1 = $[4];
        t2 = $[5];
        t3 = $[6];
        t4 = $[7];
    }
    const variant = t1 === undefined ? "green" : t1;
    const showArrow = t2 === undefined ? true : t2;
    const arrowSize = t3 === undefined ? 16 : t3;
    const className = t4 === undefined ? "" : t4;
    const t5 = `pill ${variant} ${className}`;
    let t6;
    if ($[8] !== t5) {
        t6 = t5.trim();
        $[8] = t5;
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    let t7;
    if ($[10] !== arrowSize || $[11] !== showArrow) {
        t7 = showArrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
            size: arrowSize,
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/shared/action-link.tsx",
            lineNumber: 66,
            columnNumber: 23
        }, this);
        $[10] = arrowSize;
        $[11] = showArrow;
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] !== children || $[14] !== props || $[15] !== t6 || $[16] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            ...props,
            className: t6,
            children: [
                children,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shared/action-link.tsx",
            lineNumber: 75,
            columnNumber: 10
        }, this);
        $[13] = children;
        $[14] = props;
        $[15] = t6;
        $[16] = t7;
        $[17] = t8;
    } else {
        t8 = $[17];
    }
    return t8;
}
_c = ActionLink;
var _c;
__turbopack_context__.k.register(_c, "ActionLink");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/shared/brand-logo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BrandLogo",
    ()=>BrandLogo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
"use client";
;
;
let clickSound;
function BrandLogo({ className = "", onClick, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        ...props,
        href: "/#site-top",
        scroll: true,
        className: `logo ${className}`.trim(),
        "aria-label": "EBA home",
        onClick: (event)=>{
            onClick?.(event);
            if (event.defaultPrevented) return;
            clickSound ??= new Audio("/audio/eba-click.wav");
            clickSound.volume = 0.45;
            clickSound.currentTime = 0;
            void clickSound.play().catch(()=>{});
        },
        children: [
            "eba",
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "."
            }, void 0, false, {
                fileName: "[project]/src/components/shared/brand-logo.tsx",
                lineNumber: 19,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/shared/brand-logo.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
_c = BrandLogo;
var _c;
__turbopack_context__.k.register(_c, "BrandLogo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/shared/nav-dropdown.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NavDropdown",
    ()=>NavDropdown
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-client] (ecmascript) <export default as ChevronDown>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function NavDropdown(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(37);
    if ($[0] !== "3cc47f43d684b596291bfcee7ffeb7324de5074db3fa4c6dafe6b2ad6126447b") {
        for(let $i = 0; $i < 37; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "3cc47f43d684b596291bfcee7ffeb7324de5074db3fa4c6dafe6b2ad6126447b";
    }
    const { label, id, items, open, active, pathname, onToggle, onClose, onDismiss, href } = t0;
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    let t1;
    if ($[1] !== onDismiss) {
        t1 = ({
            "NavDropdown[<div>.onBlur]": (e)=>{
                if (!e.currentTarget.contains(e.relatedTarget)) {
                    onDismiss();
                }
            }
        })["NavDropdown[<div>.onBlur]"];
        $[1] = onDismiss;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== href || $[4] !== label || $[5] !== onClose || $[6] !== pathname) {
        t2 = href && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: href,
            onClick: onClose,
            "aria-current": pathname === href ? "page" : undefined,
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/shared/nav-dropdown.tsx",
            lineNumber: 44,
            columnNumber: 18
        }, this);
        $[3] = href;
        $[4] = label;
        $[5] = onClose;
        $[6] = pathname;
        $[7] = t2;
    } else {
        t2 = $[7];
    }
    let t3;
    if ($[8] !== href || $[9] !== label) {
        t3 = href ? `Browse ${label.toLowerCase()}` : undefined;
        $[8] = href;
        $[9] = label;
        $[10] = t3;
    } else {
        t3 = $[10];
    }
    const t4 = active ? "current-page" : "";
    const t5 = !href && label;
    const t6 = open ? "about-chevron is-open" : "about-chevron";
    let t7;
    if ($[11] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
            size: 15,
            className: t6
        }, void 0, false, {
            fileName: "[project]/src/components/shared/nav-dropdown.tsx",
            lineNumber: 67,
            columnNumber: 10
        }, this);
        $[11] = t6;
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] !== id || $[14] !== onToggle || $[15] !== open || $[16] !== t3 || $[17] !== t4 || $[18] !== t5 || $[19] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            "aria-label": t3,
            "aria-expanded": open,
            "aria-controls": id,
            className: t4,
            onClick: onToggle,
            children: [
                t5,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shared/nav-dropdown.tsx",
            lineNumber: 75,
            columnNumber: 10
        }, this);
        $[13] = id;
        $[14] = onToggle;
        $[15] = open;
        $[16] = t3;
        $[17] = t4;
        $[18] = t5;
        $[19] = t7;
        $[20] = t8;
    } else {
        t8 = $[20];
    }
    let t9;
    if ($[21] !== t2 || $[22] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "nav-dropdown-trigger",
            children: [
                t2,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shared/nav-dropdown.tsx",
            lineNumber: 89,
            columnNumber: 10
        }, this);
        $[21] = t2;
        $[22] = t8;
        $[23] = t9;
    } else {
        t9 = $[23];
    }
    let t10;
    if ($[24] !== id || $[25] !== items || $[26] !== onClose || $[27] !== open || $[28] !== pathname || $[29] !== reduce) {
        t10 = open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
            id: id,
            className: "about-dropdown service-nav-dropdown",
            initial: reduce ? false : {
                opacity: 0,
                y: 8
            },
            animate: {
                opacity: 1,
                y: 0
            },
            exit: {
                opacity: 0,
                y: 8
            },
            transition: {
                duration: 0.18
            },
            children: items.map({
                "NavDropdown[items.map()]": (item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: item.href,
                        onClick: onClose,
                        "aria-current": pathname === item.href ? "page" : undefined,
                        children: item.label
                    }, item.href, false, {
                        fileName: "[project]/src/components/shared/nav-dropdown.tsx",
                        lineNumber: 110,
                        columnNumber: 45
                    }, this)
            }["NavDropdown[items.map()]"])
        }, void 0, false, {
            fileName: "[project]/src/components/shared/nav-dropdown.tsx",
            lineNumber: 98,
            columnNumber: 19
        }, this);
        $[24] = id;
        $[25] = items;
        $[26] = onClose;
        $[27] = open;
        $[28] = pathname;
        $[29] = reduce;
        $[30] = t10;
    } else {
        t10 = $[30];
    }
    let t11;
    if ($[31] !== t10) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
            children: t10
        }, void 0, false, {
            fileName: "[project]/src/components/shared/nav-dropdown.tsx",
            lineNumber: 124,
            columnNumber: 11
        }, this);
        $[31] = t10;
        $[32] = t11;
    } else {
        t11 = $[32];
    }
    let t12;
    if ($[33] !== t1 || $[34] !== t11 || $[35] !== t9) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "about-menu services-nav-menu",
            onBlur: t1,
            children: [
                t9,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shared/nav-dropdown.tsx",
            lineNumber: 132,
            columnNumber: 11
        }, this);
        $[33] = t1;
        $[34] = t11;
        $[35] = t9;
        $[36] = t12;
    } else {
        t12 = $[36];
    }
    return t12;
}
_s(NavDropdown, "VqoxUmuj54Zl2QZdC/zIZVdX+nY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = NavDropdown;
var _c;
__turbopack_context__.k.register(_c, "NavDropdown");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/shop/loud-announcement-popup.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LoudAnnouncementPopup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Title$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Title>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Description$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Description>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Portal$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Portal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Content$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Content>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Close$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Close>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Root$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Root>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const storageKey = "eba-loud-announcement-dismissals";
const maxDismissals = 2;
function LoudAnnouncementPopup() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(17);
    if ($[0] !== "e39a44f0370a4101fec2b917685766b8524508b3b710bf657cceb5ee5f7bc20b") {
        for(let $i = 0; $i < 17; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "e39a44f0370a4101fec2b917685766b8524508b3b710bf657cceb5ee5f7bc20b";
    }
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dismissals = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /^\/(shop|editorial)(\/|$)/;
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] !== pathname) {
        t1 = t0.test(pathname);
        $[2] = pathname;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const excluded = t1;
    let t2;
    let t3;
    if ($[4] !== excluded || $[5] !== open) {
        t2 = ({
            "LoudAnnouncementPopup[useEffect()]": ()=>{
                if (excluded || open) {
                    return;
                }
                try {
                    const saved = Number(sessionStorage.getItem(storageKey));
                    if (Number.isFinite(saved)) {
                        dismissals.current = Math.max(dismissals.current, saved);
                    }
                } catch  {}
                if (dismissals.current >= maxDismissals) {
                    return;
                }
                const timer = window.setTimeout({
                    "LoudAnnouncementPopup[useEffect() > window.setTimeout()]": ()=>setOpen(true)
                }["LoudAnnouncementPopup[useEffect() > window.setTimeout()]"], 8000);
                return ()=>window.clearTimeout(timer);
            }
        })["LoudAnnouncementPopup[useEffect()]"];
        t3 = [
            excluded,
            open
        ];
        $[4] = excluded;
        $[5] = open;
        $[6] = t2;
        $[7] = t3;
    } else {
        t2 = $[6];
        t3 = $[7];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    let t4;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = function dismiss() {
            dismissals.current = dismissals.current + 1;
            try {
                sessionStorage.setItem(storageKey, String(dismissals.current));
            } catch  {}
            setOpen(false);
        };
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const dismiss = t4;
    const t5 = open && !excluded;
    let t6;
    if ($[9] !== open) {
        t6 = ({
            "LoudAnnouncementPopup[<Dialog.Root>.onOpenChange]": (nextOpen)=>{
                if (!nextOpen && open) {
                    dismiss();
                }
            }
        })["LoudAnnouncementPopup[<Dialog.Root>.onOpenChange]"];
        $[9] = open;
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    let t7;
    let t8;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Title$3e$__["Dialog"].Title, {
            className: "sr-only",
            children: "Sing with Loud 2.0"
        }, void 0, false, {
            fileName: "[project]/src/components/shop/loud-announcement-popup.tsx",
            lineNumber: 103,
            columnNumber: 10
        }, this);
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Description$3e$__["Dialog"].Description, {
            id: "loud-announcement-description",
            className: "sr-only",
            children: "Sing with Loud 2.0 this December 2026."
        }, void 0, false, {
            fileName: "[project]/src/components/shop/loud-announcement-popup.tsx",
            lineNumber: 104,
            columnNumber: 10
        }, this);
        $[11] = t7;
        $[12] = t8;
    } else {
        t7 = $[11];
        t8 = $[12];
    }
    let t9;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Portal$3e$__["Dialog"].Portal, {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Content$3e$__["Dialog"].Content, {
                className: "loud-announcement-popup",
                "aria-describedby": "loud-announcement-description",
                children: [
                    t7,
                    t8,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Close$3e$__["Dialog"].Close, {
                        className: "loud-announcement-close",
                        "aria-label": "Close announcement popup",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Close"
                            }, void 0, false, {
                                fileName: "[project]/src/components/shop/loud-announcement-popup.tsx",
                                lineNumber: 113,
                                columnNumber: 222
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                size: 17,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/shop/loud-announcement-popup.tsx",
                                lineNumber: 113,
                                columnNumber: 240
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/shop/loud-announcement-popup.tsx",
                        lineNumber: 113,
                        columnNumber: 134
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "loud-announcement-image",
                        src: "/images/shop/loud-december-2026.png",
                        alt: "Sing with Loud 2.0 \u2014 This December 2026",
                        width: 932,
                        height: 1024
                    }, void 0, false, {
                        fileName: "[project]/src/components/shop/loud-announcement-popup.tsx",
                        lineNumber: 113,
                        columnNumber: 289
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/shop/loud-announcement-popup.tsx",
                lineNumber: 113,
                columnNumber: 25
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/shop/loud-announcement-popup.tsx",
            lineNumber: 113,
            columnNumber: 10
        }, this);
        $[13] = t9;
    } else {
        t9 = $[13];
    }
    let t10;
    if ($[14] !== t5 || $[15] !== t6) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Root$3e$__["Dialog"].Root, {
            modal: false,
            open: t5,
            onOpenChange: t6,
            children: t9
        }, void 0, false, {
            fileName: "[project]/src/components/shop/loud-announcement-popup.tsx",
            lineNumber: 120,
            columnNumber: 11
        }, this);
        $[14] = t5;
        $[15] = t6;
        $[16] = t10;
    } else {
        t10 = $[16];
    }
    return t10;
}
_s(LoudAnnouncementPopup, "lgLPVyvquO0CzuEtGdVS9ihPP1g=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = LoudAnnouncementPopup;
var _c;
__turbopack_context__.k.register(_c, "LoudAnnouncementPopup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/shop/merch-popup.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MerchPopup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Title$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Title>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Description$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Description>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Close$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Close>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Portal$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Portal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Content$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Content>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Root$3e$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript) <export * as Dialog .Root>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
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
const storageKey = "eba-merch-popup-views";
const maxDismissals = 2;
function MerchPopup() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(19);
    if ($[0] !== "35bbc0e47003829429ad5791ab4ac0d93e99c31a18b58533b0edd2bd3b8fb813") {
        for(let $i = 0; $i < 19; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "35bbc0e47003829429ad5791ab4ac0d93e99c31a18b58533b0edd2bd3b8fb813";
    }
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dismissals = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /^\/(shop|editorial)(\/|$)/;
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] !== pathname) {
        t1 = t0.test(pathname);
        $[2] = pathname;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const excluded = t1;
    let t2;
    let t3;
    if ($[4] !== excluded || $[5] !== open) {
        t2 = ({
            "MerchPopup[useEffect()]": ()=>{
                if (excluded || open) {
                    return;
                }
                try {
                    const saved = Number(sessionStorage.getItem(storageKey));
                    if (Number.isFinite(saved)) {
                        dismissals.current = Math.max(dismissals.current, saved);
                    }
                } catch  {}
                if (dismissals.current >= maxDismissals) {
                    return;
                }
                const timer = window.setTimeout({
                    "MerchPopup[useEffect() > window.setTimeout()]": ()=>{
                        setOpen(true);
                    }
                }["MerchPopup[useEffect() > window.setTimeout()]"], 2500);
                return ()=>window.clearTimeout(timer);
            }
        })["MerchPopup[useEffect()]"];
        t3 = [
            excluded,
            open
        ];
        $[4] = excluded;
        $[5] = open;
        $[6] = t2;
        $[7] = t3;
    } else {
        t2 = $[6];
        t3 = $[7];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    let t4;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = function explore() {
            setOpen(false);
        };
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const explore = t4;
    let t5;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = function dismiss() {
            dismissals.current = dismissals.current + 1;
            try {
                sessionStorage.setItem(storageKey, String(dismissals.current));
            } catch  {}
            setOpen(false);
        };
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    const dismiss = t5;
    const t6 = open && !excluded;
    let t7;
    if ($[10] !== open) {
        t7 = ({
            "MerchPopup[<Dialog.Root>.onOpenChange]": (nextOpen)=>{
                if (!nextOpen && open) {
                    dismiss();
                }
            }
        })["MerchPopup[<Dialog.Root>.onOpenChange]"];
        $[10] = open;
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    let t8;
    let t9;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Title$3e$__["Dialog"].Title, {
            className: "sr-only",
            children: "Get your EBA merch"
        }, void 0, false, {
            fileName: "[project]/src/components/shop/merch-popup.tsx",
            lineNumber: 116,
            columnNumber: 10
        }, this);
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Description$3e$__["Dialog"].Description, {
            id: "merch-popup-description",
            className: "sr-only",
            children: "Wear the culture. Explore EBA clothing, cups and accessories in our company shop."
        }, void 0, false, {
            fileName: "[project]/src/components/shop/merch-popup.tsx",
            lineNumber: 117,
            columnNumber: 10
        }, this);
        $[12] = t8;
        $[13] = t9;
    } else {
        t8 = $[12];
        t9 = $[13];
    }
    let t10;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Close$3e$__["Dialog"].Close, {
            className: "merch-popup-close",
            "aria-label": "Exit merchandise popup",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                size: 18,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/shop/merch-popup.tsx",
                lineNumber: 126,
                columnNumber: 91
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/shop/merch-popup.tsx",
            lineNumber: 126,
            columnNumber: 11
        }, this);
        $[14] = t10;
    } else {
        t10 = $[14];
    }
    let t11;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Portal$3e$__["Dialog"].Portal, {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Content$3e$__["Dialog"].Content, {
                className: "merch-popup",
                "aria-describedby": "merch-popup-description",
                children: [
                    t8,
                    t9,
                    t10,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/shop",
                        onClick: explore,
                        className: "merch-popup-art",
                        "aria-label": "Shop now \u2014 explore the EBA company shop",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/images/shop/merch-popup.webp",
                            alt: "Get your EBA merch. EBA hoodies, T-shirts, caps, bags, cups and accessories. Shop now.",
                            width: 1536,
                            height: 1024
                        }, void 0, false, {
                            fileName: "[project]/src/components/shop/merch-popup.tsx",
                            lineNumber: 133,
                            columnNumber: 247
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/shop/merch-popup.tsx",
                        lineNumber: 133,
                        columnNumber: 122
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/shop/merch-popup.tsx",
                lineNumber: 133,
                columnNumber: 26
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/shop/merch-popup.tsx",
            lineNumber: 133,
            columnNumber: 11
        }, this);
        $[15] = t11;
    } else {
        t11 = $[15];
    }
    let t12;
    if ($[16] !== t6 || $[17] !== t7) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Dialog__$2e$Root$3e$__["Dialog"].Root, {
            modal: false,
            open: t6,
            onOpenChange: t7,
            children: t11
        }, void 0, false, {
            fileName: "[project]/src/components/shop/merch-popup.tsx",
            lineNumber: 140,
            columnNumber: 11
        }, this);
        $[16] = t6;
        $[17] = t7;
        $[18] = t12;
    } else {
        t12 = $[18];
    }
    return t12;
}
_s(MerchPopup, "lgLPVyvquO0CzuEtGdVS9ihPP1g=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = MerchPopup;
var _c;
__turbopack_context__.k.register(_c, "MerchPopup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/site-header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SiteHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$nav$2d$dropdown$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shared/nav-dropdown.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$service$2d$offerings$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/service-offerings.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$brand$2d$logo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shared/brand-logo.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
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
function SiteHeader() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(68);
    if ($[0] !== "e61edd4eff873f716a3b1c2e1d3a86f692262cde8417c2ffe68caf41ee9ff69a") {
        for(let $i = 0; $i < 68; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "e61edd4eff873f716a3b1c2e1d3a86f692262cde8417c2ffe68caf41ee9ff69a";
    }
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [aboutOpen, setAboutOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [servicesOpen, setServicesOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hash, setHash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const headerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = ({
            "SiteHeader[useEffect()]": ()=>{
                const syncHash = {
                    "SiteHeader[useEffect() > syncHash]": ()=>setHash(window.location.hash)
                }["SiteHeader[useEffect() > syncHash]"];
                syncHash();
                window.addEventListener("hashchange", syncHash);
                window.addEventListener("popstate", syncHash);
                return ()=>{
                    window.removeEventListener("hashchange", syncHash);
                    window.removeEventListener("popstate", syncHash);
                };
            }
        })["SiteHeader[useEffect()]"];
        t1 = [];
        $[1] = t0;
        $[2] = t1;
    } else {
        t0 = $[1];
        t1 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t0, t1);
    let t2;
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = ({
            "SiteHeader[useEffect()]": ()=>{
                const outside = {
                    "SiteHeader[useEffect() > outside]": (event)=>{
                        if (!headerRef.current?.contains(event.target)) {
                            setAboutOpen(false);
                            setServicesOpen(false);
                            setOpen(false);
                        }
                    }
                }["SiteHeader[useEffect() > outside]"];
                const escape = {
                    "SiteHeader[useEffect() > escape]": (event_0)=>{
                        if (event_0.key === "Escape") {
                            setAboutOpen(false);
                            setServicesOpen(false);
                            setOpen(false);
                        }
                    }
                }["SiteHeader[useEffect() > escape]"];
                document.addEventListener("pointerdown", outside);
                document.addEventListener("keydown", escape);
                return ()=>{
                    document.removeEventListener("pointerdown", outside);
                    document.removeEventListener("keydown", escape);
                };
            }
        })["SiteHeader[useEffect()]"];
        t3 = [];
        $[3] = t2;
        $[4] = t3;
    } else {
        t2 = $[3];
        t3 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    let t4;
    if ($[5] !== aboutOpen || $[6] !== hash || $[7] !== pathname) {
        t4 = aboutOpen || pathname === "/about" || pathname.startsWith("/about/") ? "About Us" : pathname === "/services" || pathname.startsWith("/services/") ? "Services" : pathname === "/shop" || pathname.startsWith("/shop/") ? "Shop" : pathname === "/stories" || pathname.startsWith("/stories/") ? "Stories" : pathname === "/events" || pathname.startsWith("/events/") ? "Event" : pathname === "/case-studies" || pathname.startsWith("/case-studies/") ? "Case Studies" : pathname === "/" ? ({
            "#services": "Services",
            "#sectors": "Case Studies",
            "#founder": "Stories"
        })[hash] ?? "Home" : undefined;
        $[5] = aboutOpen;
        $[6] = hash;
        $[7] = pathname;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const activeItem = t4;
    let t5;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = ({
            "SiteHeader[close]": ()=>{
                setOpen(false);
                setAboutOpen(false);
                setServicesOpen(false);
            }
        })["SiteHeader[close]"];
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    const close = t5;
    let t6;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$brand$2d$logo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandLogo"], {
            onClick: close
        }, void 0, false, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 122,
            columnNumber: 10
        }, this);
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    const t7 = open ? "nav open" : "nav";
    let t8;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = ({
            "SiteHeader[<Link>.onClick]": ()=>{
                setHash("");
                close();
            }
        })["SiteHeader[<Link>.onClick]"];
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    const t9 = activeItem === "Home" ? "page" : undefined;
    let t10;
    if ($[12] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/",
            onClick: t8,
            "aria-current": t9,
            children: "Home"
        }, void 0, false, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 143,
            columnNumber: 11
        }, this);
        $[12] = t9;
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    let t11;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = ({
            "SiteHeader[<div>.onBlur]": (e)=>{
                if (!e.currentTarget.contains(e.relatedTarget)) {
                    setAboutOpen(false);
                }
            }
        })["SiteHeader[<div>.onBlur]"];
        $[14] = t11;
    } else {
        t11 = $[14];
    }
    const t12 = activeItem === "About Us" ? "current-page" : "";
    let t13;
    if ($[15] !== aboutOpen) {
        t13 = ({
            "SiteHeader[<button>.onClick]": ()=>{
                setServicesOpen(false);
                setAboutOpen(!aboutOpen);
            }
        })["SiteHeader[<button>.onClick]"];
        $[15] = aboutOpen;
        $[16] = t13;
    } else {
        t13 = $[16];
    }
    const t14 = aboutOpen ? "about-chevron is-open" : "about-chevron";
    let t15;
    if ($[17] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
            size: 15,
            strokeWidth: 1.6,
            "aria-hidden": "true",
            className: t14
        }, void 0, false, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 179,
            columnNumber: 11
        }, this);
        $[17] = t14;
        $[18] = t15;
    } else {
        t15 = $[18];
    }
    let t16;
    if ($[19] !== aboutOpen || $[20] !== t12 || $[21] !== t13 || $[22] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            "aria-expanded": aboutOpen,
            "aria-controls": "about-dropdown",
            className: t12,
            onClick: t13,
            children: [
                "About Us ",
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 187,
            columnNumber: 11
        }, this);
        $[19] = aboutOpen;
        $[20] = t12;
        $[21] = t13;
        $[22] = t15;
        $[23] = t16;
    } else {
        t16 = $[23];
    }
    let t17;
    if ($[24] !== aboutOpen || $[25] !== pathname || $[26] !== reduce) {
        t17 = aboutOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
            className: "about-dropdown",
            id: "about-dropdown",
            initial: reduce ? false : {
                opacity: 0,
                y: 6
            },
            animate: {
                opacity: 1,
                y: 0
            },
            exit: {
                opacity: 0,
                y: 6
            },
            transition: {
                duration: reduce ? 0 : 0.16
            },
            children: [
                [
                    "Our Story",
                    "/about/our-story"
                ],
                [
                    "Meet the Founder",
                    "/about/meet-the-founder"
                ],
                [
                    "FAQs",
                    "/about/faqs"
                ]
            ].map({
                "SiteHeader[(anonymous)()]": (t18)=>{
                    const [name, href] = t18;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: href,
                        onClick: close,
                        "aria-current": pathname === href ? "page" : undefined,
                        children: name
                    }, href, false, {
                        fileName: "[project]/src/components/site-header.tsx",
                        lineNumber: 212,
                        columnNumber: 18
                    }, this);
                }
            }["SiteHeader[(anonymous)()]"])
        }, "about-menu", false, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 198,
            columnNumber: 24
        }, this);
        $[24] = aboutOpen;
        $[25] = pathname;
        $[26] = reduce;
        $[27] = t17;
    } else {
        t17 = $[27];
    }
    let t18;
    if ($[28] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
            children: t17
        }, void 0, false, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 224,
            columnNumber: 11
        }, this);
        $[28] = t17;
        $[29] = t18;
    } else {
        t18 = $[29];
    }
    let t19;
    if ($[30] !== t16 || $[31] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "about-menu",
            onBlur: t11,
            children: [
                t16,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 232,
            columnNumber: 11
        }, this);
        $[30] = t16;
        $[31] = t18;
        $[32] = t19;
    } else {
        t19 = $[32];
    }
    const t20 = activeItem === "Services";
    let t21;
    if ($[33] !== servicesOpen) {
        t21 = ({
            "SiteHeader[<NavDropdown>.onToggle]": ()=>{
                setAboutOpen(false);
                setServicesOpen(!servicesOpen);
            }
        })["SiteHeader[<NavDropdown>.onToggle]"];
        $[33] = servicesOpen;
        $[34] = t21;
    } else {
        t21 = $[34];
    }
    let t22;
    let t23;
    if ($[35] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = ({
            "SiteHeader[<NavDropdown>.onDismiss]": ()=>setServicesOpen(false)
        })["SiteHeader[<NavDropdown>.onDismiss]"];
        t23 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$service$2d$offerings$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["navigationServiceOfferings"].map(_SiteHeaderNavigationServiceOfferingsMap);
        $[35] = t22;
        $[36] = t23;
    } else {
        t22 = $[35];
        t23 = $[36];
    }
    let t24;
    if ($[37] !== pathname || $[38] !== servicesOpen || $[39] !== t20 || $[40] !== t21) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shared$2f$nav$2d$dropdown$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NavDropdown"], {
            label: "Our Services",
            href: "/services",
            id: "services-dropdown",
            open: servicesOpen,
            active: t20,
            pathname: pathname,
            onToggle: t21,
            onClose: close,
            onDismiss: t22,
            items: t23
        }, void 0, false, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 268,
            columnNumber: 11
        }, this);
        $[37] = pathname;
        $[38] = servicesOpen;
        $[39] = t20;
        $[40] = t21;
        $[41] = t24;
    } else {
        t24 = $[41];
    }
    let t25;
    if ($[42] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = [
            [
                "Event",
                "/events"
            ],
            [
                "Case Studies",
                "/case-studies"
            ],
            [
                "Stories",
                "/stories"
            ],
            [
                "Shop",
                "/shop"
            ]
        ];
        $[42] = t25;
    } else {
        t25 = $[42];
    }
    let t26;
    if ($[43] !== activeItem) {
        t26 = t25.map({
            "SiteHeader[(anonymous)()]": (t27)=>{
                const [name_0, href_0] = t27;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: href_0,
                    className: name_0 === "Shop" ? "nav-shop" : undefined,
                    onClick: {
                        "SiteHeader[(anonymous)() > <Link>.onClick]": ()=>{
                            setHash(href_0.includes("#") ? `#${href_0.split("#")[1]}` : "");
                            close();
                        }
                    }["SiteHeader[(anonymous)() > <Link>.onClick]"],
                    "aria-current": activeItem === name_0 ? "page" : undefined,
                    children: [
                        name_0 === "Shop" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                            size: 15,
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/site-header.tsx",
                            lineNumber: 294,
                            columnNumber: 138
                        }, this),
                        name_0
                    ]
                }, name_0, true, {
                    fileName: "[project]/src/components/site-header.tsx",
                    lineNumber: 289,
                    columnNumber: 16
                }, this);
            }
        }["SiteHeader[(anonymous)()]"]);
        $[43] = activeItem;
        $[44] = t26;
    } else {
        t26 = $[44];
    }
    let t27;
    if ($[45] === Symbol.for("react.memo_cache_sentinel")) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/get-in-touch",
            className: "mobile-nav-contact",
            onClick: close,
            children: [
                "Get in Touch ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                    size: 15
                }, void 0, false, {
                    fileName: "[project]/src/components/site-header.tsx",
                    lineNumber: 304,
                    columnNumber: 98
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 304,
            columnNumber: 11
        }, this);
        $[45] = t27;
    } else {
        t27 = $[45];
    }
    let t28;
    if ($[46] !== t10 || $[47] !== t19 || $[48] !== t24 || $[49] !== t26 || $[50] !== t7) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            "aria-label": "Main navigation",
            className: t7,
            children: [
                t10,
                t19,
                t24,
                t26,
                t27
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 311,
            columnNumber: 11
        }, this);
        $[46] = t10;
        $[47] = t19;
        $[48] = t24;
        $[49] = t26;
        $[50] = t7;
        $[51] = t28;
    } else {
        t28 = $[51];
    }
    const t29 = activeItem === "Shop" ? "page" : undefined;
    let t30;
    if ($[52] === Symbol.for("react.memo_cache_sentinel")) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
            size: 15,
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 324,
            columnNumber: 11
        }, this);
        $[52] = t30;
    } else {
        t30 = $[52];
    }
    let t31;
    if ($[53] !== t29) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/shop",
            className: "mobile-nav-shop",
            onClick: close,
            "aria-current": t29,
            children: [
                t30,
                "Shop"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 331,
            columnNumber: 11
        }, this);
        $[53] = t29;
        $[54] = t31;
    } else {
        t31 = $[54];
    }
    let t32;
    if ($[55] === Symbol.for("react.memo_cache_sentinel")) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/get-in-touch",
            className: "nav-contact",
            onClick: close,
            children: [
                "Get in Touch ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                    size: 13
                }, void 0, false, {
                    fileName: "[project]/src/components/site-header.tsx",
                    lineNumber: 339,
                    columnNumber: 91
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 339,
            columnNumber: 11
        }, this);
        $[55] = t32;
    } else {
        t32 = $[55];
    }
    const t33 = open ? "Close menu" : "Open menu";
    let t34;
    let t35;
    if ($[56] !== open) {
        t34 = ({
            "SiteHeader[<button>.onClick]": ()=>setOpen(!open)
        })["SiteHeader[<button>.onClick]"];
        t35 = open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 351,
            columnNumber: 18
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {}, void 0, false, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 351,
            columnNumber: 26
        }, this);
        $[56] = open;
        $[57] = t34;
        $[58] = t35;
    } else {
        t34 = $[57];
        t35 = $[58];
    }
    let t36;
    if ($[59] !== open || $[60] !== t33 || $[61] !== t34 || $[62] !== t35) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "mobile-menu",
            "aria-label": t33,
            "aria-expanded": open,
            onClick: t34,
            children: t35
        }, void 0, false, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 361,
            columnNumber: 11
        }, this);
        $[59] = open;
        $[60] = t33;
        $[61] = t34;
        $[62] = t35;
        $[63] = t36;
    } else {
        t36 = $[63];
    }
    let t37;
    if ($[64] !== t28 || $[65] !== t31 || $[66] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
            ref: headerRef,
            className: "site-header",
            children: [
                t6,
                t28,
                t31,
                t32,
                t36
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/site-header.tsx",
            lineNumber: 372,
            columnNumber: 11
        }, this);
        $[64] = t28;
        $[65] = t31;
        $[66] = t36;
        $[67] = t37;
    } else {
        t37 = $[67];
    }
    return t37;
}
_s(SiteHeader, "mx8okOnoKGGhBXwlotYXX4Dr71I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = SiteHeader;
function _SiteHeaderNavigationServiceOfferingsMap(service) {
    return {
        label: service.title,
        href: `/services/${service.slug}`
    };
}
var _c;
__turbopack_context__.k.register(_c, "SiteHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/service-offerings.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "allServiceOfferings",
    ()=>allServiceOfferings,
    "navigationServiceOfferings",
    ()=>navigationServiceOfferings,
    "serviceOfferings",
    ()=>serviceOfferings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/services.ts [app-client] (ecmascript)");
;
const serviceNarratives = {
    "brand-and-reputation": {
        workLead: "Define what you stand for, how you are understood and the reputation you want to build.",
        work: [
            "Your brand is what people say about you when you're not in the room. Most organisations leave that to chance. At EBA, we help you take that narrative back: deciding what you want to be known for, making sure it shows up consistently, and protecting the trust you earn along the way.",
            "We help brands define who they are, what they stand for and how they are perceived, creating a strong foundation for meaningful visibility.",
            "Whether you're launching, repositioning or recovering from a difficult moment, we give your brand a clear centre and a legacy reputation that can hold up, even under pressure."
        ],
        approach: [
            "A strong brand begins with a clear position. We connect your purpose, your audience and your business ambitions into a consistent story that can guide every decision and communication.",
            "We start by listening to your leadership, your audiences and the market you operate in. Then we sharpen what makes you distinct, shape it into language and identity people can recognise, and build a plan for protecting your reputation as the conversation around you changes. Everything we create is designed to be used, so your team can apply it long after we've handed it over."
        ],
        items: [
            [
                "Brand positioning",
                "Define your place in the market and the value that makes your brand relevant."
            ],
            [
                "Messaging & identity",
                "Create a clear voice, narrative and identity that work together across touchpoints."
            ],
            [
                "Reputation strategy",
                "Plan how your organisation builds credibility and responds when the conversation changes."
            ],
            [
                "Brand architecture",
                "Organise your brands, products and offers into a structure that is easy to understand and grow."
            ],
            [
                "Leadership & personal brand",
                "Build the public presence of your founder, executives and spokespeople so they strengthen the organisation they represent."
            ],
            [
                "Crisis & issues readiness",
                "Prepare holding statements, response protocols and spokesperson guidance before you need them."
            ],
            [
                "Brand guidelines & rollout",
                "Turn your strategy into practical tools and a launch plan your team can use from day one."
            ]
        ],
        outcome: "A shared brand foundation: positioning, key messages and a practical direction for how you show up."
    },
    "pr-and-strategic-communications": {
        workLead: "Build trust through considered narratives, media relationships, and communications with a clear purpose.",
        work: [
            "Visibility is easy to chase and hard to earn well. We help you communicate with purpose: getting the right message in front of the right people through the media, your stakeholders and your own channels. From announcements and press coverage to a thought leadership voice and sensitive moments, we make sure what you say is clear, credible and consistent."
        ],
        approach: [
            "Good communication starts with knowing who you need to reach and what you need them to believe. We map your audiences, agree on the story worth telling, and build a communications plan with the timing, channels and spokespeople to deliver it.",
            "Everything we write is built to be picked up: sharp, newsworthy and ready for the people who decide what gets covered. We stay with it through delivery, tracking coverage and adjusting as the conversation moves."
        ],
        items: [
            [
                "Media relations",
                "Build relationships with journalists and place your story in the outlets your audience trusts."
            ],
            [
                "Press releases & announcements",
                "Write and distribute news that is clear, credible and ready to be published."
            ],
            [
                "Communications strategy",
                "Plan the messages, channels and moments that move your audiences from awareness to action."
            ],
            [
                "Press conferences & media events",
                "Prepare press kits, briefings and run-of-show for launches and announcements."
            ],
            [
                "Corporate & executive communications",
                "Give your organisation consistent messages for stakeholders and public audiences."
            ],
            [
                "Thought leadership & executive voice",
                "Position your leaders as trusted voices through op-eds, interviews and LinkedIn content."
            ],
            [
                "Crisis & issues communications",
                "Respond quickly and calmly when the conversation turns, with statements and stakeholder updates you can stand behind."
            ],
            [
                "Awards & recognition",
                "Craft entries and campaigns that earn your work the credit it deserves."
            ]
        ],
        outcome: "A clear communications plan and press-ready materials, with the media relationships and spokesperson support to put them to work."
    },
    "marketing-and-amplification": {
        workLead: "Connect your message with relevant audiences through campaigns, content and intentional distribution.",
        work: [
            "At EBA, we believe a strong story still needs reach. We turn your brand and communications into marketing that gets noticed and drives action: planned, paid and measured. From social and digital campaigns to influencer and partner activity, we put your message in front of the right people and keep improving how it performs."
        ],
        approach: [
            "Amplification works when it is built on a clear objective. We start with what you need the campaign to achieve, then choose the audiences, channels and budget that will get you there. Every campaign is planned end to end: the creative idea, the content, the placement and the way we measure results.",
            "We don't set and forget. We track performance as it runs, learn from what is working, and adjust, so your spend and your message keep earning their place."
        ],
        items: [
            [
                "Campaign strategy & planning",
                "Set clear objectives and build the plan, audience targeting and timeline to meet them."
            ],
            [
                "Paid media & advertising",
                "Plan and manage paid placements across digital, social and out-of-home so every naira works harder."
            ],
            [
                "Influencer & partnership marketing",
                "Match your brand with creators, ambassadors and partners your audience already trusts."
            ],
            [
                "Performance tracking & reporting",
                "Measure reach, engagement and results, then turn the numbers into clear next steps."
            ],
            [
                "Sponsorship & brand partnerships",
                "Find, negotiate and activate sponsorships that put your brand in the right rooms."
            ]
        ],
        outcome: "A campaign plan with the content, channel mix and reporting to launch, track and improve your results."
    },
    "experiences-and-activations": {
        workLead: "We create experiences that bring your brand into the room and stay meaningful after the moment.",
        work: [
            "Some of the strongest impressions are made in person. We design and deliver experiences that put your brand in front of the people who matter: launches, press events, conferences, community activations and stakeholder moments. Every detail, from the concept to the run of show, is planned to feel intentional and to carry your message long after the event ends."
        ],
        approach: [
            "A good experience has a purpose beyond the room. We start with what the moment needs to achieve and who needs to be there, then build the concept, programme and production plan around it. We coordinate partners, sponsors, speakers and vendors so everything runs on time and on brand.",
            "We also plan for what happens after. Content captured on the day, press follow-up and post-event reporting turn a single moment into lasting visibility."
        ],
        items: [
            [
                "Event concept & planning",
                "Shape the idea, format and programme, so your event has a clear purpose and a memorable identity."
            ],
            [
                "Launches & press events",
                "Plan and run product launches, press conferences and announcements that draw the right attention."
            ],
            [
                "Brand activations",
                "Create hands-on moments that connect your brand with audiences in person and online."
            ],
            [
                "Sponsor & partner coordination",
                "Manage sponsor deliverables and partner relationships so every party gets value from the moment."
            ],
            [
                "On-the-day production & coordination",
                "Run the schedule, vendors, speakers and guests so the event flows smoothly."
            ],
            [
                "Event content & post-event reporting",
                "Capture the moment and report on its impact with photos, video, coverage and attendee insights."
            ]
        ],
        outcome: "An event concept and production plan, with on-the-day coordination and post-event content and reporting."
    },
    "content-and-creative": {
        workLead: "Turn strategy into stories, visuals and content people can understand and connect with.",
        work: [
            "Strategy needs substance. At EBA, we produce the content that carries your brand into the world: written stories, design, photography, video and social content that look sharp and sound like you. Every piece is made with an editorial eye, so what you publish is clear, consistent and worth paying attention to."
        ],
        approach: [
            "Strong content starts with a clear idea. We define the story, the format and the audience for each piece, then bring together writers, designers and producers to make it. A consistent creative direction keeps everything feeling like one brand, whether it is a press feature, a social series or a campaign film.",
            "We plan content in rhythm. A content calendar keeps your publishing steady, and we review what resonates so your next round is stronger than the last."
        ],
        items: [
            [
                "Content strategy & calendar",
                "Plan the themes, formats and publishing rhythm that keep your brand visible and consistent."
            ],
            [
                "Editorial & long-form writing",
                "Produce features, articles, newsletters and thought-leadership pieces that tell your story well."
            ],
            [
                "Graphic design & visual identity",
                "Design assets, templates and visuals that bring your brand to life across every channel."
            ],
            [
                "Photography & video production",
                "Capture your people, products and events with imagery and film that feel polished and authentic."
            ],
            [
                "Scripts, speeches & presentations",
                "Write and design the words and slides that help your leaders speak with clarity and impact."
            ]
        ],
        outcome: "A content plan and creative direction, with finished written, visual and video assets ready to publish."
    },
    "social-media-and-community": {
        workLead: "We build platforms and communities that spark relevant conversations, strengthen engagement and grow brand loyalty.",
        work: [
            "Social platforms are where your brand is met every day. We run your presence with a clear voice and a steady rhythm, and we build the community around it: answering people, starting conversations and turning followers into advocates. The result is a brand that feels active, approachable and worth following."
        ],
        approach: [
            "A strong social presence starts with knowing why you are there and who you want to reach. We set the goals, choose the platforms that matter and agree a voice that sounds like you. Then we plan the content, publish consistently and manage the conversation as it happens.",
            "Community is built through response, not just posting. We monitor comments, messages and mentions, and report on what is growing your audience so each month improves on the last."
        ],
        items: [
            [
                "Social media strategy",
                "Set the goals, platforms and voice that give your social presence a clear purpose."
            ],
            [
                "Content planning & publishing",
                "Plan and publish a consistent calendar of posts, series and campaigns across your channels."
            ],
            [
                "Community management",
                "Respond to comments, messages and mentions, and keep your audience engaged in the conversation."
            ],
            [
                "LinkedIn & executive profiles",
                "Grow the visibility of founders and leaders through thought-leadership content and personal brand management."
            ],
            [
                "Social listening & reputation monitoring",
                "Track mentions and sentiment so you can spot issues early and act on what your audience says."
            ],
            [
                "Analytics & reporting",
                "Measure growth, engagement and reach, then turn the results into clear next steps."
            ]
        ],
        outcome: "A social media strategy and content calendar, with active community management and regular performance reporting."
    }
};
const allServiceOfferings = [
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serviceDetails"],
    {
        slug: "b2b",
        title: "B2B Solutions",
        line: "Build credibility. Connect with the right businesses.",
        intro: "Connect your business with the organisations, partners and decision-makers that matter.",
        description: "We bring strategy, communications and marketing together to help businesses explain their value, build trust and develop relevant business relationships.",
        items: [
            [
                "Business positioning & messaging",
                "Clarify your offer and communicate its value to business audiences."
            ],
            [
                "B2B marketing & communications",
                "Plan campaigns, thought leadership and content around your audience and business objectives."
            ],
            [
                "Partnerships & business engagement",
                "Shape communications and experiences that support conversations with partners and industry stakeholders."
            ]
        ],
        outcome: "A clear business narrative and a coordinated direction for reaching relevant organisations and decision-makers."
    },
    {
        slug: "social-media-and-community",
        title: "Social Media & Community",
        line: "Build a presence people want to come back to.",
        intro: "We build platforms and communities that spark relevant conversations, strengthen engagement and grow brand loyalty.",
        description: "We connect your brand voice, content and community care around the people you want to reach. Platform strategy and everyday conversations work together, rather than treating social media as a posting schedule.",
        items: [
            [
                "Social strategy",
                "Set the role, audience and editorial direction for each platform."
            ],
            [
                "Content planning & publishing",
                "Build a consistent content calendar around your brand and community."
            ],
            [
                "Community management",
                "Support conversations, respond thoughtfully and track what your audience cares about."
            ]
        ],
        outcome: "A clear social direction, a practical content plan and an engaged community around your brand."
    }
].map((service)=>{
    const narrative = serviceNarratives[service.slug];
    return {
        slug: service.slug,
        title: service.title,
        short: service.title,
        intro: service.line,
        description: service.intro,
        deliverables: service.items.map(([title])=>title),
        workLead: narrative?.workLead ?? service.intro,
        work: narrative?.work ?? [
            service.description
        ],
        approach: narrative?.approach ?? [
            service.description
        ],
        items: narrative?.items ?? service.items,
        outcome: narrative?.outcome ?? service.outcome
    };
});
const primaryOrder = [
    "brand-and-reputation",
    "pr-and-strategic-communications",
    "marketing-and-amplification",
    "social-media-and-community",
    "content-and-creative",
    "experiences-and-activations"
];
const serviceOfferings = primaryOrder.map((slug)=>allServiceOfferings.find((service)=>service.slug === slug));
const navigationServiceOfferings = [
    ...serviceOfferings,
    allServiceOfferings.find((service)=>service.slug === "b2b")
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/services.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "serviceDetails",
    ()=>serviceDetails
]);
const serviceDetails = [
    {
        "slug": "brand-and-reputation",
        "title": "Brand & Reputation",
        "line": "Clarity people can believe in.",
        "intro": "Define what you stand for, how you are understood and the reputation you want to build.",
        "description": "A strong brand begins with a clear position. We connect your purpose, audience and business ambitions into a consistent story that can guide every decision and communication.",
        "items": [
            [
                "Brand positioning",
                "Define your place in the market and the value that makes your brand relevant."
            ],
            [
                "Messaging & identity",
                "Create a clear voice, narrative and identity that work together across touchpoints."
            ],
            [
                "Reputation strategy",
                "Plan how your organisation builds credibility and responds when the conversation changes."
            ]
        ],
        "outcome": "A shared brand foundation: positioning, key messages and a practical direction for how you show up."
    },
    {
        "slug": "pr-and-strategic-communications",
        "title": "PR & Strategic Communications",
        "line": "The right story. The right conversation.",
        "intro": "Build trust through considered narratives, media relationships and communications that serve a clear purpose.",
        "description": "We help organisations, founders and platforms communicate with intent. From a launch to an important announcement, we shape the message around the people who need to understand it.",
        "items": [
            [
                "Media relations",
                "Identify relevant media opportunities and develop stories with a clear editorial angle."
            ],
            [
                "Corporate & executive communications",
                "Give leaders and organisations consistent messages for stakeholders and public audiences."
            ],
            [
                "Issues & response planning",
                "Prepare clear communications for sensitive moments, with an agreed process and considered tone."
            ]
        ],
        "outcome": "A communications direction, story angles, key messages and a plan for reaching relevant audiences."
    },
    {
        "slug": "marketing-and-amplification",
        "title": "Marketing & Amplification",
        "line": "Give a strong idea room to travel.",
        "intro": "Connect your message with relevant audiences through campaigns, content and intentional distribution.",
        "description": "Attention matters when it connects to an objective. We bring audience understanding, creative thinking and channel planning together so your communications have a clear destination.",
        "items": [
            [
                "Campaign strategy",
                "Define the audience, objective, message and channels before execution begins."
            ],
            [
                "Paid & organic distribution",
                "Coordinate digital advertising, social content and partnerships around a consistent story."
            ],
            [
                "Measurement & learning",
                "Agree on meaningful indicators, review performance and use the findings to refine the next move."
            ]
        ],
        "outcome": "A focused campaign plan, content and channel direction, with a measurement framework agreed around your goals."
    },
    {
        "slug": "experiences-and-activations",
        "title": "Experiences & Activations",
        "line": "Make the connection real.",
        "intro": "Create experiences that bring your brand into the room and stay meaningful after the moment.",
        "description": "We shape an event around what it needs to communicate. The concept, guest journey, production and amplification work together to make every detail serve the bigger story.",
        "items": [
            [
                "Experience strategy",
                "Develop a concept and audience journey rooted in the purpose of the brand."
            ],
            [
                "Production & activations",
                "Coordinate the practical and creative elements needed to bring an experience to life."
            ],
            [
                "Coverage & amplification",
                "Plan content and communications before, during and after the event."
            ]
        ],
        "outcome": "An experience concept, production direction and communications plan that connect the event to your wider objectives."
    },
    {
        "slug": "research-and-insights",
        "title": "Research & Insights",
        "line": "Find the human truth behind the move.",
        "intro": "Understand your audience, market and context before deciding what comes next.",
        "description": "Good questions create a better starting point. We turn audience research, market context and stakeholder perspectives into insights that can inform clear choices.",
        "items": [
            [
                "Audience & stakeholder understanding",
                "Explore needs, motivations and the conversations that shape how people see a brand."
            ],
            [
                "Market & cultural context",
                "Study the environment, competing messages and opportunities for a relevant position."
            ],
            [
                "Insight & documentation",
                "Translate findings into clear reports, recommendations and structured case studies."
            ]
        ],
        "outcome": "A useful evidence base and a clear set of insights to guide strategy, content or communication."
    },
    {
        "slug": "content-and-creative",
        "title": "Content & Creative",
        "line": "Ideas worth spending time with.",
        "intro": "Turn strategy into stories, visuals and content people can understand and connect with.",
        "description": "We make content with a role to play. Creative direction, editorial thinking and production come together around your message, audience and channel.",
        "items": [
            [
                "Creative direction",
                "Shape campaign concepts, visual direction and a coherent creative approach."
            ],
            [
                "Content & storytelling",
                "Develop copy, editorial content and narratives with a consistent brand voice."
            ],
            [
                "Design, photography & video",
                "Bring ideas into formats that work across campaigns, platforms and experiences."
            ]
        ],
        "outcome": "A coherent creative direction and a purposeful set of content designed for your agreed platforms."
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0ie7kg9i6h3of._.js.map