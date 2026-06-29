import type { APIRoute } from 'astro';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export const DELETE: APIRoute = async ({ params, cookies }) => {
  const token = cookies.get('token')?.value;
  if (!token) return new Response('Unauthorized', { status: 401 });

  const payload = verifyToken(token);
  if (!payload || payload.role !== 'ADMIN') {
    return new Response('Forbidden', { status: 403 });
  }

  const taskId = parseInt(params.id!);
  await prisma.task.delete({ where: { id: taskId } });

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
