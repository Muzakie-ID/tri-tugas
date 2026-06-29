import jwt from "jsonwebtoken";
//#region src/lib/auth.ts
var JWT_SECRET = "kelastask-secret-key-change-in-production";
function signToken(payload) {
	return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}
function verifyToken(token) {
	try {
		return jwt.verify(token, JWT_SECRET);
	} catch {
		return null;
	}
}
//#endregion
export { verifyToken as n, signToken as t };
