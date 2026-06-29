import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { t as google } from "./oauth_CKdqqqm7.mjs";
import { generateCodeVerifier, generateState } from "arctic";
//#region src/pages/api/auth/google/index.ts
var google_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async (context) => {
	const state = generateState();
	const codeVerifier = generateCodeVerifier();
	const url = await google.createAuthorizationURL(state, codeVerifier, { scopes: ["profile", "email"] });
	context.cookies.set("google_oauth_state", state, {
		path: "/",
		secure: true,
		httpOnly: true,
		maxAge: 600,
		sameSite: "lax"
	});
	context.cookies.set("google_code_verifier", codeVerifier, {
		path: "/",
		secure: true,
		httpOnly: true,
		maxAge: 600,
		sameSite: "lax"
	});
	return context.redirect(url.toString());
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/auth/google/index@_@ts
var page = () => google_exports;
//#endregion
export { page };
