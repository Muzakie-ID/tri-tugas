/// <reference path="../.astro/types.d.ts" />

declare namespace App {
  interface Locals {
    user?: {
      userId: number;
      email: string;
      role: 'ADMIN' | 'MAHASISWA';
      name: string;
      avatar?: string | null;
    };
  }
}
