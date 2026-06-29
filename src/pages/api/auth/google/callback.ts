import type { APIRoute } from "astro";
import { google } from "@/lib/oauth";
import { prisma } from "@/lib/prisma";
import { signToken } from "@/lib/auth";

export const GET: APIRoute = async (context) => {
  const code = context.url.searchParams.get("code");
  const state = context.url.searchParams.get("state");
  
  const storedState = context.cookies.get("google_oauth_state")?.value ?? null;
  const storedCodeVerifier = context.cookies.get("google_code_verifier")?.value ?? null;

  if (!code || !state || !storedState || !storedCodeVerifier || state !== storedState) {
    return new Response(null, {
      status: 400,
      statusText: "Invalid state or code"
    });
  }

  try {
    const tokens = await google.validateAuthorizationCode(code, storedCodeVerifier);
    
    const googleUserResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
      headers: {
        Authorization: `Bearer ${tokens.accessToken}`
      }
    });
    
    const googleUser = await googleUserResponse.json();
    
    // Check if user exists by googleId or email
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { googleId: googleUser.sub },
          { email: googleUser.email }
        ]
      }
    });

    if (user) {
      // If user exists but doesn't have googleId (registered via email/password), link it
      if (!user.googleId) {
        user = await prisma.user.update({
          where: { id: user.id },
          data: { 
            googleId: googleUser.sub,
            // Update avatar if they don't have one
            avatar: user.avatar || googleUser.picture 
          }
        });
      }
    } else {
      // Create new user
      user = await prisma.user.create({
        data: {
          googleId: googleUser.sub,
          name: googleUser.name,
          email: googleUser.email,
          avatar: googleUser.picture,
          role: "MAHASISWA", // Default role
        }
      });
    }

    // Generate JWT token
    const token = signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
      avatar: user.avatar
    });

    // Set cookie
    context.cookies.set('token', token, {
      path: '/',
      httpOnly: true,
      secure: import.meta.env.PROD,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    });

    return context.redirect("/dashboard");
    
  } catch (e) {
    console.error("Google OAuth Error:", e);
    return new Response(null, {
      status: 500,
      statusText: "Internal Server Error"
    });
  }
};
