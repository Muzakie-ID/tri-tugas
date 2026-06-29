import type { APIRoute } from 'astro';
import { verifyToken } from '@/lib/auth';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

export const POST: APIRoute = async ({ request, cookies }) => {
  const token = cookies.get('token')?.value;
  if (!token) return new Response('Unauthorized', { status: 401 });

  const payload = verifyToken(token);
  if (!payload || payload.role !== 'ADMIN') {
    return new Response('Unauthorized', { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return new Response(JSON.stringify({ error: 'No file provided' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Generate unique filename
    const ext = path.extname(file.name);
    const uniqueId = crypto.randomBytes(8).toString('hex');
    const filename = `${uniqueId}${ext}`;
    
    // Save file to public/uploads
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    
    // Ensure directory exists
    try {
      await fs.access(uploadDir);
    } catch {
      await fs.mkdir(uploadDir, { recursive: true });
    }

    const filePath = path.join(uploadDir, filename);
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(filePath, buffer);

    // Return the URL
    const fileUrl = `/uploads/${filename}`;

    return new Response(JSON.stringify({ url: fileUrl }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Upload error:', error);
    return new Response(JSON.stringify({ error: 'Failed to upload file' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};