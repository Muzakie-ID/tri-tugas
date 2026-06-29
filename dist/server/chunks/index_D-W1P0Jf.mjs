import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, D as addAttribute, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { c as createLucideIcon_default, t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
//#region node_modules/@lucide/astro/src/icons/chevron-left.ts
/**
* @component @name ChevronLeft
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTUgMTgtNi02IDYtNiIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/chevron-left
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var ChevronLeft = createLucideIcon_default("chevron-left", [["path", { "d": "m15 18-6-6 6-6" }]]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/chevron-right.ts
/**
* @component @name ChevronRight
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtOSAxOCA2LTYtNi02IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/chevron-right
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var ChevronRight = createLucideIcon_default("chevron-right", [["path", { "d": "m9 18 6-6-6-6" }]]);
//#endregion
//#region src/pages/kalender/index.astro
var kalender_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	Astro.locals.user;
	const url = new URL(Astro.request.url);
	const monthParam = url.searchParams.get("month");
	const yearParam = url.searchParams.get("year");
	const currentDate = /* @__PURE__ */ new Date();
	let currentMonth = monthParam ? parseInt(monthParam) : currentDate.getMonth();
	let currentYear = yearParam ? parseInt(yearParam) : currentDate.getFullYear();
	if (currentMonth > 11) {
		currentMonth = 0;
		currentYear++;
	} else if (currentMonth < 0) {
		currentMonth = 11;
		currentYear--;
	}
	const startOfMonth = new Date(currentYear, currentMonth, 1);
	const endOfMonth = new Date(currentYear, currentMonth + 1, 0, 23, 59, 59);
	const tasks = await prisma.task.findMany({
		where: { deadline: {
			gte: startOfMonth,
			lte: endOfMonth
		} },
		include: { subject: true }
	});
	const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
	const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
	const monthNames = [
		"Januari",
		"Februari",
		"Maret",
		"April",
		"Mei",
		"Juni",
		"Juli",
		"Agustus",
		"September",
		"Oktober",
		"November",
		"Desember"
	];
	const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
	const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => i);
	function getTasksForDay(day) {
		return tasks.filter((t) => t.deadline.getDate() === day);
	}
	function getPriorityColor(p) {
		if (p === "TINGGI") return "bg-red-100 text-red-700 border-red-200";
		if (p === "SEDANG") return "bg-yellow-100 text-yellow-700 border-yellow-200";
		return "bg-green-100 text-green-700 border-green-200";
	}
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Kalender Tugas" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div><div class="flex items-center justify-between mb-6"><div><h1 class="text-2xl font-bold text-gray-900">Kalender Tugas</h1><p class="text-gray-500 mt-1">Lihat jadwal deadline tugas Anda</p></div><div class="flex items-center gap-4 bg-white border border-gray-200 rounded-lg p-1"><a${addAttribute(`/kalender?month=${currentMonth - 1}&year=${currentYear}`, "href")} class="p-2 hover:bg-gray-100 rounded-md transition-colors text-gray-600">${renderComponent($$result, "ChevronLeft", ChevronLeft, { "class": "w-5 h-5" })}</a><span class="font-medium text-gray-900 min-w-[120px] text-center">${monthNames[currentMonth]} ${currentYear}</span><a${addAttribute(`/kalender?month=${currentMonth + 1}&year=${currentYear}`, "href")} class="p-2 hover:bg-gray-100 rounded-md transition-colors text-gray-600">${renderComponent($$result, "ChevronRight", ChevronRight, { "class": "w-5 h-5" })}</a></div></div><div class="bg-white rounded-xl border border-gray-200 overflow-hidden"><!-- Days of week header --><div class="grid grid-cols-7 border-b border-gray-200 bg-gray-50">${[
		"Minggu",
		"Senin",
		"Selasa",
		"Rabu",
		"Kamis",
		"Jumat",
		"Sabtu"
	].map((day) => renderTemplate`<div class="py-3 text-center text-sm font-medium text-gray-500 border-r border-gray-200 last:border-r-0">${day}</div>`)}</div><!-- Calendar grid --><div class="grid grid-cols-7 auto-rows-[minmax(120px,auto)]">${blanks.map(() => renderTemplate`<div class="border-r border-b border-gray-200 bg-gray-50/50"></div>`)}${days.map((day) => {
		const dayTasks = getTasksForDay(day);
		const isToday = day === currentDate.getDate() && currentMonth === currentDate.getMonth() && currentYear === currentDate.getFullYear();
		return renderTemplate`<div${addAttribute(`border-r border-b border-gray-200 p-2 transition-colors hover:bg-gray-50 ${isToday ? "bg-indigo-50/30" : ""}`, "class")}><div class="flex justify-between items-start mb-2"><span${addAttribute(`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${isToday ? "bg-indigo-600 text-white" : "text-gray-700"}`, "class")}>${day}</span>${dayTasks.length > 0 && renderTemplate`<span class="text-xs font-medium text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">${dayTasks.length}</span>`}</div><div class="space-y-1.5">${dayTasks.map((task) => renderTemplate`<a${addAttribute(`/tugas/${task.id}`, "href")}${addAttribute(`block px-2 py-1.5 text-xs rounded border truncate transition-colors hover:opacity-80 ${getPriorityColor(task.prioritas)}`, "class")}${addAttribute(`${task.judul} - ${task.subject.namaMatkul}`, "title")}><div class="font-semibold truncate">${task.judul}</div><div class="truncate opacity-80">${task.subject.namaMatkul}</div></a>`)}</div></div>`;
	})}</div></div></div>` })}`;
}, "D:/laragon/www/tri-tugas/src/pages/kalender/index.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/kalender/index.astro";
var $$url = "/kalender";
//#endregion
//#region \0virtual:astro:page:src/pages/kalender/index@_@astro
var page = () => kalender_exports;
//#endregion
export { page };
