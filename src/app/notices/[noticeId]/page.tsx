'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/auth';
import { notices } from '@/lib/data';
import { Notice, User } from '@/lib/types';

export default function NoticeDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u) { router.replace('/login'); return; }
    setUser(u);
    const n = notices.find(n => n.id === params.noticeId);
    if (!n) { router.replace('/notices'); return; }
    setNotice(n);
  }, [router, params.noticeId]);

  if (!user || !notice) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/notices" className="hover:text-blue-600">공지사항</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium line-clamp-1">{notice.title}</span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-8">
          <h1 className="text-2xl font-bold mb-2">{notice.title}</h1>
          <p className="text-sm text-gray-400 mb-6">{notice.createdAt}</p>

          {notice.imageUrl && (
            <div className="w-full h-64 bg-gray-100 rounded-xl mb-6 flex items-center justify-center text-4xl">
              📷 대표 이미지
            </div>
          )}

          <div className="prose max-w-none whitespace-pre-wrap text-gray-700 leading-relaxed">
            {notice.content}
          </div>

          {user.role === 'admin' && (
            <div className="flex gap-2 mt-8 pt-6 border-t">
              <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition">
                수정
              </button>
              <button className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition">
                삭제
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
