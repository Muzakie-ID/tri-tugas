import { Google } from "arctic";
var google = new Google("your-google-client-id-here", "your-google-client-secret-here", `http://localhost:4321/api/auth/google/callback`);
//#endregion
export { google as t };
