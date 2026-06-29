import type { APIRoute } from 'astro';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export const PUT: APIRoute = async ({ params, request, cookies }) => {
  const token = cookies.get('token')?.value;
  if (!token) return new Response('Unauthorized', { status: 401 });

  const payload = verifyToken(token);
  if (!payload) return new Response('Unauthorized', { status: 401 });

  const taskId = parseInt(params.id!);
  const { status } = await request.json();

  const completedAt = status === 'SELESAI' ? new Date() : null;

  await prisma.taskStatusRecord.upsert({
    where: {
      taskId_userId: { taskId, userId: payload.userId },
    },
    update: { status, completedAt },
    create: { taskId, userId: payload.userId, status, completedAt },
  });

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
