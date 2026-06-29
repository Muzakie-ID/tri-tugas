import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { n as verifyToken } from "./auth_BhizR50o.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
//#region src/pages/api/tasks/[id]/status.ts
var status_exports = /* @__PURE__ */ __exportAll({ PUT: () => PUT });
var PUT = async ({ params, request, cookies }) => {
	const token = cookies.get("token")?.value;
	if (!token) return new Response("Unauthorized", { status: 401 });
	const payload = verifyToken(token);
	if (!payload) return new Response("Unauthorized", { status: 401 });
	const taskId = parseInt(params.id);
	const { status } = await request.json();
	const completedAt = status === "SELESAI" ? /* @__PURE__ */ new Date() : null;
	await prisma.taskStatusRecord.upsert({
		where: { taskId_userId: {
			taskId,
			userId: payload.userId
		} },
		update: {
			status,
			completedAt
		},
		create: {
			taskId,
			userId: payload.userId,
			status,
			completedAt
		}
	});
	return new Response(JSON.stringify({ success: true }), {
		status: 200,
		headers: { "Content-Type": "application/json" }
	});
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/tasks/[id]/status@_@ts
var page = () => status_exports;
//#endregion
export { page };
