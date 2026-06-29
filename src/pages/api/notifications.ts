import type { APIRoute } from 'astro';
import { verifyToken } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// Store active connections
const clients = new Set<ReadableStreamDefaultController>();

// Function to broadcast message to all connected clients
export function broadcastNotification(message: any) {
  const data = `data: ${JSON.stringify(message)}\n\n`;
  clients.forEach(client => {
    try {
      client.enqueue(new TextEncoder().encode(data));
    } catch (e) {
      clients.delete(client);
    }
  });
}

export const GET: APIRoute = async ({ request, cookies }) => {
  const token = cookies.get('token')?.value;
  if (!token) return new Response('Unauthorized', { status: 401 });

  const payload = verifyToken(token);
  if (!payload) return new Response('Unauthorized', { status: 401 });

  const stream = new ReadableStream({
    start(controller) {
      clients.add(controller);
      
      // Send initial connection success message
      controller.enqueue(new TextEncoder().encode(`data: ${JSON.stringify({ type: 'connected' })}\n\n`));

      // Keep connection alive
      const interval = setInterval(() => {
        try {
          controller.enqueue(new TextEncoder().encode(': keepalive\n\n'));
        } catch (e) {
          clearInterval(interval);
          clients.delete(controller);
        }
      }, 30000);

      request.signal.addEventListener('abort', () => {
        clearInterval(interval);
        clients.delete(controller);
      });
    },
    cancel(controller) {
      clients.delete(controller);
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
};