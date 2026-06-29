import { Google } from "arctic";

const clientId = import.meta.env.GOOGLE_CLIENT_ID || "";
const clientSecret = import.meta.env.GOOGLE_CLIENT_SECRET || "";
const redirectURI = import.meta.env.PUBLIC_SITE_URL 
  ? `${import.meta.env.PUBLIC_SITE_URL}/api/auth/google/callback`
  : "http://localhost:4321/api/auth/google/callback";

export const google = new Google(clientId, clientSecret, redirectURI);
