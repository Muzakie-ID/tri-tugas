import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, D as addAttribute, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent, v as renderScript } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as ArrowLeft } from "./arrow-left_B_ycmto-.mjs";
import { t as ChevronDown } from "./chevron-down_Dns34I32.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
import { t as broadcastNotification } from "./notifications_D8zvrEgH.mjs";
//#region src/pages/tugas/tambah.astro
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
	const subjects = await prisma.subject.findMany({ orderBy: { namaMatkul: "asc" } });
	if (Astro.request.method === "POST") {
		const formData = await Astro.request.formData();
		const judul = formData.get("judul");
		const subjectId = parseInt(formData.get("subject_id"));
		const deskripsi = formData.get("deskripsi");
		const lampiranUrl = formData.get("lampiranUrl") || null;
		const deadline = new Date(formData.get("deadline"));
		const prioritas = formData.get("prioritas");
		await prisma.task.create({ data: {
			judul,
			subjectId,
			deskripsi,
			lampiranUrl,
			deadline,
			prioritas,
			createdById: user.userId
		} });
		const mahasiswaList = await prisma.user.findMany({ where: { role: "MAHASISWA" } });
		const task = await prisma.task.findFirst({ orderBy: { id: "desc" } });
		if (task) {
			await prisma.taskStatusRecord.createMany({ data: mahasiswaList.map((m) => ({
				taskId: task.id,
				userId: m.id,
				status: "BELUM_DIKERJAKAN"
			})) });
			broadcastNotification({
				type: "NEW_TASK",
				title: "Tugas Baru",
				message: `Tugas baru ditambahkan: ${judul}`,
				url: `/tugas/${task.id}`
			});
		}
		return Astro.redirect("/tugas");
	}
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Tambah Tugas" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div><!-- Header --><div class="flex items-center gap-3 mb-6"><a href="/tugas" class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">${renderComponent($$result, "ArrowLeft", ArrowLeft, { "class": "w-5 h-5" })}</a><div><h1 class="text-2xl font-bold text-gray-900">Tambah Tugas</h1><p class="text-gray-500 mt-0.5">Buat tugas baru untuk kelas</p></div></div><!-- Form --><div class="bg-white rounded-xl border border-gray-200 p-6"><form method="POST" class="space-y-5"><div><label for="judul" class="block text-sm font-medium text-gray-700 mb-1.5">Judul Tugas</label><input type="text" id="judul" name="judul" required placeholder="Contoh: CRUD Laravel" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div><label for="subject_id" class="block text-sm font-medium text-gray-700 mb-1.5">Mata Kuliah</label><div class="relative"><select id="subject_id" name="subject_id" required class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none appearance-none bg-white"><option value="">Pilih mata kuliah</option>${subjects.map((s) => renderTemplate`<option${addAttribute(s.id, "value")}>${s.namaMatkul}</option>`)}</select><div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">${renderComponent($$result, "ChevronDown", ChevronDown, { "class": "w-4 h-4" })}</div></div></div><div><label for="deskripsi" class="block text-sm font-medium text-gray-700 mb-1.5">Deskripsi</label><textarea id="deskripsi" name="deskripsi" rows="4" placeholder="Jelaskan detail tugas..." class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"></textarea></div><div><label class="block text-sm font-medium text-gray-700 mb-1.5">Lampiran (Opsional)</label><div class="flex items-center gap-3"><input type="hidden" id="lampiranUrl" name="lampiranUrl"><input type="file" id="fileInput" class="hidden"><button type="button" id="uploadBtn" class="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">Pilih File</button><span id="fileName" class="text-sm text-gray-500">Tidak ada file yang dipilih</span></div><p class="text-xs text-gray-500 mt-1.5">Atau masukkan URL langsung:</p><input type="url" id="lampiranUrlInput" placeholder="https://..." class="w-full mt-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label for="deadline" class="block text-sm font-medium text-gray-700 mb-1.5">Deadline</label><input type="datetime-local" id="deadline" name="deadline" required class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div><label for="prioritas" class="block text-sm font-medium text-gray-700 mb-1.5">Prioritas</label><div class="relative"><select id="prioritas" name="prioritas" required class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none appearance-none bg-white"><option value="RENDAH">🟢 Rendah</option><option value="SEDANG" selected>🟡 Sedang</option><option value="TINGGI">🔴 Tinggi</option></select><div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">${renderComponent($$result, "ChevronDown", ChevronDown, { "class": "w-4 h-4" })}</div></div></div></div><div class="flex items-center gap-3 pt-2"><button type="submit" class="bg-indigo-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">Simpan Tugas</button><a href="/tugas" class="px-6 py-2.5 text-gray-600 text-sm hover:text-gray-800">Batal</a></div></form></div></div>` })}${renderScript($$result, "D:/laragon/www/tri-tugas/src/pages/tugas/tambah.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/laragon/www/tri-tugas/src/pages/tugas/tambah.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/tugas/tambah.astro";
var $$url = "/tugas/tambah";
//#endregion
//#region \0virtual:astro:page:src/pages/tugas/tambah@_@astro
var page = () => tambah_exports;
//#endregion
export { page };
