import type { Priority, TaskStatus } from '@prisma/client';

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function daysUntilDeadline(deadline: Date | string): number {
  const now = new Date();
  const dl = new Date(deadline);
  const diff = dl.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getPriorityColor(priority: Priority): string {
  const colors: Record<Priority, string> = {
    TINGGI: 'text-red-600 bg-red-50 border-red-200',
    SEDANG: 'text-yellow-600 bg-yellow-50 border-yellow-200',
    RENDAH: 'text-green-600 bg-green-50 border-green-200',
  };
  return colors[priority];
}

export function getPriorityLabel(priority: Priority): string {
  const labels: Record<Priority, string> = {
    TINGGI: 'Tinggi',
    SEDANG: 'Sedang',
    RENDAH: 'Rendah',
  };
  return labels[priority];
}

export function getStatusColor(status: TaskStatus): string {
  const colors: Record<TaskStatus, string> = {
    BELUM_DIKERJAKAN: 'text-red-600 bg-red-50 border-red-200',
    SEDANG_DIKERJAKAN: 'text-yellow-600 bg-yellow-50 border-yellow-200',
    SELESAI: 'text-green-600 bg-green-50 border-green-200',
  };
  return colors[status];
}

export function getStatusLabel(status: TaskStatus): string {
  const labels: Record<TaskStatus, string> = {
    BELUM_DIKERJAKAN: 'Belum Dikerjakan',
    SEDANG_DIKERJAKAN: 'Sedang Dikerjakan',
    SELESAI: 'Selesai',
  };
  return labels[status];
}
