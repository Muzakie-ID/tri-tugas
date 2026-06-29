import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, D as addAttribute, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent, v as renderScript } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as Plus } from "./plus_-MM1OWIz.mjs";
import { t as Trash2 } from "./trash-2_xx8E9Pkj.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
import bcrypt from "bcryptjs";
//#region src/pages/anggota/index.astro
var anggota_exports = /* @__PURE__ */ __exportAll({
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
			const name = formData.get("name");
			const email = formData.get("email");
			const phone = formData.get("phone");
			const password = await bcrypt.hash("mhs123", 10);
			const newUser = await prisma.user.create({ data: {
				name,
				email,
				phone,
				password,
				role: "MAHASISWA"
			} });
			const allTasks = await prisma.task.findMany();
			if (allTasks.length > 0) await prisma.taskStatusRecord.createMany({ data: allTasks.map((t) => ({
				taskId: t.id,
				userId: newUser.id,
				status: "BELUM_DIKERJAKAN"
			})) });
		} else if (action === "delete") {
			const id = parseInt(formData.get("id"));
			await prisma.user.delete({ where: { id } });
		}
		return Astro.redirect("/anggota");
	}
	const members = await prisma.user.findMany({
		where: { role: "MAHASISWA" },
		orderBy: { name: "asc" },
		include: {
			_count: { select: { taskStatus: true } },
			taskStatus: { where: { status: "SELESAI" } }
		}
	});
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Anggota Kelas" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div><div class="flex items-center justify-between mb-6"><div><h1 class="text-2xl font-bold text-gray-900">Anggota Kelas</h1><p class="text-gray-500 mt-1">${members.length} mahasiswa</p></div><button id="toggle-form" class="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">${renderComponent($$result, "Plus", Plus, { "class": "w-4 h-4" })}Tambah Anggota</button></div><!-- Add Form --><div id="add-form" class="hidden bg-white rounded-xl border border-gray-200 p-6 mb-6"><h3 class="font-semibold text-gray-900 mb-4">Tambah Anggota Baru</h3><form method="POST" class="space-y-4"><input type="hidden" name="_action" value="create"><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="block text-sm font-medium text-gray-700 mb-1.5">Nama</label><input type="text" name="name" required placeholder="Nama lengkap" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div><label class="block text-sm font-medium text-gray-700 mb-1.5">Email</label><input type="email" name="email" required placeholder="email@contoh.com" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div></div><div><label class="block text-sm font-medium text-gray-700 mb-1.5">No. WhatsApp</label><input type="text" name="phone" placeholder="6281234567890" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><p class="text-xs text-gray-500">Password default: <code class="bg-gray-100 px-1.5 py-0.5 rounded">mhs123</code></p><div class="flex gap-3"><button type="submit" class="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">Simpan</button><button type="button" id="cancel-form" class="px-5 py-2.5 text-gray-600 text-sm hover:text-gray-800">Batal</button></div></form></div><!-- Members List -->${members.length === 0 ? renderTemplate`<div class="bg-white rounded-xl border border-gray-200 p-12 text-center"><p class="text-gray-500">Belum ada anggota kelas</p></div>` : renderTemplate`<div class="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">${members.map((member) => {
		const completedCount = member.taskStatus.length;
		const totalTasks = member._count.taskStatus;
		const percent = totalTasks > 0 ? Math.round(completedCount / totalTasks * 100) : 0;
		return renderTemplate`<div class="flex items-center justify-between px-5 py-4 group"><div class="flex items-center gap-4"><div class="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center"><span class="text-indigo-700 font-semibold text-sm">${member.name.charAt(0)}</span></div><div><p class="text-sm font-medium text-gray-900">${member.name}</p><p class="text-xs text-gray-500">${member.email}</p>${member.phone && renderTemplate`<p class="text-xs text-gray-400">📱 ${member.phone}</p>`}</div></div><div class="flex items-center gap-4"><div class="text-right hidden sm:block"><p class="text-xs text-gray-500">${completedCount}/${totalTasks} selesai</p><div class="w-20 bg-gray-100 rounded-full h-1.5 mt-1"><div class="bg-green-500 h-1.5 rounded-full"${addAttribute(`width: ${percent}%`, "style")}></div></div></div><form method="POST" class="opacity-0 group-hover:opacity-100 transition-opacity" onsubmit="return confirm('Hapus anggota ini?')"><input type="hidden" name="_action" value="delete"><input type="hidden" name="id"${addAttribute(member.id, "value")}><button type="submit" class="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">${renderComponent($$result, "Trash2", Trash2, { "class": "w-4 h-4" })}</button></form></div></div>`;
	})}</div>`}</div>` })}${renderScript($$result, "D:/laragon/www/tri-tugas/src/pages/anggota/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/laragon/www/tri-tugas/src/pages/anggota/index.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/anggota/index.astro";
var $$url = "/anggota";
//#endregion
//#region \0virtual:astro:page:src/pages/anggota/index@_@astro
var page = () => anggota_exports;
//#endregion
export { page };
