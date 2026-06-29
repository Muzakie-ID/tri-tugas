import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, D as addAttribute, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent, v as renderScript } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { c as createLucideIcon_default, t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as ArrowLeft } from "./arrow-left_B_ycmto-.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
import { n as formatDate, t as daysUntilDeadline } from "./utils_CiVyv7kx.mjs";
//#region node_modules/@lucide/astro/src/icons/link.ts
/**
* @component @name Link
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTAgMTNhNSA1IDAgMCAwIDcuNTQuNTRsMy0zYTUgNSAwIDAgMC03LjA3LTcuMDdsLTEuNzIgMS43MSIgLz4KICA8cGF0aCBkPSJNMTQgMTFhNSA1IDAgMCAwLTcuNTQtLjU0bC0zIDNhNSA1IDAgMCAwIDcuMDcgNy4wN2wxLjcxLTEuNzEiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/link
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var Link = createLucideIcon_default("link", [["path", { "d": "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }], ["path", { "d": "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }]]);
//#endregion
//#region src/pages/tugas/[id]/index.astro
var _id__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const user = Astro.locals.user;
	const isAdmin = user.role === "ADMIN";
	const { id } = Astro.params;
	const task = await prisma.task.findUnique({
		where: { id: parseInt(id) },
		include: {
			subject: true,
			createdBy: true,
			statuses: { include: { user: true } }
		}
	});
	if (!task) return Astro.redirect("/tugas");
	const days = daysUntilDeadline(task.deadline);
	const myStatus = task.statuses.find((s) => s.userId === user.userId);
	const completedCount = task.statuses.filter((s) => s.status === "SELESAI").length;
	function getPriorityBadge(p) {
		if (p === "TINGGI") return "text-red-700 bg-red-50 border-red-200";
		if (p === "SEDANG") return "text-yellow-700 bg-yellow-50 border-yellow-200";
		return "text-green-700 bg-green-50 border-green-200";
	}
	function getPriorityLabel(p) {
		if (p === "TINGGI") return "🔴 Tinggi";
		if (p === "SEDANG") return "🟡 Sedang";
		return "🟢 Rendah";
	}
	function getStatusBadge(s) {
		if (s === "SELESAI") return "text-green-700 bg-green-50 border-green-200";
		if (s === "SEDANG_DIKERJAKAN") return "text-yellow-700 bg-yellow-50 border-yellow-200";
		return "text-red-700 bg-red-50 border-red-200";
	}
	function getStatusLabel(s) {
		if (s === "SELESAI") return "Selesai";
		if (s === "SEDANG_DIKERJAKAN") return "Sedang Dikerjakan";
		return "Belum Dikerjakan";
	}
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": task.judul }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div><!-- Header --><div class="flex items-center gap-3 mb-6"><a href="/tugas" class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">${renderComponent($$result, "ArrowLeft", ArrowLeft, { "class": "w-5 h-5" })}</a><div class="flex-1"><h1 class="text-2xl font-bold text-gray-900">${task.judul}</h1><div class="flex items-center gap-2 mt-0.5"><p class="text-gray-500">${task.subject.namaMatkul}</p><span class="text-gray-300">•</span><p class="text-sm text-gray-400">Dibuat oleh ${task.createdBy.name}</p></div></div>${isAdmin && renderTemplate`<div class="flex items-center gap-2"><a${addAttribute(`/tugas/${task.id}/edit`, "href")} class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">Edit</a><button id="delete-btn"${addAttribute(task.id, "data-id")} class="px-4 py-2 text-sm font-medium text-red-600 bg-white border border-red-200 rounded-lg hover:bg-red-50 transition-colors">Hapus</button></div>`}</div><!-- Task Detail Card --><div class="bg-white rounded-xl border border-gray-200 p-6 mb-6"><div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6"><div class="bg-gray-50 rounded-lg p-4"><p class="text-xs text-gray-500 mb-1">Deadline</p><p class="text-sm font-semibold text-gray-900">${formatDate(task.deadline)}</p><p${addAttribute(`text-xs mt-1 ${days <= 1 ? "text-red-600" : days <= 3 ? "text-yellow-600" : "text-green-600"}`, "class")}>${days < 0 ? "Sudah lewat!" : days === 0 ? "Hari ini!" : `${days} hari lagi`}</p></div><div class="bg-gray-50 rounded-lg p-4"><p class="text-xs text-gray-500 mb-1">Prioritas</p><span${addAttribute(`inline-block text-xs font-medium px-2 py-1 rounded-full border ${getPriorityBadge(task.prioritas)}`, "class")}>${getPriorityLabel(task.prioritas)}</span></div><div class="bg-gray-50 rounded-lg p-4"><p class="text-xs text-gray-500 mb-1">Progress</p><p class="text-sm font-semibold text-gray-900">${completedCount}/${task.statuses.length} selesai</p><div class="mt-2 w-full bg-gray-200 rounded-full h-1.5"><div class="bg-green-500 h-1.5 rounded-full"${addAttribute(`width: ${task.statuses.length > 0 ? completedCount / task.statuses.length * 100 : 0}%`, "style")}></div></div></div></div>${task.deskripsi && renderTemplate`<div class="mb-6"><h3 class="text-sm font-medium text-gray-700 mb-2">Deskripsi</h3><p class="text-sm text-gray-600 whitespace-pre-wrap">${task.deskripsi}</p></div>`}${task.lampiranUrl && renderTemplate`<div><h3 class="text-sm font-medium text-gray-700 mb-2">Lampiran</h3><a${addAttribute(task.lampiranUrl, "href")} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 transition-colors">${renderComponent($$result, "LinkIcon", Link, { "class": "w-4 h-4" })}Buka Lampiran</a></div>`}</div><!-- Status Update (Mahasiswa) -->${!isAdmin && myStatus && renderTemplate`<div class="bg-white rounded-xl border border-gray-200 p-6 mb-6"><h3 class="text-sm font-semibold text-gray-900 mb-3">Status Tugas Saya</h3><div class="flex flex-wrap gap-2" id="status-buttons">${[
		"BELUM_DIKERJAKAN",
		"SEDANG_DIKERJAKAN",
		"SELESAI"
	].map((status) => renderTemplate`<button${addAttribute(status, "data-status")}${addAttribute(task.id, "data-task-id")}${addAttribute(["status-btn px-4 py-2 text-sm font-medium rounded-lg border transition-colors", myStatus.status === status ? getStatusBadge(status) + " border-current" : "text-gray-500 bg-gray-50 border-gray-200 hover:bg-gray-100"], "class:list")}>${getStatusLabel(status)}</button>`)}</div></div>`}<!-- Status per Mahasiswa (Admin) -->${isAdmin && task.statuses.length > 0 && renderTemplate`<div class="bg-white rounded-xl border border-gray-200"><div class="px-6 py-4 border-b border-gray-200"><h3 class="font-semibold text-gray-900">Status per Mahasiswa</h3></div><div class="divide-y divide-gray-100">${task.statuses.map((s) => renderTemplate`<div class="flex items-center justify-between px-6 py-3"><div class="flex items-center gap-3"><div class="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center"><span class="text-indigo-700 font-semibold text-xs">${s.user.name.charAt(0)}</span></div><div><p class="text-sm font-medium text-gray-900">${s.user.name}</p><p class="text-xs text-gray-500">${s.user.email}</p></div></div><div class="text-right"><span${addAttribute(`text-xs font-medium px-2.5 py-1 rounded-full ${getStatusBadge(s.status)}`, "class")}>${getStatusLabel(s.status)}</span>${s.status === "SELESAI" && s.completedAt && renderTemplate`<p class="text-xs text-gray-400 mt-1">${formatDate(s.completedAt)}</p>`}</div></div>`)}</div></div>`}</div>` })}${renderScript($$result, "D:/laragon/www/tri-tugas/src/pages/tugas/[id]/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/laragon/www/tri-tugas/src/pages/tugas/[id]/index.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/tugas/[id]/index.astro";
var $$url = "/tugas/[id]";
//#endregion
//#region \0virtual:astro:page:src/pages/tugas/[id]/index@_@astro
var page = () => _id__exports;
//#endregion
export { page };
