import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { n as verifyToken } from "./auth_BhizR50o.mjs";
import { t as prisma } from "./prisma_h6ibCE44.mjs";
//#region src/pages/api/tasks/[id]/favorite.ts
var favorite_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async (context) => {
	const token = context.cookies.get("token")?.value;
	if (!token) return context.redirect("/login");
	const payload = verifyToken(token);
	if (!payload) return context.redirect("/login");
	const taskId = parseInt(context.params.id);
	try {
		const existingFavorite = await prisma.favorite.findUnique({ where: { userId_taskId: {
			userId: payload.userId,
			taskId
		} } });
		if (existingFavorite) await prisma.favorite.delete({ where: { id: existingFavorite.id } });
		else await prisma.favorite.create({ data: {
			userId: payload.userId,
			taskId
		} });
		return context.redirect("/tugas");
	} catch (error) {
		console.error("Error toggling favorite:", error);
		return context.redirect("/tugas");
	}
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/tasks/[id]/favorite@_@ts
var page = () => favorite_exports;
//#endregion
export { page };
