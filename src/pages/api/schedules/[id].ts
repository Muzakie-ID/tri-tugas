import type { APIRoute } from 'astro';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export const DELETE: APIRoute = async ({ params, cookies }) => {
  const token = cookies.get('token')?.value;
  if (!token) return new Response('Unauthorized', { status: 401 });

  const payload = verifyToken(token);
  if (!payload || payload.role !== 'ADMIN') {
    return new Response('Unauthorized', { status: 401 });
  }

  const id = parseInt(params.id!);

  try {
    await prisma.schedule.delete({
      where: { id },
    });
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to delete schedule' }), { status: 500 });
  }
};