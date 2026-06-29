import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create users
  const adminPassword = await bcrypt.hash('admin123', 10);
  const mahasiswaPassword = await bcrypt.hash('mhs123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'ketua@kelastask.com' },
    update: {},
    create: {
      name: 'Ahmad Ketua',
      email: 'ketua@kelastask.com',
      phone: '6281234567890',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  const mhs1 = await prisma.user.upsert({
    where: { email: 'budi@kelastask.com' },
    update: {},
    create: {
      name: 'Budi Santoso',
      email: 'budi@kelastask.com',
      phone: '6281234567891',
      password: mahasiswaPassword,
      role: 'MAHASISWA',
    },
  });

  const mhs2 = await prisma.user.upsert({
    where: { email: 'siti@kelastask.com' },
    update: {},
    create: {
      name: 'Siti Nurhaliza',
      email: 'siti@kelastask.com',
      phone: '6281234567892',
      password: mahasiswaPassword,
      role: 'MAHASISWA',
    },
  });

  const mhs3 = await prisma.user.upsert({
    where: { email: 'andi@kelastask.com' },
    update: {},
    create: {
      name: 'Andi Pratama',
      email: 'andi@kelastask.com',
      phone: '6281234567893',
      password: mahasiswaPassword,
      role: 'MAHASISWA',
    },
  });

  console.log('✅ Users created');

  // Create subjects
  const pemweb = await prisma.subject.upsert({
    where: { id: 1 },
    update: {},
    create: { namaMatkul: 'Pemrograman Web' },
  });

  const basdat = await prisma.subject.upsert({
    where: { id: 2 },
    update: {},
    create: { namaMatkul: 'Basis Data' },
  });

  const jarkom = await prisma.subject.upsert({
    where: { id: 3 },
    update: {},
    create: { namaMatkul: 'Jaringan Komputer' },
  });

  const algo = await prisma.subject.upsert({
    where: { id: 4 },
    update: {},
    create: { namaMatkul: 'Algoritma & Struktur Data' },
  });

  console.log('✅ Subjects created');

  // Create tasks
  const task1 = await prisma.task.create({
    data: {
      subjectId: pemweb.id,
      judul: 'CRUD Laravel',
      deskripsi: 'Buat aplikasi CRUD sederhana menggunakan Laravel. Minimal 1 tabel dengan fitur Create, Read, Update, Delete.',
      deadline: new Date('2026-07-10'),
      prioritas: 'TINGGI',
      createdById: admin.id,
    },
  });

  const task2 = await prisma.task.create({
    data: {
      subjectId: basdat.id,
      judul: 'Normalisasi Database',
      deskripsi: 'Lakukan normalisasi hingga 3NF pada studi kasus yang diberikan di kelas.',
      deadline: new Date('2026-07-05'),
      prioritas: 'SEDANG',
      createdById: admin.id,
    },
  });

  const task3 = await prisma.task.create({
    data: {
      subjectId: jarkom.id,
      judul: 'Laporan Praktikum Subnetting',
      deskripsi: 'Buat laporan praktikum subnetting sesuai format yang ditentukan.',
      deadline: new Date('2026-07-15'),
      prioritas: 'RENDAH',
      createdById: admin.id,
    },
  });

  const task4 = await prisma.task.create({
    data: {
      subjectId: algo.id,
      judul: 'Implementasi Sorting Algorithm',
      deskripsi: 'Implementasikan Bubble Sort, Selection Sort, dan Insertion Sort dalam bahasa C++.',
      deadline: new Date('2026-07-02'),
      prioritas: 'TINGGI',
      createdById: admin.id,
    },
  });

  console.log('✅ Tasks created');

  // Create task statuses for mahasiswa
  const mahasiswaList = [mhs1, mhs2, mhs3];
  const tasks = [task1, task2, task3, task4];
  const statuses: Array<'BELUM_DIKERJAKAN' | 'SEDANG_DIKERJAKAN' | 'SELESAI'> = [
    'SEDANG_DIKERJAKAN',
    'BELUM_DIKERJAKAN',
    'SELESAI',
  ];

  for (const mhs of mahasiswaList) {
    for (let i = 0; i < tasks.length; i++) {
      await prisma.taskStatusRecord.create({
        data: {
          taskId: tasks[i].id,
          userId: mhs.id,
          status: statuses[i % statuses.length],
        },
      });
    }
  }

  console.log('✅ Task statuses created');

  // Create announcements
  await prisma.announcement.create({
    data: {
      judul: 'Perubahan Jadwal UTS',
      isi: 'UTS Pemrograman Web dipindahkan ke tanggal 20 Juli 2026. Harap dipersiapkan dengan baik.',
      createdById: admin.id,
    },
  });

  await prisma.announcement.create({
    data: {
      judul: 'Kelas Pengganti Jaringan Komputer',
      isi: 'Kelas pengganti Jaringan Komputer akan diadakan hari Sabtu, 5 Juli 2026 pukul 09.00 di Lab 3.',
      createdById: admin.id,
    },
  });

  console.log('✅ Announcements created');
  console.log('🎉 Seeding complete!');
  console.log('\n📋 Login credentials:');
  console.log('Admin  → email: ketua@kelastask.com | password: admin123');
  console.log('Mahasiswa → email: budi@kelastask.com | password: mhs123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
