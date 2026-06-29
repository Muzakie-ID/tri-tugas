import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as ArrowLeft } from "./arrow-left_B_ycmto-.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
import { t as broadcastNotification } from "./notifications_D8zvrEgH.mjs";
//#region src/pages/pengumuman/tambah.astro
var tambah_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Tambah,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Tambah = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Tambah;
	const user = Astro.locals.user;
	if (user.role !== "ADMIN") return Astro.redirect("/dashboard");
	if (Astro.request.method === "POST") {
		const formData = await Astro.request.formData();
		const judul = formData.get("judul");
		const isi = formData.get("isi");
		await prisma.announcement.create({ data: {
			judul,
			isi,
			createdById: user.userId
		} });
		broadcastNotification({
			type: "NEW_ANNOUNCEMENT",
			title: "Pengumuman Baru",
			message: judul,
			url: "/pengumuman"
		});
		return Astro.redirect("/pengumuman");
	}
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Buat Pengumuman" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div><div class="flex items-center gap-3 mb-6"><a href="/pengumuman" class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">${renderComponent($$result, "ArrowLeft", ArrowLeft, { "class": "w-5 h-5" })}</a><div><h1 class="text-2xl font-bold text-gray-900">Buat Pengumuman</h1><p class="text-gray-500 mt-0.5">Buat pengumuman untuk seluruh kelas</p></div></div><div class="bg-white rounded-xl border border-gray-200 p-6"><form method="POST" class="space-y-5"><div><label for="judul" class="block text-sm font-medium text-gray-700 mb-1.5">Judul</label><input type="text" id="judul" name="judul" required placeholder="Judul pengumuman" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div><label for="isi" class="block text-sm font-medium text-gray-700 mb-1.5">Isi Pengumuman</label><textarea id="isi" name="isi" rows="6" required placeholder="Tulis isi pengumuman..." class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"></textarea></div><div class="flex items-center gap-3 pt-2"><button type="submit" class="bg-indigo-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">Publikasikan</button><a href="/pengumuman" class="px-6 py-2.5 text-gray-600 text-sm hover:text-gray-800">Batal</a></div></form></div></div>` })}`;
}, "D:/laragon/www/tri-tugas/src/pages/pengumuman/tambah.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/pengumuman/tambah.astro";
var $$url = "/pengumuman/tambah";
//#endregion
//#region \0virtual:astro:page:src/pages/pengumuman/tambah@_@astro
var page = () => tambah_exports;
//#endregion
export { page };
