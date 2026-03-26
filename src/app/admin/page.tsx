'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/auth';
import { players, users, games, levelCardRequests } from '@/lib/data';

export default function AdminPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u || u.role !== 'admin') { router.replace('/login'); return; }
    setReady(true);
  }, [router]);

  if (!ready) return null;

  const memberships = users.filter(u => u.role === 'membership');
  const pendingCards = levelCardRequests.filter(r => r.status === 'pending');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">관리자 대시보드</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl border p-5">
            <p className="text-sm text-gray-500">총 선수</p>
            <p className="text-3xl font-bold mt-1">{players.length}</p>
          </div>
          <div className="bg-white rounded-2xl border p-5">
            <p className="text-sm text-gray-500">멤버십 회원</p>
            <p className="text-3xl font-bold mt-1">{memberships.length}</p>
          </div>
          <div className="bg-white rounded-2xl border p-5">
            <p className="text-sm text-gray-500">운영 종목</p>
            <p className="text-3xl font-bold mt-1">{games.length}</p>
          </div>
          <div className="bg-white rounded-2xl border p-5">
            <p className="text-sm text-gray-500">레벨카드 대기</p>
            <p className="text-3xl font-bold mt-1 text-red-500">{pendingCards.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/admin/players" className="bg-white rounded-2xl border p-6 hover:shadow-lg hover:border-yellow-300 transition group">
            <h2 className="text-lg font-bold group-hover:text-yellow-600 transition">선수 관리</h2>
            <p className="text-sm text-gray-500 mt-1">선수 등록, 소속 배정, 계정 관리</p>
            <div className="mt-4">
              <span className="text-sm text-blue-600">관리하기 →</span>
            </div>
          </Link>

          <Link href="/admin/members" className="bg-white rounded-2xl border p-6 hover:shadow-lg hover:border-yellow-300 transition group">
            <h2 className="text-lg font-bold group-hover:text-yellow-600 transition">멤버십 관리</h2>
            <p className="text-sm text-gray-500 mt-1">지도사 멤버십 등록 및 기한 관리</p>
            <div className="mt-4">
              <span className="text-sm text-blue-600">관리하기 →</span>
            </div>
          </Link>

          <Link href="/upload" className="bg-white rounded-2xl border p-6 hover:shadow-lg hover:border-yellow-300 transition group">
            <h2 className="text-lg font-bold group-hover:text-yellow-600 transition">데이터 업로드</h2>
            <p className="text-sm text-gray-500 mt-1">엑셀 파일로 종목별 대회 기록 업로드</p>
            <div className="mt-4">
              <span className="text-sm text-blue-600">업로드하기 →</span>
            </div>
          </Link>

          <Link href="/level-card" className="bg-white rounded-2xl border p-6 hover:shadow-lg hover:border-yellow-300 transition group">
            <h2 className="text-lg font-bold group-hover:text-yellow-600 transition">레벨카드 관리</h2>
            <p className="text-sm text-gray-500 mt-1">레벨카드 신청 내역 조회 및 승인</p>
            {pendingCards.length > 0 && (
              <span className="inline-block mt-2 px-2 py-1 bg-red-100 text-red-600 text-xs rounded-lg font-medium">
                {pendingCards.length}건 대기
              </span>
            )}
            <div className="mt-2">
              <span className="text-sm text-blue-600">관리하기 →</span>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
