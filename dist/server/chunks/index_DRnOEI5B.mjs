import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, D as addAttribute, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent } from "./render_BTwySCz6.mjs";
import { t as signToken } from "./auth_BhizR50o.mjs";
import "./compiler_Bd5y2Oe5.mjs";
import { c as createLucideIcon_default, r as User, t as $$MainLayout } from "./MainLayout_BpqY1NEJ.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
import path from "node:path";
import fs from "node:fs/promises";
import bcrypt from "bcryptjs";
//#region node_modules/@lucide/astro/src/icons/camera.ts
/**
* @component @name Camera
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTMuOTk3IDRhMiAyIDAgMCAxIDEuNzYgMS4wNWwuNDg2LjlBMiAyIDAgMCAwIDE4LjAwMyA3SDIwYTIgMiAwIDAgMSAyIDJ2OWEyIDIgMCAwIDEtMiAySDRhMiAyIDAgMCAxLTItMlY5YTIgMiAwIDAgMSAyLTJoMS45OTdhMiAyIDAgMCAwIDEuNzU5LTEuMDQ4bC40ODktLjkwNEEyIDIgMCAwIDEgMTAuMDA0IDR6IiAvPgogIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTMiIHI9IjMiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/camera
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var Camera = createLucideIcon_default("camera", [["path", { "d": "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" }], ["circle", {
	"cx": "12",
	"cy": "13",
	"r": "3"
}]]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/key.ts
/**
* @component @name Key
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTUuNSA3LjUgMi4zIDIuM2ExIDEgMCAwIDAgMS40IDBsMi4xLTIuMWExIDEgMCAwIDAgMC0xLjRMMTkgNCIgLz4KICA8cGF0aCBkPSJtMjEgMi05LjYgOS42IiAvPgogIDxjaXJjbGUgY3g9IjcuNSIgY3k9IjE1LjUiIHI9IjUuNSIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/key
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var Key = createLucideIcon_default("key", [
	["path", { "d": "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" }],
	["path", { "d": "m21 2-9.6 9.6" }],
	["circle", {
		"cx": "7.5",
		"cy": "15.5",
		"r": "5.5"
	}]
]);
//#endregion
//#region node_modules/@lucide/astro/src/icons/save.ts
/**
* @component @name Save
* @description Lucide SVG icon component, renders SVG Element with children.
*
* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTUuMiAzYTIgMiAwIDAgMSAxLjQuNmwzLjggMy44YTIgMiAwIDAgMSAuNiAxLjRWMTlhMiAyIDAgMCAxLTIgMkg1YTIgMiAwIDAgMS0yLTJWNWEyIDIgMCAwIDEgMi0yeiIgLz4KICA8cGF0aCBkPSJNMTcgMjF2LTdhMSAxIDAgMCAwLTEtMUg4YTEgMSAwIDAgMC0xIDF2NyIgLz4KICA8cGF0aCBkPSJNNyAzdjRhMSAxIDAgMCAwIDEgMWg3IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/save
* @see https://lucide.dev/guide/packages/lucide-astro - Documentation
*
* @param {import('../types').IconProps} props - Lucide icons props and any valid SVG attribute
* @returns {any} Astro Component
* 
*/
var Save = createLucideIcon_default("save", [
	["path", { "d": "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" }],
	["path", { "d": "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" }],
	["path", { "d": "M7 3v4a1 1 0 0 0 1 1h7" }]
]);
//#endregion
//#region src/pages/profil/index.astro
var profil_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const user = Astro.locals.user;
	let successMessage = "";
	let errorMessage = "";
	const currentUser = await prisma.user.findUnique({ where: { id: user.userId } });
	if (!currentUser) return Astro.redirect("/login");
	if (Astro.request.method === "POST") {
		const formData = await Astro.request.formData();
		const action = formData.get("action");
		try {
			if (action === "update_profile") {
				const name = formData.get("name");
				const email = formData.get("email");
				const phone = formData.get("phone");
				const avatarFile = formData.get("avatar");
				if (await prisma.user.findFirst({ where: {
					email,
					id: { not: user.userId }
				} })) errorMessage = "Email sudah digunakan oleh pengguna lain.";
				else {
					let avatarUrl = currentUser.avatar;
					if (avatarFile && avatarFile.size > 0) if (!avatarFile.type.startsWith("image/")) errorMessage = "File harus berupa gambar.";
					else if (avatarFile.size > 2 * 1024 * 1024) errorMessage = "Ukuran gambar maksimal 2MB.";
					else {
						const uploadDir = path.join(process.cwd(), "public", "uploads", "avatars");
						await fs.mkdir(uploadDir, { recursive: true });
						const ext = path.extname(avatarFile.name) || ".jpg";
						const fileName = `avatar-${user.userId}-${Date.now()}${ext}`;
						const filePath = path.join(uploadDir, fileName);
						const buffer = Buffer.from(await avatarFile.arrayBuffer());
						await fs.writeFile(filePath, buffer);
						avatarUrl = `/uploads/avatars/${fileName}`;
					}
					if (!errorMessage) {
						await prisma.user.update({
							where: { id: user.userId },
							data: {
								name,
								email,
								phone,
								avatar: avatarUrl
							}
						});
						const newToken = signToken({
							userId: user.userId,
							email,
							role: user.role,
							name,
							avatar: avatarUrl
						});
						Astro.cookies.set("token", newToken, { path: "/" });
						successMessage = "Profil berhasil diperbarui.";
						currentUser.name = name;
						currentUser.email = email;
						currentUser.phone = phone;
						currentUser.avatar = avatarUrl;
						user.name = name;
					}
				}
			} else if (action === "update_password") {
				const currentPassword = formData.get("current_password");
				const newPassword = formData.get("new_password");
				if (newPassword !== formData.get("confirm_password")) errorMessage = "Password baru dan konfirmasi password tidak cocok.";
				else if (newPassword.length < 8) errorMessage = "Password baru harus minimal 8 karakter.";
				else if (!await bcrypt.compare(currentPassword, currentUser.password)) errorMessage = "Password saat ini salah.";
				else {
					const hashedPassword = await bcrypt.hash(newPassword, 10);
					await prisma.user.update({
						where: { id: user.userId },
						data: { password: hashedPassword }
					});
					successMessage = "Password berhasil diperbarui.";
				}
			}
		} catch (error) {
			errorMessage = "Terjadi kesalahan saat menyimpan data.";
			console.error(error);
		}
	}
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Profil Saya" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="mb-8"><h1 class="text-2xl font-bold text-gray-900">Profil Saya</h1><p class="text-gray-500 mt-1">Kelola informasi pribadi dan keamanan akun Anda</p></div>${successMessage && renderTemplate`<div class="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg flex items-center gap-3"><div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center shrink-0"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg></div><p class="text-sm font-medium">${successMessage}</p></div>`}${errorMessage && renderTemplate`<div class="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-3"><div class="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center shrink-0"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></div><p class="text-sm font-medium">${errorMessage}</p></div>`}<div class="grid grid-cols-1 lg:grid-cols-12 gap-8"><!-- Informasi Profil --><div class="lg:col-span-8 space-y-6"><div class="bg-white rounded-xl border border-gray-200 overflow-hidden"><div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center gap-3">${renderComponent($$result, "UserIcon", User, { "class": "w-5 h-5 text-gray-500" })}<h2 class="font-semibold text-gray-900">Informasi Pribadi</h2></div><div class="p-6"><form method="POST" enctype="multipart/form-data" class="space-y-5"><input type="hidden" name="action" value="update_profile"><div class="flex items-center gap-6 mb-6"><div class="relative group">${currentUser.avatar ? renderTemplate`<img${addAttribute(currentUser.avatar, "src")}${addAttribute(currentUser.name, "alt")} class="w-20 h-20 rounded-full object-cover border-2 border-gray-200">` : renderTemplate`<div class="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center border-2 border-gray-200"><span class="text-indigo-700 font-bold text-3xl">${currentUser.name.charAt(0).toUpperCase()}</span></div>`}<label for="avatar" class="absolute inset-0 flex items-center justify-center bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">${renderComponent($$result, "Camera", Camera, { "class": "w-6 h-6" })}</label><input type="file" id="avatar" name="avatar" accept="image/*" class="hidden"></div><div><h3 class="text-sm font-medium text-gray-900">Foto Profil</h3><p class="text-xs text-gray-500 mt-1">JPG, GIF atau PNG. Maksimal 2MB.</p></div></div><div><label for="name" class="block text-sm font-medium text-gray-700 mb-1.5">Nama Lengkap</label><input type="text" id="name" name="name" required${addAttribute(currentUser.name, "value")} class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-5"><div><label for="email" class="block text-sm font-medium text-gray-700 mb-1.5">Email</label><input type="email" id="email" name="email" required${addAttribute(currentUser.email, "value")} class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div><label for="phone" class="block text-sm font-medium text-gray-700 mb-1.5">Nomor WhatsApp</label><input type="text" id="phone" name="phone"${addAttribute(currentUser.phone || "", "value")} placeholder="628..." class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"><p class="text-xs text-gray-500 mt-1.5">Gunakan format 628xxx untuk menerima reminder</p></div></div><div class="pt-2"><button type="submit" class="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">${renderComponent($$result, "Save", Save, { "class": "w-4 h-4" })}Simpan Profil</button></div></form></div></div><!-- Ubah Password --><div class="bg-white rounded-xl border border-gray-200 overflow-hidden"><div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center gap-3">${renderComponent($$result, "Key", Key, { "class": "w-5 h-5 text-gray-500" })}<h2 class="font-semibold text-gray-900">Ubah Password</h2></div><div class="p-6"><form method="POST" class="space-y-5"><input type="hidden" name="action" value="update_password"><div><label for="current_password" class="block text-sm font-medium text-gray-700 mb-1.5">Password Saat Ini</label><input type="password" id="current_password" name="current_password" required class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-5"><div><label for="new_password" class="block text-sm font-medium text-gray-700 mb-1.5">Password Baru</label><input type="password" id="new_password" name="new_password" required minlength="8" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div><div><label for="confirm_password" class="block text-sm font-medium text-gray-700 mb-1.5">Konfirmasi Password Baru</label><input type="password" id="confirm_password" name="confirm_password" required minlength="8" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"></div></div><div class="pt-2"><button type="submit" class="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">${renderComponent($$result, "Save", Save, { "class": "w-4 h-4" })}Perbarui Password</button></div></form></div></div></div><!-- Sidebar Info --><div class="lg:col-span-4 space-y-6"><div class="bg-white rounded-xl border border-gray-200 overflow-hidden"><div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center gap-3">${renderComponent($$result, "UserIcon", User, { "class": "w-5 h-5 text-gray-500" })}<h2 class="font-semibold text-gray-900">Status Akun</h2></div><div class="p-6 text-center">${currentUser.avatar ? renderTemplate`<img${addAttribute(currentUser.avatar, "src")}${addAttribute(currentUser.name, "alt")} class="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-gray-200">` : renderTemplate`<div class="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-gray-200"><span class="text-indigo-700 font-bold text-3xl">${currentUser.name.charAt(0).toUpperCase()}</span></div>`}<h3 class="font-bold text-gray-900 text-lg">${currentUser.name}</h3><p class="text-sm text-gray-500 mb-4">${currentUser.email}</p><div class="flex flex-col items-center gap-2"><span class="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-full capitalize">Role: ${currentUser.role.toLowerCase()}</span><div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium"><span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>Akun Aktif</div></div></div></div></div></div>` })}`;
}, "D:/laragon/www/tri-tugas/src/pages/profil/index.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/profil/index.astro";
var $$url = "/profil";
//#endregion
//#region \0virtual:astro:page:src/pages/profil/index@_@astro
var page = () => profil_exports;
//#endregion
export { page };
