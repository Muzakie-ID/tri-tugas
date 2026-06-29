import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, D as addAttribute, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { a as ClipboardCheck, c as createLucideIcon_default, n as Users, s as Bell, t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
import { n as formatDate, t as daysUntilDeadline } from "./utils_CiVyv7kx.mjs";
//#region node_modules/@lucide/astro/src/icons/circle-check-big.ts
/**
* @component @name CircleCheckBig
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjEuODAxIDEwQTEwIDEwIDAgMSAxIDE3IDMuMzM1IiAvPgogIDxwYXRoIGQ9Im05IDExIDMgM0wyMiA0IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/circle-check-big
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var CircleCheckBig = createLucideIcon_default("circle-check-big", [["path", { "d": "M21.801 10A10 10 0 1 1 17 3.335" }], ["path", { "d": "m9 11 3 3L22 4" }]]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/circle-check.ts
/**
* @component @name CircleCheck
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KICA8cGF0aCBkPSJtOSAxMiAyIDIgNC00IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/circle-check
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var CircleCheck = createLucideIcon_default("circle-check", [["circle", {
	"cx": "12",
	"cy": "12",
	"r": "10"
}], ["path", { "d": "m9 12 2 2 4-4" }]]);
//#endregion
//#region src/pages/dashboard.astro
var dashboard_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Dashboard,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Dashboard = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Dashboard;
	const user = Astro.locals.user;
	const isAdmin = user.role === "ADMIN";
	const todayStart = /* @__PURE__ */ new Date();
	todayStart.setHours(0, 0, 0, 0);
	const todayEnd = /* @__PURE__ */ new Date();
	todayEnd.setHours(23, 59, 59, 999);
	const totalTasks = await prisma.task.count();
	const totalMembers = await prisma.user.count({ where: { role: "MAHASISWA" } });
	const totalReminders = await prisma.reminder.count();
	const tasksDeadlineToday = await prisma.task.count({ where: { deadline: {
		gte: todayStart,
		lte: todayEnd
	} } });
	const newAnnouncementsToday = await prisma.announcement.count({ where: { createdAt: {
		gte: todayStart,
		lte: todayEnd
	} } });
	const now = /* @__PURE__ */ new Date();
	const weekFromNow = new Date(now.getTime() + 10080 * 60 * 1e3);
	const upcomingTasks = await prisma.task.findMany({
		where: { deadline: {
			gte: now,
			lte: weekFromNow
		} },
		include: { subject: true },
		orderBy: { deadline: "asc" },
		take: 5
	});
	const recentAnnouncements = await prisma.announcement.findMany({
		orderBy: { createdAt: "desc" },
		take: 3
	});
	let completedTasks = 0;
	let totalAssigned = 0;
	let myStatuses = [];
	if (!isAdmin) {
		myStatuses = await prisma.taskStatusRecord.findMany({
			where: { userId: user.userId },
			include: { task: { include: { subject: true } } }
		});
		totalAssigned = myStatuses.length;
		completedTasks = myStatuses.filter((s) => s.status === "SELESAI").length;
	} else {
		const allStatuses = await prisma.taskStatusRecord.count();
		const allCompleted = await prisma.taskStatusRecord.count({ where: { status: "SELESAI" } });
		totalAssigned = allStatuses;
		completedTasks = allCompleted;
	}
	const completionPercent = totalAssigned > 0 ? Math.round(completedTasks / totalAssigned * 100) : 0;
	function getDeadlineColor(days) {
		if (days <= 1) return "text-red-600 bg-red-50";
		if (days <= 3) return "text-yellow-600 bg-yellow-50";
		return "text-green-600 bg-green-50";
	}
	function getPriorityDot(prioritas) {
		if (prioritas === "TINGGI") return "bg-red-500";
		if (prioritas === "SEDANG") return "bg-yellow-500";
		return "bg-green-500";
	}
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Dashboard" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="mb-8"><h1 class="text-2xl font-bold text-gray-900">Dashboard</h1><p class="text-gray-500 mt-1">Selamat datang, <span class="font-medium text-gray-700">${user.name}</span>${isAdmin && renderTemplate`<span class="ml-1 text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">Admin</span>`}</p></div><div class="bg-indigo-50 border border-indigo-100 rounded-xl p-5 mb-8"><h2 class="text-sm font-bold text-indigo-900 uppercase tracking-wider mb-3">Hari Ini</h2><ul class="space-y-2"><li class="flex items-center gap-2 text-indigo-800"><span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span><span class="font-medium">${tasksDeadlineToday}</span> tugas deadline</li><li class="flex items-center gap-2 text-indigo-800"><span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span><span class="font-medium">${totalAssigned - completedTasks}</span> tugas belum selesai</li><li class="flex items-center gap-2 text-indigo-800"><span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span><span class="font-medium">${newAnnouncementsToday}</span> pengumuman baru</li></ul></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"><!-- Total Tugas --><div class="bg-white rounded-xl border border-gray-200 p-5"><div class="flex items-center gap-4"><div class="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">${renderComponent($$result, "ClipboardCheck", ClipboardCheck, { "class": "w-5 h-5 text-blue-600" })}</div><div><p class="text-sm text-gray-500">Total Tugas Aktif</p><p class="text-2xl font-bold text-gray-900 mt-1">${totalTasks}</p></div></div></div><!-- Jumlah Mahasiswa -->${isAdmin && renderTemplate`<div class="bg-white rounded-xl border border-gray-200 p-5"><div class="flex items-center gap-4"><div class="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center shrink-0">${renderComponent($$result, "Users", Users, { "class": "w-5 h-5 text-purple-600" })}</div><div><p class="text-sm text-gray-500">Jumlah Mahasiswa</p><p class="text-2xl font-bold text-gray-900 mt-1">${totalMembers}</p></div></div></div>`}<!-- Persentase Selesai --><div class="bg-white rounded-xl border border-gray-200 p-5"><div class="flex items-center gap-4"><div class="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center shrink-0">${renderComponent($$result, "CircleCheckBig", CircleCheckBig, { "class": "w-5 h-5 text-green-600" })}</div><div><p class="text-sm text-gray-500">${isAdmin ? "Tugas Selesai" : "Tugas Saya Selesai"}</p><p class="text-2xl font-bold text-gray-900 mt-1">${completionPercent}%</p></div></div><div class="mt-3 w-full bg-gray-100 rounded-full h-2"><div class="bg-green-500 h-2 rounded-full transition-all"${addAttribute(`width: ${completionPercent}%`, "style")}></div></div></div><!-- Reminder Terkirim --><div class="bg-white rounded-xl border border-gray-200 p-5"><div class="flex items-center gap-4"><div class="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center shrink-0">${renderComponent($$result, "Bell", Bell, { "class": "w-5 h-5 text-orange-600" })}</div><div><p class="text-sm text-gray-500">Reminder Terkirim</p><p class="text-2xl font-bold text-gray-900 mt-1">${totalReminders}</p></div></div></div></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-6"><!-- Tugas Mendekati Deadline --><div class="lg:col-span-2 bg-white rounded-xl border border-gray-200"><div class="flex items-center justify-between px-6 py-4 border-b border-gray-200"><h2 class="font-semibold text-gray-900">Tugas Mendekati Deadline</h2><a href="/tugas" class="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Lihat semua →</a></div><div class="divide-y divide-gray-100">${upcomingTasks.length === 0 ? renderTemplate`<div class="px-6 py-12 text-center">${renderComponent($$result, "CircleCheck", CircleCheck, { "class": "w-12 h-12 text-gray-300 mx-auto mb-3" })}<p class="text-gray-500 text-sm">Tidak ada tugas mendekati deadline 🎉</p></div>` : upcomingTasks.map((task) => {
		const days = daysUntilDeadline(task.deadline);
		return renderTemplate`<a${addAttribute(`/tugas/${task.id}`, "href")} class="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors"><div${addAttribute(`w-2 h-2 rounded-full flex-shrink-0 ${getPriorityDot(task.prioritas)}`, "class")}></div><div class="flex-1 min-w-0"><p class="text-sm font-medium text-gray-900 truncate">${task.judul}</p><p class="text-xs text-gray-500">${task.subject.namaMatkul}</p></div><div class="text-right flex-shrink-0"><span${addAttribute(`inline-block text-xs font-medium px-2 py-1 rounded-full ${getDeadlineColor(days)}`, "class")}>${days <= 0 ? "Hari ini!" : days === 1 ? "Besok" : `${days} hari lagi`}</span><p class="text-xs text-gray-400 mt-1">${formatDate(task.deadline)}</p></div></a>`;
	})}</div></div><!-- Pengumuman Terbaru --><div class="bg-white rounded-xl border border-gray-200"><div class="flex items-center justify-between px-6 py-4 border-b border-gray-200"><h2 class="font-semibold text-gray-900">Pengumuman</h2><a href="/pengumuman" class="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Semua →</a></div><div class="divide-y divide-gray-100">${recentAnnouncements.length === 0 ? renderTemplate`<div class="px-6 py-12 text-center"><p class="text-gray-500 text-sm">Belum ada pengumuman</p></div>` : recentAnnouncements.map((ann) => renderTemplate`<div class="px-6 py-4"><p class="text-sm font-medium text-gray-900">${ann.judul}</p><p class="text-xs text-gray-500 mt-1 line-clamp-2">${ann.isi}</p><p class="text-xs text-gray-400 mt-2">${formatDate(ann.createdAt)}</p></div>`)}</div></div></div>` })}`;
}, "D:/laragon/www/tri-tugas/src/pages/dashboard.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/dashboard.astro";
var $$url = "/dashboard";
//#endregion
//#region \0virtual:astro:page:src/pages/dashboard@_@astro
var page = () => dashboard_exports;
//#endregion
export { page };
