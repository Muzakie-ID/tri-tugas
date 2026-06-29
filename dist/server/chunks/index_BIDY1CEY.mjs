import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, D as addAttribute, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent, v as renderScript } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { i as Megaphone, t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as Plus } from "./plus_-MM1OWIz.mjs";
import { t as Trash2 } from "./trash-2_xx8E9Pkj.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
import { n as formatDate } from "./utils_CiVyv7kx.mjs";
//#region src/pages/pengumuman/index.astro
var pengumuman_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const isAdmin = Astro.locals.user.role === "ADMIN";
	const announcements = await prisma.announcement.findMany({
		include: { createdBy: true },
		orderBy: { createdAt: "desc" }
	});
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Pengumuman" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div><div class="flex items-center justify-between mb-6"><div><h1 class="text-2xl font-bold text-gray-900">Pengumuman</h1><p class="text-gray-500 mt-1">${announcements.length} pengumuman</p></div>${isAdmin && renderTemplate`<a href="/pengumuman/tambah" class="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">${renderComponent($$result, "Plus", Plus, { "class": "w-4 h-4" })}Buat Pengumuman</a>`}</div>${announcements.length === 0 ? renderTemplate`<div class="bg-white rounded-xl border border-gray-200 p-12 text-center">${renderComponent($$result, "Megaphone", Megaphone, { "class": "w-16 h-16 text-gray-300 mx-auto mb-4" })}<p class="text-gray-500">Belum ada pengumuman</p></div>` : renderTemplate`<div class="space-y-4">${announcements.map((ann) => renderTemplate`<div class="bg-white rounded-xl border border-gray-200 p-6"><div class="flex items-start justify-between gap-4"><div class="flex-1"><h3 class="text-base font-semibold text-gray-900">${ann.judul}</h3><p class="text-sm text-gray-600 mt-2 whitespace-pre-wrap">${ann.isi}</p><div class="flex items-center gap-2 mt-3"><p class="text-xs text-gray-400">${formatDate(ann.createdAt)}</p><span class="text-gray-300">•</span><p class="text-xs text-gray-500">Oleh ${ann.createdBy.name}</p></div></div>${isAdmin && renderTemplate`<button class="delete-ann p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg flex-shrink-0"${addAttribute(ann.id, "data-id")}>${renderComponent($$result, "Trash2", Trash2, { "class": "w-4 h-4" })}</button>`}</div></div>`)}</div>`}</div>` })}${renderScript($$result, "D:/laragon/www/tri-tugas/src/pages/pengumuman/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/laragon/www/tri-tugas/src/pages/pengumuman/index.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/pengumuman/index.astro";
var $$url = "/pengumuman";
//#endregion
//#region \0virtual:astro:page:src/pages/pengumuman/index@_@astro
var page = () => pengumuman_exports;
//#endregion
export { page };
