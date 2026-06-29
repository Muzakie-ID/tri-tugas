import { defineMiddleware } from 'astro:middleware';
import { verifyToken } from '@/lib/auth';

const PUBLIC_ROUTES = ['/login', '/api/auth/login'];
const ADMIN_ROUTES = ['/matkul', '/anggota', '/reminder', '/tugas/tambah', '/pengumuman/tambah'];

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  // Allow public routes
  if (PUBLIC_ROUTES.some((route) => pathname.startsWith(route))) {
    // If already logged in, redirect to dashboard
    const token = context.cookies.get('token')?.value;
    if (token && pathname === '/login') {
      const payload = verifyToken(token);
      if (payload) {
        return context.redirect('/dashboard');
      }
    }
    return next();
  }

  // Allow API routes (they handle their own auth)
  if (pathname.startsWith('/api/') && !PUBLIC_ROUTES.includes(pathname)) {
    return next();
  }

  // Check authentication
  const token = context.cookies.get('token')?.value;
  if (!token) {
    return context.redirect('/login');
  }

  const payload = verifyToken(token);
  if (!payload) {
    context.cookies.delete('token');
    return context.redirect('/login');
  }

  // Store user in locals
  context.locals.user = {
    userId: payload.userId,
    email: payload.email,
    role: payload.role,
    name: payload.name,
    avatar: payload.avatar,
  };

  // Check admin-only routes
  if (ADMIN_ROUTES.some((route) => pathname.startsWith(route)) && payload.role !== 'ADMIN') {
    return context.redirect('/dashboard');
  }

  // Redirect root to dashboard
  if (pathname === '/') {
    return context.redirect('/dashboard');
  }

  return next();
});
