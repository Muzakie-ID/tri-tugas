import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { n as verifyToken } from "./auth_BhizR50o.mjs";
import path from "node:path";
import fs from "node:fs/promises";
import crypto from "node:crypto";
//#region src/pages/api/upload.ts
var upload_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies }) => {
	const token = cookies.get("token")?.value;
	if (!token) return new Response("Unauthorized", { status: 401 });
	const payload = verifyToken(token);
	if (!payload || payload.role !== "ADMIN") return new Response("Unauthorized", { status: 401 });
	try {
		const file = (await request.formData()).get("file");
		if (!file) return new Response(JSON.stringify({ error: "No file provided" }), {
			status: 400,
			headers: { "Content-Type": "application/json" }
		});
		const ext = path.extname(file.name);
		const filename = `${crypto.randomBytes(8).toString("hex")}${ext}`;
		const uploadDir = path.join(process.cwd(), "public", "uploads");
		try {
			await fs.access(uploadDir);
		} catch {
			await fs.mkdir(uploadDir, { recursive: true });
		}
		const filePath = path.join(uploadDir, filename);
		const buffer = Buffer.from(await file.arrayBuffer());
		await fs.writeFile(filePath, buffer);
		const fileUrl = `/uploads/${filename}`;
		return new Response(JSON.stringify({ url: fileUrl }), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		console.error("Upload error:", error);
		return new Response(JSON.stringify({ error: "Failed to upload file" }), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/upload@_@ts
var page = () => upload_exports;
//#endregion
export { page };
