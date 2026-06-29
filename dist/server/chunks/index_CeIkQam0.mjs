import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, D as addAttribute, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { c as createLucideIcon_default, t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
import { r as formatDateTime } from "./utils_CiVyv7kx.mjs";
//#region node_modules/@lucide/astro/src/icons/info.ts
/**
* @component @name Info
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KICA8cGF0aCBkPSJNMTIgMTZ2LTQiIC8+CiAgPHBhdGggZD0iTTEyIDhoLjAxIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/info
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var Info = createLucideIcon_default("info", [
	["circle", {
		"cx": "12",
		"cy": "12",
		"r": "10"
	}],
	["path", { "d": "M12 16v-4" }],
	["path", { "d": "M12 8h.01" }]
]);
//#endregion
//#region src/pages/reminder/index.astro
var reminder_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	if (Astro.locals.user.role !== "ADMIN") return Astro.redirect("/dashboard");
	const reminders = await prisma.reminder.findMany({
		orderBy: { sentAt: "desc" },
		include: {
			task: { include: { subject: true } },
			user: true
		},
		take: 50
	});
	const totalReminders = await prisma.reminder.count();
	function getReminderLabel(type) {
		if (type === "H3") return "H-3";
		if (type === "H1") return "H-1";
		return "Hari H";
	}
	function getReminderColor(type) {
		if (type === "HARI_H") return "text-red-700 bg-red-50";
		if (type === "H1") return "text-orange-700 bg-orange-50";
		return "text-blue-700 bg-blue-50";
	}
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Reminder" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div><div class="mb-6"><h1 class="text-2xl font-bold text-gray-900">Reminder WhatsApp</h1><p class="text-gray-500 mt-1">Pengaturan dan log reminder otomatis</p></div><!-- Info Card --><div class="bg-indigo-50 border border-indigo-200 rounded-xl p-5 mb-6"><div class="flex gap-3">${renderComponent($$result, "Info", Info, { "class": "w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" })}<div><p class="text-sm font-medium text-indigo-900">Jadwal Reminder Otomatis</p><p class="text-sm text-indigo-700 mt-1">Sistem akan mengirim reminder WhatsApp secara otomatis pada:</p><ul class="text-sm text-indigo-700 mt-2 space-y-1"><li>• <strong>H-3</strong> sebelum deadline</li><li>• <strong>H-1</strong> sebelum deadline</li><li>• <strong>Hari H</strong> deadline</li></ul></div></div></div><!-- Stats --><div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6"><div class="bg-white rounded-xl border border-gray-200 p-4 text-center"><p class="text-2xl font-bold text-gray-900">${totalReminders}</p><p class="text-xs text-gray-500 mt-1">Total Terkirim</p></div><div class="bg-white rounded-xl border border-gray-200 p-4 text-center"><p class="text-2xl font-bold text-gray-900">${reminders.filter((r) => r.reminderType === "HARI_H").length}</p><p class="text-xs text-gray-500 mt-1">Reminder Hari H</p></div><div class="bg-white rounded-xl border border-gray-200 p-4 text-center"><p class="text-2xl font-bold text-gray-900">${new Set(reminders.map((r) => r.userId)).size}</p><p class="text-xs text-gray-500 mt-1">Mahasiswa Dikirim</p></div></div><!-- Log --><div class="bg-white rounded-xl border border-gray-200"><div class="px-6 py-4 border-b border-gray-200"><h2 class="font-semibold text-gray-900">Log Pengiriman</h2></div>${reminders.length === 0 ? renderTemplate`<div class="px-6 py-12 text-center"><p class="text-gray-500 text-sm">Belum ada reminder yang terkirim</p></div>` : renderTemplate`<div class="divide-y divide-gray-100">${reminders.map((r) => renderTemplate`<div class="flex items-center justify-between px-6 py-3"><div class="flex items-center gap-3"><span${addAttribute(`text-xs font-medium px-2 py-1 rounded-full ${getReminderColor(r.reminderType)}`, "class")}>${getReminderLabel(r.reminderType)}</span><div><p class="text-sm text-gray-900">${r.task.judul}</p><p class="text-xs text-gray-500">→ ${r.user.name}</p></div></div><p class="text-xs text-gray-400">${formatDateTime(r.sentAt)}</p></div>`)}</div>`}</div></div>` })}`;
}, "D:/laragon/www/tri-tugas/src/pages/reminder/index.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/reminder/index.astro";
var $$url = "/reminder";
//#endregion
//#region \0virtual:astro:page:src/pages/reminder/index@_@astro
var page = () => reminder_exports;
//#endregion
export { page };
