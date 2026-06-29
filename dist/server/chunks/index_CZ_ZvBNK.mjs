import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { n as verifyToken } from "./auth_BhizR50o.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
//#region src/pages/api/tasks/[id]/index.ts
var _id__exports = /* @__PURE__ */ __exportAll({ DELETE: () => DELETE });
var DELETE = async ({ params, cookies }) => {
	const token = cookies.get("token")?.value;
	if (!token) return new Response("Unauthorized", { status: 401 });
	const payload = verifyToken(token);
	if (!payload || payload.role !== "ADMIN") return new Response("Forbidden", { status: 403 });
	const taskId = parseInt(params.id);
	await prisma.task.delete({ where: { id: taskId } });
	return new Response(JSON.stringify({ success: true }), {
		status: 200,
		headers: { "Content-Type": "application/json" }
	});
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/tasks/[id]/index@_@ts
var page = () => _id__exports;
//#endregion
export { page };
