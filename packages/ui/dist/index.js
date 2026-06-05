import { Button as e } from "@base-ui/react/button";
import { cva as t } from "class-variance-authority";
import { clsx as n } from "clsx";
import { twMerge as r } from "tailwind-merge";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import "react";
import { Input as o } from "@base-ui/react/input";
import { mergeProps as s } from "@base-ui/react/merge-props";
import { useRender as c } from "@base-ui/react/use-render";
import { Dialog as l } from "@base-ui/react/dialog";
import { CheckIcon as u, ChevronDownIcon as d, ChevronUpIcon as f, XIcon as p } from "lucide-react";
import { Select as m } from "@base-ui/react/select";
//#region src/lib/utils.ts
function h(...e) {
	return r(n(e));
}
//#endregion
//#region src/components/ui/button.tsx
var g = t("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/80",
			outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
			secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
			ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
			destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
			sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
			lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			icon: "size-8",
			"icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
			"icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
			"icon-lg": "size-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function _({ className: t, variant: n = "default", size: r = "default", ...a }) {
	return /* @__PURE__ */ i(e, {
		"data-slot": "button",
		className: h(g({
			variant: n,
			size: r,
			className: t
		})),
		...a
	});
}
//#endregion
//#region src/components/ui/input.tsx
function v({ className: e, type: t, ...n }) {
	return /* @__PURE__ */ i(o, {
		type: t,
		"data-slot": "input",
		className: h("h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", e),
		...n
	});
}
//#endregion
//#region src/components/ui/badge.tsx
var y = t("group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!", {
	variants: { variant: {
		default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
		secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
		destructive: "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
		outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
		ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
		link: "text-primary underline-offset-4 hover:underline"
	} },
	defaultVariants: { variant: "default" }
});
function b({ className: e, variant: t = "default", render: n, ...r }) {
	return c({
		defaultTagName: "span",
		props: s({ className: h(y({ variant: t }), e) }, r),
		render: n,
		state: {
			slot: "badge",
			variant: t
		}
	});
}
//#endregion
//#region src/components/ui/card.tsx
function x({ className: e, size: t = "default", ...n }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "card",
		"data-size": t,
		className: h("group/card flex flex-col gap-4 overflow-hidden rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl", e),
		...n
	});
}
function S({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "card-header",
		className: h("group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3", e),
		...t
	});
}
function C({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "card-title",
		className: h("font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm", e),
		...t
	});
}
function w({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "card-description",
		className: h("text-sm text-muted-foreground", e),
		...t
	});
}
function T({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "card-action",
		className: h("col-start-2 row-span-2 row-start-1 self-start justify-self-end", e),
		...t
	});
}
function E({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "card-content",
		className: h("px-4 group-data-[size=sm]/card:px-3", e),
		...t
	});
}
function D({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "card-footer",
		className: h("flex items-center rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/card:p-3", e),
		...t
	});
}
//#endregion
//#region src/components/ui/dialog.tsx
function O({ ...e }) {
	return /* @__PURE__ */ i(l.Root, {
		"data-slot": "dialog",
		...e
	});
}
function k({ ...e }) {
	return /* @__PURE__ */ i(l.Trigger, {
		"data-slot": "dialog-trigger",
		...e
	});
}
function A({ ...e }) {
	return /* @__PURE__ */ i(l.Portal, {
		"data-slot": "dialog-portal",
		...e
	});
}
function j({ ...e }) {
	return /* @__PURE__ */ i(l.Close, {
		"data-slot": "dialog-close",
		...e
	});
}
function M({ className: e, ...t }) {
	return /* @__PURE__ */ i(l.Backdrop, {
		"data-slot": "dialog-overlay",
		className: h("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", e),
		...t
	});
}
function N({ className: e, children: t, showCloseButton: n = !0, ...r }) {
	return /* @__PURE__ */ a(A, { children: [/* @__PURE__ */ i(M, {}), /* @__PURE__ */ a(l.Popup, {
		"data-slot": "dialog-content",
		className: h("fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", e),
		...r,
		children: [t, n && /* @__PURE__ */ a(l.Close, {
			"data-slot": "dialog-close",
			render: /* @__PURE__ */ i(_, {
				variant: "ghost",
				className: "absolute top-2 right-2",
				size: "icon-sm"
			}),
			children: [/* @__PURE__ */ i(p, {}), /* @__PURE__ */ i("span", {
				className: "sr-only",
				children: "Close"
			})]
		})]
	})] });
}
function P({ className: e, ...t }) {
	return /* @__PURE__ */ i("div", {
		"data-slot": "dialog-header",
		className: h("flex flex-col gap-2", e),
		...t
	});
}
function F({ className: e, showCloseButton: t = !1, children: n, ...r }) {
	return /* @__PURE__ */ a("div", {
		"data-slot": "dialog-footer",
		className: h("-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end", e),
		...r,
		children: [n, t && /* @__PURE__ */ i(l.Close, {
			render: /* @__PURE__ */ i(_, { variant: "outline" }),
			children: "Close"
		})]
	});
}
function I({ className: e, ...t }) {
	return /* @__PURE__ */ i(l.Title, {
		"data-slot": "dialog-title",
		className: h("font-heading text-base leading-none font-medium", e),
		...t
	});
}
function L({ className: e, ...t }) {
	return /* @__PURE__ */ i(l.Description, {
		"data-slot": "dialog-description",
		className: h("text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", e),
		...t
	});
}
//#endregion
//#region src/components/ui/select.tsx
var R = m.Root;
function z({ className: e, ...t }) {
	return /* @__PURE__ */ i(m.Group, {
		"data-slot": "select-group",
		className: h("scroll-my-1 p-1", e),
		...t
	});
}
function B({ className: e, ...t }) {
	return /* @__PURE__ */ i(m.Value, {
		"data-slot": "select-value",
		className: h("flex flex-1 text-left", e),
		...t
	});
}
function V({ className: e, size: t = "default", children: n, ...r }) {
	return /* @__PURE__ */ a(m.Trigger, {
		"data-slot": "select-trigger",
		"data-size": t,
		className: h("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		...r,
		children: [n, /* @__PURE__ */ i(m.Icon, { render: /* @__PURE__ */ i(d, { className: "pointer-events-none size-4 text-muted-foreground" }) })]
	});
}
function H({ className: e, children: t, side: n = "bottom", sideOffset: r = 4, align: o = "center", alignOffset: s = 0, alignItemWithTrigger: c = !0, ...l }) {
	return /* @__PURE__ */ i(m.Portal, { children: /* @__PURE__ */ i(m.Positioner, {
		side: n,
		sideOffset: r,
		align: o,
		alignOffset: s,
		alignItemWithTrigger: c,
		className: "isolate z-50",
		children: /* @__PURE__ */ a(m.Popup, {
			"data-slot": "select-content",
			"data-align-trigger": c,
			className: h("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", e),
			...l,
			children: [
				/* @__PURE__ */ i(K, {}),
				/* @__PURE__ */ i(m.List, { children: t }),
				/* @__PURE__ */ i(q, {})
			]
		})
	}) });
}
function U({ className: e, ...t }) {
	return /* @__PURE__ */ i(m.GroupLabel, {
		"data-slot": "select-label",
		className: h("px-1.5 py-1 text-xs text-muted-foreground", e),
		...t
	});
}
function W({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ a(m.Item, {
		"data-slot": "select-item",
		className: h("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", e),
		...n,
		children: [/* @__PURE__ */ i(m.ItemText, {
			className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap",
			children: t
		}), /* @__PURE__ */ i(m.ItemIndicator, {
			render: /* @__PURE__ */ i("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }),
			children: /* @__PURE__ */ i(u, { className: "pointer-events-none" })
		})]
	});
}
function G({ className: e, ...t }) {
	return /* @__PURE__ */ i(m.Separator, {
		"data-slot": "select-separator",
		className: h("pointer-events-none -mx-1 my-1 h-px bg-border", e),
		...t
	});
}
function K({ className: e, ...t }) {
	return /* @__PURE__ */ i(m.ScrollUpArrow, {
		"data-slot": "select-scroll-up-button",
		className: h("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ i(f, {})
	});
}
function q({ className: e, ...t }) {
	return /* @__PURE__ */ i(m.ScrollDownArrow, {
		"data-slot": "select-scroll-down-button",
		className: h("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ i(d, {})
	});
}
//#endregion
//#region src/components/ui/textarea.tsx
function J({ className: e, ...t }) {
	return /* @__PURE__ */ i("textarea", {
		"data-slot": "textarea",
		className: h("flex field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", e),
		...t
	});
}
//#endregion
//#region src/components/ui/label.tsx
function Y({ className: e, ...t }) {
	return /* @__PURE__ */ i("label", {
		"data-slot": "label",
		className: h("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", e),
		...t
	});
}
//#endregion
export { b as Badge, _ as Button, x as Card, T as CardAction, E as CardContent, w as CardDescription, D as CardFooter, S as CardHeader, C as CardTitle, O as Dialog, j as DialogClose, N as DialogContent, L as DialogDescription, F as DialogFooter, P as DialogHeader, M as DialogOverlay, A as DialogPortal, I as DialogTitle, k as DialogTrigger, v as Input, Y as Label, R as Select, H as SelectContent, z as SelectGroup, W as SelectItem, U as SelectLabel, q as SelectScrollDownButton, K as SelectScrollUpButton, G as SelectSeparator, V as SelectTrigger, B as SelectValue, J as Textarea, y as badgeVariants, g as buttonVariants, h as cn };

//# sourceMappingURL=index.js.map