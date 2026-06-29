import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, D as addAttribute, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent, v as renderScript } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as ArrowLeft } from "./arrow-left_B_ycmto-.mjs";
import { t as ChevronDown } from "./chevron-down_Dns34I32.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
//#region src/pages/tugas/[id]/edit.astro
var edit_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Edit,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Edit = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Edit;
	if (Astro.locals.user.role !== "ADMIN") return Astro.redirect("/dashboard");
	const { id } = Astro.params;
	const task = await prisma.task.findUnique({
		where: { id: parseInt(id) },
		include: { subject: true }
	});
	if (!task) return Astro.redirect("/tugas");
	const subjects = await prisma.subject.findMany({ orderBy: { namaMatkul: "asc" } });
	if (Astro.request.method === "POST") {
		const formData = await Astro.request.formData();
		await prisma.task.update({
			where: { id: task.id },
			data: {
				judul: formData.get("judul"),
				subjectId: parseInt(formData.get("subject_id")),
				deskripsi: formData.get("deskripsi"),
				lampiranUrl: formData.get("lampiranUrl") || null,
				deadline: new Date(formData.get("deadline")),
				prioritas: formData.get("prioritas")
			}
		});
		return Astro.redirect(`/tugas/${task.id}`);
	}
	const deadlineStr = task.deadline.toISOString().slice(0, 16);
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Edit Tugas" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div><div class="flex items-center gap-3 mb-6"><a${addAttribute(`/tugas/${task.id}`, "href")} class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">${renderComponent($$result, "ArrowLeft", ArrowLeft, { "class": "w-5 h-5" })}</a><div><h1 class="text-2xl font-bold text-gray-900">Edit Tugas</h1><p class="text-gray-500 mt-0.5">Perbarui informasi tugas</p></div></div><div class="bg-white rounded-xl border border-gray-200 p-6"><form method="POST" class="space-y-5"><div><label for="judul" class="block text-sm font-medium text-gray-700 mb-1.5">Judul Tugas</label><input type="text" id="judul" name="judul" required${addAttribute(task.judul, "value")} class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div><label for="subject_id" class="block text-sm font-medium text-gray-700 mb-1.5">Mata Kuliah</label><div class="relative"><select id="subject_id" name="subject_id" required class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none appearance-none bg-white">${subjects.map((s) => renderTemplate`<option${addAttribute(s.id, "value")}${addAttribute(s.id === task.subjectId, "selected")}>${s.namaMatkul}</option>`)}</select><div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">${renderComponent($$result, "ChevronDown", ChevronDown, { "class": "w-4 h-4" })}</div></div></div><div><label for="deskripsi" class="block text-sm font-medium text-gray-700 mb-1.5">Deskripsi</label><textarea id="deskripsi" name="deskripsi" rows="4" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none">${task.deskripsi}</textarea></div><div><label class="block text-sm font-medium text-gray-700 mb-1.5">Lampiran (Opsional)</label><div class="flex items-center gap-3"><input type="hidden" id="lampiranUrl" name="lampiranUrl"${addAttribute(task.lampiranUrl || "", "value")}><input type="file" id="fileInput" class="hidden"><button type="button" id="uploadBtn" class="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">Pilih File</button><span id="fileName" class="text-sm text-gray-500">${task.lampiranUrl ? "File sudah ada (upload baru untuk mengganti)" : "Tidak ada file yang dipilih"}</span></div><p class="text-xs text-gray-500 mt-1.5">Atau masukkan URL langsung:</p><input type="url" id="lampiranUrlInput"${addAttribute(task.lampiranUrl || "", "value")} placeholder="https://..." class="w-full mt-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label for="deadline" class="block text-sm font-medium text-gray-700 mb-1.5">Deadline</label><input type="datetime-local" id="deadline" name="deadline" required${addAttribute(deadlineStr, "value")} class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div><label for="prioritas" class="block text-sm font-medium text-gray-700 mb-1.5">Prioritas</label><div class="relative"><select id="prioritas" name="prioritas" required class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none appearance-none bg-white"><option value="RENDAH"${addAttribute(task.prioritas === "RENDAH", "selected")}>🟢 Rendah</option><option value="SEDANG"${addAttribute(task.prioritas === "SEDANG", "selected")}>🟡 Sedang</option><option value="TINGGI"${addAttribute(task.prioritas === "TINGGI", "selected")}>🔴 Tinggi</option></select><div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">${renderComponent($$result, "ChevronDown", ChevronDown, { "class": "w-4 h-4" })}</div></div></div></div><div class="flex items-center gap-3 pt-2"><button type="submit" class="bg-indigo-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">Simpan Perubahan</button><a${addAttribute(`/tugas/${task.id}`, "href")} class="px-6 py-2.5 text-gray-600 text-sm hover:text-gray-800">Batal</a></div></form></div></div>` })}${renderScript($$result, "D:/laragon/www/tri-tugas/src/pages/tugas/[id]/edit.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/laragon/www/tri-tugas/src/pages/tugas/[id]/edit.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/tugas/[id]/edit.astro";
var $$url = "/tugas/[id]/edit";
//#endregion
//#region \0virtual:astro:page:src/pages/tugas/[id]/edit@_@astro
var page = () => edit_exports;
//#endregion
export { page };
