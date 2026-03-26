'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/auth';
import { notices } from '@/lib/data';
import { User } from '@/lib/types';

export default function NoticesPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u) { router.replace('/login'); return; }
    setUser(u);
  }, [router]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">공지사항</h1>
          {user.role === 'admin' && (
            <Link href="/notices/create" className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-medium rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition">
              새 공지 작성
            </Link>
          )}
        </div>

        <div className="space-y-4">
          {notices.map(notice => (
            <Link key={notice.id} href={`/notices/${notice.id}`} className="block group">
              <div className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md hover:border-yellow-300 transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h2 className="font-bold text-lg group-hover:text-yellow-600 transition">{notice.title}</h2>
                    <p className="text-gray-500 text-sm mt-2 line-clamp-2">{notice.content}</p>
                  </div>
                  {notice.imageUrl && (
                    <div className="w-20 h-20 bg-gray-100 rounded-xl ml-4 flex items-center justify-center text-2xl flex-shrink-0">
                      📷
                    </div>
                  )}
                </div>
                <div className="mt-3 text-xs text-gray-400">
                  {notice.createdAt}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
