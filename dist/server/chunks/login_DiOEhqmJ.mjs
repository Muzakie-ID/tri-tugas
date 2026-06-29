import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { A as createAstro, E as renderHead, S as renderTemplate, T as maybeRenderHead, b as renderComponent, j as createComponent, v as renderScript, x as renderSlot } from "./render_BTwySCz6.mjs";
import "./compiler_Bd5y2Oe5.mjs";
/* empty css                 */
//#region src/layouts/AuthLayout.astro
createAstro("https://astro.build");
var $$AuthLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AuthLayout;
	const { title = "KelasTask" } = Astro.props;
	return renderTemplate`<html lang="id"><head><meta charset="utf-8"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>${renderHead($$result)}</head><body class="min-h-screen bg-gray-50 flex items-center justify-center p-4">${renderSlot($$result, $$slots["default"])}</body></html>`;
}, "D:/laragon/www/tri-tugas/src/layouts/AuthLayout.astro", void 0);
//#endregion
//#region src/pages/login.astro
var login_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Login,
	file: () => $$file,
	url: () => $$url
});
var $$Login = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "AuthLayout", $$AuthLayout, { "title": "Login - KelasTask" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="w-full max-w-md"><!-- Logo --><div class="text-center mb-8"><div class="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl mb-4"><span class="text-white font-bold text-2xl">KT</span></div><h1 class="text-2xl font-bold text-gray-900">KelasTask</h1><p class="text-gray-500 mt-1">Sistem Pengingat Tugas Kelas</p></div><!-- Login Card --><div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8"><h2 class="text-xl font-semibold text-gray-900 mb-1">Masuk ke akun</h2><p class="text-sm text-gray-500 mb-6">Masukkan email dan password untuk melanjutkan</p><!-- Error Alert --><div id="error-alert" class="hidden mb-4 p-3 bg-red-50 border border-red-200 rounded-lg"><p id="error-message" class="text-sm text-red-600"></p></div><form id="login-form" class="space-y-4"><div><label for="email" class="block text-sm font-medium text-gray-700 mb-1.5">Email</label><input type="email" id="email" name="email" required placeholder="nama@email.com" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"></div><div><label for="password" class="block text-sm font-medium text-gray-700 mb-1.5">Password</label><input type="password" id="password" name="password" required placeholder="Masukkan password" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"></div><button type="submit" id="submit-btn" class="w-full bg-indigo-600 text-white py-2.5 px-4 rounded-lg text-sm font-medium hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">Masuk</button></form><div class="mt-6"><div class="relative"><div class="absolute inset-0 flex items-center"><div class="w-full border-t border-gray-200"></div></div><div class="relative flex justify-center text-sm"><span class="px-2 bg-white text-gray-500">Atau lanjutkan dengan</span></div></div><div class="mt-6"><a href="/api/auth/google" class="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"><svg class="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path></svg>Google</a></div></div></div><!-- Demo Credentials --><div class="mt-4 bg-white rounded-2xl shadow-sm border border-gray-200 p-6"><p class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Demo Login</p><div class="space-y-2"><button class="demo-fill w-full text-left px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors" data-email="ketua@kelastask.com" data-password="admin123"><p class="text-sm font-medium text-gray-900">👑 Admin (Ketua Kelas)</p><p class="text-xs text-gray-500">ketua@kelastask.com</p></button><button class="demo-fill w-full text-left px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors" data-email="budi@kelastask.com" data-password="mhs123"><p class="text-sm font-medium text-gray-900">🎓 Mahasiswa</p><p class="text-xs text-gray-500">budi@kelastask.com</p></button></div></div></div>` })}${renderScript($$result, "D:/laragon/www/tri-tugas/src/pages/login.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/laragon/www/tri-tugas/src/pages/login.astro", void 0);
var $$file = "D:/laragon/www/tri-tugas/src/pages/login.astro";
var $$url = "/login";
//#endregion
//#region \0virtual:astro:page:src/pages/login@_@astro
var page = () => login_exports;
//#endregion
export { page };
