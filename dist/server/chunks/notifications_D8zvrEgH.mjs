import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { n as verifyToken } from "./auth_BhizR50o.mjs";
import "./prisma_h6ibCE44.mjs";
//#region src/pages/api/notifications.ts
var notifications_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	broadcastNotification: () => broadcastNotification
});
var clients = /* @__PURE__ */ new Set();
function broadcastNotification(message) {
	const data = `data: ${JSON.stringify(message)}\n\n`;
	clients.forEach((client) => {
		try {
			client.enqueue(new TextEncoder().encode(data));
		} catch (e) {
			clients.delete(client);
		}
	});
}
var GET = async ({ request, cookies }) => {
	const token = cookies.get("token")?.value;
	if (!token) return new Response("Unauthorized", { status: 401 });
	if (!verifyToken(token)) return new Response("Unauthorized", { status: 401 });
	const stream = new ReadableStream({
		start(controller) {
			clients.add(controller);
			controller.enqueue(new TextEncoder().encode(`data: ${JSON.stringify({ type: "connected" })}\n\n`));
			const interval = setInterval(() => {
				try {
					controller.enqueue(new TextEncoder().encode(": keepalive\n\n"));
				} catch (e) {
					clearInterval(interval);
					clients.delete(controller);
				}
			}, 3e4);
			request.signal.addEventListener("abort", () => {
				clearInterval(interval);
				clients.delete(controller);
			});
		},
		cancel(controller) {
			clients.delete(controller);
		}
	});
	return new Response(stream, { headers: {
		"Content-Type": "text/event-stream",
		"Cache-Control": "no-cache",
		"Connection": "keep-alive"
	} });
};
//#endregion
export { notifications_exports as n, broadcastNotification as t };
