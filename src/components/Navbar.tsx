'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getCurrentUser, logout } from '@/lib/auth';
import { User } from '@/lib/types';

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!user) return null;

  const isAdmin = user.role === 'admin';
  const isMembership = user.role === 'membership';

  return (
    <nav className="bg-[#1a1a2e] text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center font-bold text-sm text-[#1a1a2e]">
                SCL
              </div>
              <span className="font-bold text-lg hidden sm:block">KbSF</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-1">
            <NavLink href="/games">종목/리그</NavLink>
            <NavLink href="/players">선수 조회</NavLink>
            {(isAdmin || isMembership) && <NavLink href="/notices">공지사항</NavLink>}
            {isAdmin && <NavLink href="/upload">데이터 업로드</NavLink>}
            {isMembership && <NavLink href="/level-card">레벨카드</NavLink>}
            {isAdmin && <NavLink href="/admin">관리자</NavLink>}
          </div>

          <div className="flex items-center gap-3">
            <div className="text-sm">
              <span className="text-gray-400">{getRoleLabel(user.role)}</span>
              <span className="ml-2 font-medium">{user.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-sm bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 transition"
            >
              로그아웃
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 space-y-1">
            <MobileNavLink href="/games" onClick={() => setMenuOpen(false)}>종목/리그</MobileNavLink>
            <MobileNavLink href="/players" onClick={() => setMenuOpen(false)}>선수 조회</MobileNavLink>
            {(isAdmin || isMembership) && <MobileNavLink href="/notices" onClick={() => setMenuOpen(false)}>공지사항</MobileNavLink>}
            {isAdmin && <MobileNavLink href="/upload" onClick={() => setMenuOpen(false)}>데이터 업로드</MobileNavLink>}
            {isMembership && <MobileNavLink href="/level-card" onClick={() => setMenuOpen(false)}>레벨카드</MobileNavLink>}
            {isAdmin && <MobileNavLink href="/admin" onClick={() => setMenuOpen(false)}>관리자</MobileNavLink>}
          </div>
        )}
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition">
      {children}
    </Link>
  );
}

function MobileNavLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link href={href} onClick={onClick} className="block px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition">
      {children}
    </Link>
  );
}

function getRoleLabel(role: string): string {
  const labels: Record<string, string> = {
    admin: '관리자',
    membership: '지도사',
    player: '선수',
  };
  return labels[role] || '';
}
