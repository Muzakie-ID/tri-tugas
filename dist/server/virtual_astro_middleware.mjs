import { P as sequence, W as defineMiddleware } from "./chunks/render_BTwySCz6.mjs";
import { n as verifyToken } from "./chunks/auth_BhizR50o.mjs";
//#region src/middleware/index.ts
var PUBLIC_ROUTES = ["/login", "/api/auth/login"];
var ADMIN_ROUTES = [
	"/matkul",
	"/anggota",
	"/reminder",
	"/tugas/tambah",
	"/pengumuman/tambah"
];
//#endregion
//#region \0virtual:astro:middleware
var onRequest = sequence(defineMiddleware(async (context, next) => {
	const { pathname } = context.url;
	if (PUBLIC_ROUTES.some((route) => pathname.startsWith(route))) {
		const token = context.cookies.get("token")?.value;
		if (token && pathname === "/login") {
			if (verifyToken(token)) return context.redirect("/dashboard");
		}
		return next();
	}
	if (pathname.startsWith("/api/") && !PUBLIC_ROUTES.includes(pathname)) return next();
	const token = context.cookies.get("token")?.value;
	if (!token) return context.redirect("/login");
	const payload = verifyToken(token);
	if (!payload) {
		context.cookies.delete("token");
		return context.redirect("/login");
	}
	context.locals.user = {
		userId: payload.userId,
		email: payload.email,
		role: payload.role,
		name: payload.name,
		avatar: payload.avatar
	};
	if (ADMIN_ROUTES.some((route) => pathname.startsWith(route)) && payload.role !== "ADMIN") return context.redirect("/dashboard");
	if (pathname === "/") return context.redirect("/dashboard");
	return next();
}));
//#endregion
export { onRequest };
