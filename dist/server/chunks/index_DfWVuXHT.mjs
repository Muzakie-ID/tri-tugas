import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, D as addAttribute, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { a as ClipboardCheck, t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as Plus } from "./plus_-MM1OWIz.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
import { n as formatDate, t as daysUntilDeadline } from "./utils_CiVyv7kx.mjs";
//#region src/pages/tugas/index.astro
var tugas_exports = /* @__PURE__ */ __exportAll({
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
	const url = Astro.url;
	const filterSubject = url.searchParams.get("matkul") || "";
	const filterPriority = url.searchParams.get("prioritas") || "";
	const where = {};
	if (filterSubject) where.subjectId = parseInt(filterSubject);
	if (filterPriority) where.prioritas = filterPriority;
	const tasks = await prisma.task.findMany({
		where,
		include: {
			subject: true,
			statuses: isAdmin ? { include: { user: true } } : { where: { userId: user.userId } },
			favoritedBy: { where: { userId: user.userId } }
		},
		orderBy: { deadline: "asc" }
	});
	tasks.sort((a, b) => {
		const aFav = a.favoritedBy.length > 0 ? 1 : 0;
		const bFav = b.favoritedBy.length > 0 ? 1 : 0;
		if (aFav !== bFav) return bFav - aFav;
		return a.deadline.getTime() - b.deadline.getTime();
	});
	const subjects = await prisma.subject.findMany({ orderBy: { namaMatkul: "asc" } });
	function getPriorityDot(p) {
		if (p === "TINGGI") return "bg-red-500";
		if (p === "SEDANG") return "bg-yellow-500";
		return "bg-green-500";
	}
	function getPriorityBadge(p) {
		if (p === "TINGGI") return "text-red-700 bg-red-50 border-red-200";
		if (p === "SEDANG") return "text-yellow-700 bg-yellow-50 border-yellow-200";
		return "text-green-700 bg-green-50 border-green-200";
	}
	function getPriorityLabel(p) {
		if (p === "TINGGI") return "Tinggi";
		if (p === "SEDANG") return "Sedang";
		return "Rendah";
	}
	function getStatusBadge(s) {
		if (s === "SELESAI") return "text-green-700 bg-green-50";
		if (s === "SEDANG_DIKERJAKAN") return "text-yellow-700 bg-yellow-50";
		return "text-red-700 bg-red-50";
	}
	function getStatusLabel(s) {
		if (s === "SELESAI") return "Selesai";
		if (s === "SEDANG_DIKERJAKAN") return "Sedang Dikerjakan";
		return "Belum Dikerjakan";
	}
	function getDeadlineInfo(deadline) {
		const days = daysUntilDeadline(deadline);
		if (days < 0) return {
			text: "Lewat deadline",
			color: "text-red-600"
		};
		if (days === 0) return {
			text: "Hari ini!",
			color: "text-red-600"
		};
		if (days === 1) return {
			text: "Besok",
			color: "text-orange-600"
		};
		if (days <= 3) return {
			text: `${days} hari lagi`,
			color: "text-yellow-600"
		};
		return {
			text: `${days} hari lagi`,
			color: "text-gray-500"
		};
	}
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Daftar Tugas" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6"><div><h1 class="text-2xl font-bold text-gray-900">Daftar Tugas</h1><p class="text-gray-500 mt-1">${tasks.length} tugas ditemukan</p></div>${isAdmin && renderTemplate`<a href="/tugas/tambah" class="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">${renderComponent($$result, "Plus", Plus, { "class": "w-4 h-4" })}Tambah Tugas</a>`}</div><div class="bg-white rounded-xl border border-gray-200 p-4 mb-6"><form method="get" class="flex flex-col sm:flex-row gap-3"><select name="matkul" class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"><option value="">Semua Mata Kuliah</option>${subjects.map((s) => renderTemplate`<option${addAttribute(s.id, "value")}${addAttribute(filterSubject === String(s.id), "selected")}>${s.namaMatkul}</option>`)}</select><select name="prioritas" class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"><option value="">Semua Prioritas</option><option value="TINGGI"${addAttribute(filterPriority === "TINGGI", "selected")}>Tinggi</option><option value="SEDANG"${addAttribute(filterPriority === "SEDANG", "selected")}>Sedang</option><option value="RENDAH"${addAttribute(filterPriority === "RENDAH", "selected")}>Rendah</option></select><button type="submit" class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">Filter</button>${(filterSubject || filterPriority) && renderTemplate`<a href="/tugas" class="px-4 py-2 text-gray-500 text-sm hover:text-gray-700 flex items-center">Reset</a>`}</form></div>${tasks.length === 0 ? renderTemplate`<div class="bg-white rounded-xl border border-gray-200 p-12 text-center">${renderComponent($$result, "ClipboardCheck", ClipboardCheck, { "class": "w-16 h-16 text-gray-300 mx-auto mb-4" })}<p class="text-gray-500">Belum ada tugas</p></div>` : renderTemplate`<div class="space-y-3">${tasks.map((task) => {
		const deadlineInfo = getDeadlineInfo(task.deadline);
		const myStatus = task.statuses[0];
		const isFavorite = task.favoritedBy.length > 0;
		return renderTemplate`<div class="relative group"><a${addAttribute(`/tugas/${task.id}`, "href")} class="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm hover:border-gray-300 transition-all"><div class="flex items-start gap-4"><div${addAttribute(`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${getPriorityDot(task.prioritas)}`, "class")}></div><div class="flex-1 min-w-0"><div class="flex items-start justify-between gap-3"><div class="flex items-center gap-2"><h3 class="text-sm font-semibold text-gray-900">${task.judul}</h3>${isFavorite && renderTemplate`<svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`}</div><div class="flex items-center gap-2 flex-shrink-0"><span${addAttribute(`text-xs font-medium px-2 py-0.5 rounded-full border ${getPriorityBadge(task.prioritas)}`, "class")}>${getPriorityLabel(task.prioritas)}</span></div></div><p class="text-xs text-gray-500 mt-0.5">${task.subject.namaMatkul}</p>${task.deskripsi && renderTemplate`<p class="text-xs text-gray-500 mt-2 line-clamp-1">${task.deskripsi}</p>`}<div class="flex items-center gap-4 mt-3"><span${addAttribute(`text-xs ${deadlineInfo.color}`, "class")}>📅 ${formatDate(task.deadline)} · ${deadlineInfo.text}</span>${!isAdmin && myStatus && renderTemplate`<span${addAttribute(`text-xs font-medium px-2 py-0.5 rounded-full ${getStatusBadge(myStatus.status)}`, "class")}>${getStatusLabel(myStatus.status)}</span>`}${isAdmin && renderTemplate`<span class="text-xs text-gray-400">${task.statuses.filter((s) => s.status === "SELESAI").length}/${task.statuses.length} selesai</span>`}${task.lampiranUrl && renderTemplate`<span class="text-xs text-indigo-600 flex items-center gap-1"><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path></svg>Ada Lampiran</span>`}</div></div></div></a>${!isAdmin && renderTemplate`<form method="POST"${addAttribute(`/api/tasks/${task.id}/favorite`, "action")} class="absolute top-4 right-20 opacity-0 group-hover:opacity-100 transition-opacity"><button type="submit" class="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-yellow-500 transition-colors"${addAttribute(isFavorite ? "Hapus dari favorit" : "Tandai favorit", "title")}><svg${addAttribute(`w-5 h-5 ${isFavorite ? "text-yellow-400 fill-current" : ""}`, "class")} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg></button></form>`}</div>`;
	})}</div>`}` })}`;
}, "D:/laragon/www/tri-tugas/src/pages/tugas/index.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/tugas/index.astro";
var $$url = "/tugas";
//#endregion
//#region \0virtual:astro:page:src/pages/tugas/index@_@astro
var page = () => tugas_exports;
//#endregion
export { page };
