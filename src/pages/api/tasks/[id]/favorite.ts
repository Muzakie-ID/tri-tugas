import type { APIRoute } from 'astro';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export const POST: APIRoute = async (context) => {
  const token = context.cookies.get('token')?.value;
  if (!token) return context.redirect('/login');

  const payload = verifyToken(token);
  if (!payload) return context.redirect('/login');

  const taskId = parseInt(context.params.id!);

  try {
    const existingFavorite = await prisma.favorite.findUnique({
      where: {
        userId_taskId: {
          userId: payload.userId,
          taskId: taskId,
        },
      },
    });

    if (existingFavorite) {
      await prisma.favorite.delete({
        where: { id: existingFavorite.id },
      });
    } else {
      await prisma.favorite.create({
        data: {
          userId: payload.userId,
          taskId: taskId,
        },
      });
    }

    return context.redirect('/tugas');
  } catch (error) {
    console.error('Error toggling favorite:', error);
    return context.redirect('/tugas');
  }
};
