import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { t as signToken } from "./auth_BhizR50o.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
import bcrypt from "bcryptjs";
//#region src/pages/api/auth/login.ts
var login_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies }) => {
	try {
		const { email, password } = await request.json();
		if (!email || !password) return new Response(JSON.stringify({ error: "Email dan password harus diisi" }), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		const user = await prisma.user.findUnique({ where: { email } });
		if (!user) return new Response(JSON.stringify({ error: "Email atau password salah" }), {
			status: 401,
			headers: { "Content-Type": "application/json" }
		});
		if (!await bcrypt.compare(password, user.password)) return new Response(JSON.stringify({ error: "Email atau password salah" }), {
			status: 401,
			headers: { "Content-Type": "application/json" }
		});
		const token = signToken({
			userId: user.id,
			email: user.email,
			role: user.role,
			name: user.name
		});
		cookies.set("token", token, {
			httpOnly: true,
			secure: false,
			sameSite: "lax",
			path: "/",
			maxAge: 3600 * 24 * 7
		});
		return new Response(JSON.stringify({
			success: true,
			user: {
				id: user.id,
				name: user.name,
				email: user.email,
				role: user.role
			}
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		console.error("Login error:", error);
		return new Response(JSON.stringify({ error: "Terjadi kesalahan server" }), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/auth/login@_@ts
var page = () => login_exports;
//#endregion
export { page };
