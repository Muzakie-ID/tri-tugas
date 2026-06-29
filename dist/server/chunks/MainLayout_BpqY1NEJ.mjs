import { A as createAstro, D as addAttribute, E as renderHead, S as renderTemplate, T as maybeRenderHead, _ as spreadAttributes, b as renderComponent, j as createComponent, v as renderScript, x as renderSlot } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
/* empty css                 */
//#region node_modules/@lucide/astro/src/defaultAttributes.ts
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
//#endregion
//#region node_modules/@lucide/astro/src/utils/hasA11yProp.ts
/**
* Check if a component has an accessibility prop
*
* @param {object} props
* @returns {boolean} Whether the component has an accessibility prop
*/
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
	return false;
};
//#endregion
//#region node_modules/@lucide/astro/src/Icon.astro
createAstro("https://astro.build");
var $$Icon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Icon;
	const { color = "currentColor", size = 24, "stroke-width": strokeWidth = 2, absoluteStrokeWidth = false, iconNode = [], class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<svg${spreadAttributes({
		...defaultAttributes,
		width: size,
		height: size,
		stroke: color,
		"stroke-width": absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
		...!hasA11yProp(rest) && { "aria-hidden": "true" },
		...rest
	})}${addAttribute(["lucide", className], "class:list")}>${iconNode.map(([Tag, attrs]) => renderTemplate`${renderComponent($$result, "Tag", Tag, { ...attrs })}`)}${renderSlot($$result, $$slots["default"])}</svg>`;
}, "D:/laragon/www/tri-tugas/node_modules/@lucide/astro/src/Icon.astro", void 0);
//#endregion
//#region node_modules/@lucide/astro/src/utils/mergeClasses.ts
/**
* Merges classes into a single string
*
* @param {array} classes
* @returns {string} A string of classes
*/
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
//#endregion
//#region node_modules/@lucide/astro/src/utils/toKebabCase.ts
/**
* Converts string to kebab case
*
* @param {string} string
* @returns {string} A kebabized string
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
//#endregion
//#region node_modules/@lucide/astro/src/createLucideIcon.ts
var createLucideIcon_default = (iconName, iconNode) => {
	return createComponent(($$result, $$props, $$slots) => {
		const { class: className, ...restProps } = $$props;
		return renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
			class: mergeClasses(Boolean(iconName) && `lucide-${toKebabCase(iconName)}`, Boolean(className) && className),
			iconNode,
			...restProps
		}, { default: () => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
	}, void 0, "none");
};
//#endregion
//#region node_modules/@lucide/astro/src/icons/bell.ts
/**
* @component @name Bell
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTAuMjY4IDIxYTIgMiAwIDAgMCAzLjQ2NCAwIiAvPgogIDxwYXRoIGQ9Ik0zLjI2MiAxNS4zMjZBMSAxIDAgMCAwIDQgMTdoMTZhMSAxIDAgMCAwIC43NC0xLjY3M0MxOS40MSAxMy45NTYgMTggMTIuNDk5IDE4IDhBNiA2IDAgMCAwIDYgOGMwIDQuNDk5LTEuNDExIDUuOTU2LTIuNzM4IDcuMzI2IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/bell
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var Bell = createLucideIcon_default("bell", [["path", { "d": "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { "d": "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }]]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/book-open.ts
/**
* @component @name BookOpen
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgN3YxNCIgLz4KICA8cGF0aCBkPSJNMyAxOGExIDEgMCAwIDEtMS0xVjRhMSAxIDAgMCAxIDEtMWg1YTQgNCAwIDAgMSA0IDQgNCA0IDAgMCAxIDQtNGg1YTEgMSAwIDAgMSAxIDF2MTNhMSAxIDAgMCAxLTEgMWgtNmEzIDMgMCAwIDAtMyAzIDMgMyAwIDAgMC0zLTN6IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/book-open
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var BookOpen = createLucideIcon_default("book-open", [["path", { "d": "M12 7v14" }], ["path", { "d": "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" }]]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/calendar.ts
/**
* @component @name Calendar
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNOCAydjQiIC8+CiAgPHBhdGggZD0iTTE2IDJ2NCIgLz4KICA8cmVjdCB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHg9IjMiIHk9IjQiIHJ4PSIyIiAvPgogIDxwYXRoIGQ9Ik0zIDEwaDE4IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/calendar
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var Calendar = createLucideIcon_default("calendar", [
	["path", { "d": "M8 2v4" }],
	["path", { "d": "M16 2v4" }],
	["rect", {
		"width": "18",
		"height": "18",
		"x": "3",
		"y": "4",
		"rx": "2"
	}],
	["path", { "d": "M3 10h18" }]
]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/clipboard-check.ts
/**
* @component @name ClipboardCheck
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI0IiB4PSI4IiB5PSIyIiByeD0iMSIgcnk9IjEiIC8+CiAgPHBhdGggZD0iTTE2IDRoMmEyIDIgMCAwIDEgMiAydjE0YTIgMiAwIDAgMS0yIDJINmEyIDIgMCAwIDEtMi0yVjZhMiAyIDAgMCAxIDItMmgyIiAvPgogIDxwYXRoIGQ9Im05IDE0IDIgMiA0LTQiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/clipboard-check
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var ClipboardCheck = createLucideIcon_default("clipboard-check", [
	["rect", {
		"width": "8",
		"height": "4",
		"x": "8",
		"y": "2",
		"rx": "1",
		"ry": "1"
	}],
	["path", { "d": "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }],
	["path", { "d": "m9 14 2 2 4-4" }]
]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/layout-dashboard.ts
/**
* @component @name LayoutDashboard
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI5IiB4PSIzIiB5PSIzIiByeD0iMSIgLz4KICA8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI1IiB4PSIxNCIgeT0iMyIgcng9IjEiIC8+CiAgPHJlY3Qgd2lkdGg9IjciIGhlaWdodD0iOSIgeD0iMTQiIHk9IjEyIiByeD0iMSIgLz4KICA8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI1IiB4PSIzIiB5PSIxNiIgcng9IjEiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/layout-dashboard
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var LayoutDashboard = createLucideIcon_default("layout-dashboard", [
	["rect", {
		"width": "7",
		"height": "9",
		"x": "3",
		"y": "3",
		"rx": "1"
	}],
	["rect", {
		"width": "7",
		"height": "5",
		"x": "14",
		"y": "3",
		"rx": "1"
	}],
	["rect", {
		"width": "7",
		"height": "9",
		"x": "14",
		"y": "12",
		"rx": "1"
	}],
	["rect", {
		"width": "7",
		"height": "5",
		"x": "3",
		"y": "16",
		"rx": "1"
	}]
]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/log-out.ts
/**
* @component @name LogOut
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTYgMTcgNS01LTUtNSIgLz4KICA8cGF0aCBkPSJNMjEgMTJIOSIgLz4KICA8cGF0aCBkPSJNOSAyMUg1YTIgMiAwIDAgMS0yLTJWNWEyIDIgMCAwIDEgMi0yaDQiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/log-out
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var LogOut = createLucideIcon_default("log-out", [
	["path", { "d": "m16 17 5-5-5-5" }],
	["path", { "d": "M21 12H9" }],
	["path", { "d": "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }]
]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/megaphone.ts
/**
* @component @name Megaphone
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTEgNmExMyAxMyAwIDAgMCA4LjQtMi44QTEgMSAwIDAgMSAyMSA0djEyYTEgMSAwIDAgMS0xLjYuOEExMyAxMyAwIDAgMCAxMSAxNEg1YTIgMiAwIDAgMS0yLTJWOGEyIDIgMCAwIDEgMi0yeiIgLz4KICA8cGF0aCBkPSJNNiAxNGExMiAxMiAwIDAgMCAyLjQgNy4yIDIgMiAwIDAgMCAzLjItMi40QTggOCAwIDAgMSAxMCAxNCIgLz4KICA8cGF0aCBkPSJNOCA2djgiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/megaphone
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var Megaphone = createLucideIcon_default("megaphone", [
	["path", { "d": "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" }],
	["path", { "d": "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" }],
	["path", { "d": "M8 6v8" }]
]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/menu.ts
/**
* @component @name Menu
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNCA1aDE2IiAvPgogIDxwYXRoIGQ9Ik00IDEyaDE2IiAvPgogIDxwYXRoIGQ9Ik00IDE5aDE2IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/menu
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var Menu = createLucideIcon_default("menu", [
	["path", { "d": "M4 5h16" }],
	["path", { "d": "M4 12h16" }],
	["path", { "d": "M4 19h16" }]
]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/user.ts
/**
* @component @name User
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTkgMjF2LTJhNCA0IDAgMCAwLTQtNEg5YTQgNCAwIDAgMC00IDR2MiIgLz4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjciIHI9IjQiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/user
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var User = createLucideIcon_default("user", [["path", { "d": "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }], ["circle", {
	"cx": "12",
	"cy": "7",
	"r": "4"
}]]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/users.ts
/**
* @component @name Users
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTYgMjF2LTJhNCA0IDAgMCAwLTQtNEg2YTQgNCAwIDAgMC00IDR2MiIgLz4KICA8cGF0aCBkPSJNMTYgMy4xMjhhNCA0IDAgMCAxIDAgNy43NDQiIC8+CiAgPHBhdGggZD0iTTIyIDIxdi0yYTQgNCAwIDAgMC0zLTMuODciIC8+CiAgPGNpcmNsZSBjeD0iOSIgY3k9IjciIHI9IjQiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/users
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var Users = createLucideIcon_default("users", [
	["path", { "d": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
	["path", { "d": "M16 3.128a4 4 0 0 1 0 7.744" }],
	["path", { "d": "M22 21v-2a4 4 0 0 0-3-3.87" }],
	["circle", {
		"cx": "9",
		"cy": "7",
		"r": "4"
	}]
]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/x.ts
/**
* @component @name X
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTggNiA2IDE4IiAvPgogIDxwYXRoIGQ9Im02IDYgMTIgMTIiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/x
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var X = createLucideIcon_default("x", [["path", { "d": "M18 6 6 18" }], ["path", { "d": "m6 6 12 12" }]]);
//#endregion
//#region src/layouts/MainLayout.astro
createAstro("https://astro.build");
var $$MainLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MainLayout;
	const { title = "KelasTask" } = Astro.props;
	const user = Astro.locals.user;
	const currentPath = Astro.url.pathname;
	const filteredNav = [
		{
			label: "Dashboard",
			href: "/dashboard",
			icon: "dashboard"
		},
		{
			label: "Tugas",
			href: "/tugas",
			icon: "task"
		},
		{
			label: "Kalender",
			href: "/kalender",
			icon: "calendar"
		},
		{
			label: "Mata Kuliah",
			href: "/matkul",
			icon: "book",
			adminOnly: true
		},
		{
			label: "Anggota",
			href: "/anggota",
			icon: "users",
			adminOnly: true
		},
		{
			label: "Pengumuman",
			href: "/pengumuman",
			icon: "announce"
		},
		{
			label: "Reminder",
			href: "/reminder",
			icon: "bell",
			adminOnly: true
		},
		{
			label: "Profil",
			href: "/profil",
			icon: "user"
		}
	].filter((item) => !item.adminOnly || user?.role === "ADMIN");
	const iconComponents = {
		dashboard: LayoutDashboard,
		task: ClipboardCheck,
		calendar: Calendar,
		book: BookOpen,
		users: Users,
		announce: Megaphone,
		bell: Bell,
		user: User
	};
	return renderTemplate`<html lang="id"><head><meta charset="utf-8"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} - KelasTask</title>${renderHead($$result)}</head><body class="min-h-screen bg-gray-50"><div class="flex h-screen overflow-hidden"><!-- Sidebar --><aside class="hidden lg:flex lg:flex-col w-64 bg-white border-r border-gray-200"><!-- Logo --><div class="flex items-center gap-3 px-6 py-5 border-b border-gray-200"><div class="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center"><span class="text-white font-bold text-sm">KT</span></div><div><h1 class="font-bold text-gray-900 text-lg leading-tight">KelasTask</h1><p class="text-xs text-gray-500">Pengingat Tugas Kelas</p></div></div><!-- Navigation --><nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">${filteredNav.map((item) => {
		const isActive = currentPath === item.href || currentPath.startsWith(item.href + "/");
		return renderTemplate`<a${addAttribute(item.href, "href")}${addAttribute(["flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors", isActive ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"], "class:list")}>${() => {
			const IconComp = iconComponents[item.icon];
			return renderTemplate`${renderComponent($$result, "IconComp", IconComp, { "class": "w-5 h-5" })}`;
		}}${item.label}</a>`;
	})}</nav><!-- User Info --><div class="border-t border-gray-200 p-4"><a href="/profil" class="flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-gray-50 transition-colors">${user?.avatar ? renderTemplate`<img${addAttribute(user.avatar, "src")}${addAttribute(user.name, "alt")} class="w-9 h-9 rounded-full object-cover shrink-0 border border-gray-200">` : renderTemplate`<div class="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center shrink-0"><span class="text-indigo-700 font-semibold text-sm">${user?.name?.charAt(0)?.toUpperCase()}</span></div>`}<div class="flex-1 min-w-0"><p class="text-sm font-medium text-gray-900 truncate">${user?.name}</p><p class="text-xs text-gray-500 capitalize">${user?.role?.toLowerCase()}</p></div></a><button id="logout-btn" class="mt-2 w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">${renderComponent($$result, "LogOut", LogOut, { "class": "w-4 h-4" })}Keluar</button></div></aside><!-- Main Content --><div class="flex-1 flex flex-col overflow-hidden"><!-- Top Header (Mobile) --><header class="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200"><button id="mobile-menu-btn" class="p-2 text-gray-600 hover:text-gray-900">${renderComponent($$result, "Menu", Menu, { "class": "w-6 h-6" })}</button><div class="flex items-center gap-2"><div class="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center"><span class="text-white font-bold text-xs">KT</span></div><span class="font-bold text-gray-900">KelasTask</span></div>${user?.avatar ? renderTemplate`<img${addAttribute(user.avatar, "src")}${addAttribute(user.name, "alt")} class="w-8 h-8 rounded-full object-cover border border-gray-200">` : renderTemplate`<div class="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center"><span class="text-indigo-700 font-semibold text-xs">${user?.name?.charAt(0)?.toUpperCase()}</span></div>`}</header><!-- Mobile Sidebar Overlay --><div id="mobile-sidebar" class="lg:hidden fixed inset-0 z-50 hidden"><div id="mobile-overlay" class="absolute inset-0 bg-black/50"></div><aside class="relative w-64 h-full bg-white shadow-xl flex flex-col"><div class="flex items-center justify-between px-6 py-5 border-b border-gray-200"><div class="flex items-center gap-3"><div class="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center"><span class="text-white font-bold text-sm">KT</span></div><h1 class="font-bold text-gray-900 text-lg">KelasTask</h1></div><button id="close-mobile-menu" class="p-1 text-gray-400 hover:text-gray-600">${renderComponent($$result, "X", X, { "class": "w-5 h-5" })}</button></div><nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">${filteredNav.map((item) => {
		const isActive = currentPath === item.href || currentPath.startsWith(item.href + "/");
		return renderTemplate`<a${addAttribute(item.href, "href")}${addAttribute(["flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors", isActive ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"], "class:list")}>${() => {
			const IconComp = iconComponents[item.icon];
			return renderTemplate`${renderComponent($$result, "IconComp", IconComp, { "class": "w-5 h-5" })}`;
		}}${item.label}</a>`;
	})}</nav><div class="border-t border-gray-200 p-4"><a href="/profil" class="flex items-center gap-3 mb-2 p-2 -mx-2 rounded-lg hover:bg-gray-50 transition-colors">${user?.avatar ? renderTemplate`<img${addAttribute(user.avatar, "src")}${addAttribute(user.name, "alt")} class="w-9 h-9 rounded-full object-cover shrink-0 border border-gray-200">` : renderTemplate`<div class="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center shrink-0"><span class="text-indigo-700 font-semibold text-sm">${user?.name?.charAt(0)?.toUpperCase()}</span></div>`}<div class="flex-1 min-w-0"><p class="text-sm font-medium text-gray-900 truncate">${user?.name}</p><p class="text-xs text-gray-500 capitalize">${user?.role?.toLowerCase()}</p></div></a><button id="logout-btn-mobile" class="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">Keluar</button></div></aside></div><!-- Page Content --><main class="flex-1 overflow-y-auto p-4 lg:p-8">${renderSlot($$result, $$slots["default"])}</main></div></div><!-- Toast Notification Container --><div id="toast-container" class="fixed bottom-4 right-4 z-50 flex flex-col gap-2"></div>${renderScript($$result, "D:/laragon/www/tri-tugas/src/layouts/MainLayout.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "D:/laragon/www/tri-tugas/src/layouts/MainLayout.astro", void 0);
//#endregion
export { ClipboardCheck as a, createLucideIcon_default as c, Megaphone as i, Users as n, BookOpen as o, User as r, Bell as s, $$MainLayout as t };
