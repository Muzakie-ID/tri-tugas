import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, D as addAttribute, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { c as createLucideIcon_default, o as BookOpen, t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as Trash2 } from "./trash-2_xx8E9Pkj.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
//#region node_modules/@lucide/astro/src/icons/pencil.ts
/**
* @component @name Pencil
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjEuMTc0IDYuODEyYTEgMSAwIDAgMC0zLjk4Ni0zLjk4N0wzLjg0MiAxNi4xNzRhMiAyIDAgMCAwLS41LjgzbC0xLjMyMSA0LjM1MmEuNS41IDAgMCAwIC42MjMuNjIybDQuMzUzLTEuMzJhMiAyIDAgMCAwIC44My0uNDk3eiIgLz4KICA8cGF0aCBkPSJtMTUgNSA0IDQiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/pencil
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var Pencil = createLucideIcon_default("pencil", [["path", { "d": "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { "d": "m15 5 4 4" }]]);
//#endregion
//#region src/pages/matkul/index.astro
var matkul_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	if (Astro.locals.user.role !== "ADMIN") return Astro.redirect("/dashboard");
	if (Astro.request.method === "POST") {
		const formData = await Astro.request.formData();
		const action = formData.get("_action");
		if (action === "create") {
			const namaMatkul = formData.get("nama_matkul");
			if (namaMatkul?.trim()) await prisma.subject.create({ data: { namaMatkul: namaMatkul.trim() } });
		} else if (action === "update") {
			const id = parseInt(formData.get("id"));
			const namaMatkul = formData.get("nama_matkul");
			if (namaMatkul?.trim()) await prisma.subject.update({
				where: { id },
				data: { namaMatkul: namaMatkul.trim() }
			});
		} else if (action === "delete") {
			const id = parseInt(formData.get("id"));
			await prisma.subject.delete({ where: { id } });
		}
		return Astro.redirect("/matkul");
	}
	const subjects = await prisma.subject.findMany({
		orderBy: { namaMatkul: "asc" },
		include: { _count: { select: { tasks: true } } }
	});
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Mata Kuliah" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div><div class="mb-6"><h1 class="text-2xl font-bold text-gray-900">Mata Kuliah</h1><p class="text-gray-500 mt-1">Kelola daftar mata kuliah</p></div><!-- Add Form --><div class="bg-white rounded-xl border border-gray-200 p-5 mb-6"><form method="POST" class="flex gap-3"><input type="hidden" name="_action" value="create"><input type="text" name="nama_matkul" required placeholder="Nama mata kuliah baru..." class="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"><button type="submit" class="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap">Tambah</button></form></div><!-- List -->${subjects.length === 0 ? renderTemplate`<div class="bg-white rounded-xl border border-gray-200 p-12 text-center"><p class="text-gray-500">Belum ada mata kuliah</p></div>` : renderTemplate`<div class="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">${subjects.map((subject) => renderTemplate`<div class="flex items-center justify-between px-5 py-4 group"${addAttribute(`subject-${subject.id}`, "id")}><div class="flex items-center gap-3"><div class="w-9 h-9 bg-indigo-50 rounded-lg flex items-center justify-center">${renderComponent($$result, "BookOpen", BookOpen, { "class": "w-4 h-4 text-indigo-600" })}</div><div><p class="text-sm font-medium text-gray-900">${subject.namaMatkul}</p><p class="text-xs text-gray-500">${subject._count.tasks} tugas</p></div></div><div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"><button${addAttribute(`document.getElementById('edit-${subject.id}').classList.toggle('hidden'); document.getElementById('subject-${subject.id}').classList.toggle('hidden');`, "onclick")} class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">${renderComponent($$result, "Pencil", Pencil, { "class": "w-4 h-4" })}</button><form method="POST" class="inline" onsubmit="return confirm('Hapus mata kuliah ini?')"><input type="hidden" name="_action" value="delete"><input type="hidden" name="id"${addAttribute(subject.id, "value")}><button type="submit" class="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">${renderComponent($$result, "Trash2", Trash2, { "class": "w-4 h-4" })}</button></form></div></div><!-- Edit Form (hidden) --><div${addAttribute(`edit-${subject.id}`, "id")} class="hidden px-5 py-4 bg-gray-50"><form method="POST" class="flex gap-3"><input type="hidden" name="_action" value="update"><input type="hidden" name="id"${addAttribute(subject.id, "value")}><input type="text" name="nama_matkul"${addAttribute(subject.namaMatkul, "value")} required class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"><button type="submit" class="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">Simpan</button><button type="button"${addAttribute(`document.getElementById('edit-${subject.id}').classList.add('hidden'); document.getElementById('subject-${subject.id}').classList.remove('hidden');`, "onclick")} class="px-4 py-2 text-gray-500 text-sm hover:text-gray-700">Batal</button></form></div>`)}</div>`}</div>` })}`;
}, "D:/laragon/www/tri-tugas/src/pages/matkul/index.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/matkul/index.astro";
var $$url = "/matkul";
//#endregion
//#region \0virtual:astro:page:src/pages/matkul/index@_@astro
var page = () => matkul_exports;
//#endregion
export { page };
