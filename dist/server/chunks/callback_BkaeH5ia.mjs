import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { t as signToken } from "./auth_BhizR50o.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
import { t as google } from "./oauth_CKdqqqm7.mjs";
//#region src/pages/api/auth/google/callback.ts
var callback_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async (context) => {
	const code = context.url.searchParams.get("code");
	const state = context.url.searchParams.get("state");
	const storedState = context.cookies.get("google_oauth_state")?.value ?? null;
	const storedCodeVerifier = context.cookies.get("google_code_verifier")?.value ?? null;
	if (!code || !state || !storedState || !storedCodeVerifier || state !== storedState) return new Response(null, {
		status: 400,
		statusText: "Invalid state or code"
	});
	try {
		const tokens = await google.validateAuthorizationCode(code, storedCodeVerifier);
		const googleUser = await (await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { Authorization: `Bearer ${tokens.accessToken}` } })).json();
		let user = await prisma.user.findFirst({ where: { OR: [{ googleId: googleUser.sub }, { email: googleUser.email }] } });
		if (user) {
			if (!user.googleId) user = await prisma.user.update({
				where: { id: user.id },
				data: {
					googleId: googleUser.sub,
					avatar: user.avatar || googleUser.picture
				}
			});
		} else user = await prisma.user.create({ data: {
			googleId: googleUser.sub,
			name: googleUser.name,
			email: googleUser.email,
			avatar: googleUser.picture,
			role: "MAHASISWA"
		} });
		const token = signToken({
			userId: user.id,
			email: user.email,
			role: user.role,
			name: user.name,
			avatar: user.avatar
		});
		context.cookies.set("token", token, {
			path: "/",
			httpOnly: true,
			secure: true,
			sameSite: "lax",
			maxAge: 3600 * 24 * 7
		});
		return context.redirect("/dashboard");
	} catch (e) {
		console.error("Google OAuth Error:", e);
		return new Response(null, {
			status: 500,
			statusText: "Internal Server Error"
		});
	}
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/auth/google/callback@_@ts
var page = () => callback_exports;
//#endregion
export { page };
