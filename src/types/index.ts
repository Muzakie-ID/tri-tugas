export interface UserSession {
  userId: number;
  email: string;
  role: 'ADMIN' | 'MAHASISWA';
  name: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  adminOnly?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Tugas', href: '/tugas', icon: 'ClipboardList' },
  { label: 'Mata Kuliah', href: '/matkul', icon: 'BookOpen', adminOnly: true },
  { label: 'Anggota', href: '/anggota', icon: 'Users', adminOnly: true },
  { label: 'Pengumuman', href: '/pengumuman', icon: 'Megaphone' },
  { label: 'Reminder', href: '/reminder', icon: 'Bell', adminOnly: true },
];
