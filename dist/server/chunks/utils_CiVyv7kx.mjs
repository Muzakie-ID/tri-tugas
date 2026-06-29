//#region src/lib/utils.ts
function formatDate(date) {
	return new Date(date).toLocaleDateString("id-ID", {
		day: "numeric",
		month: "long",
		year: "numeric"
	});
}
function formatDateTime(date) {
	return new Date(date).toLocaleDateString("id-ID", {
		day: "numeric",
		month: "long",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function daysUntilDeadline(deadline) {
	const now = /* @__PURE__ */ new Date();
	const diff = new Date(deadline).getTime() - now.getTime();
	return Math.ceil(diff / (1e3 * 60 * 60 * 24));
}
//#endregion
export { formatDate as n, formatDateTime as r, daysUntilDeadline as t };
