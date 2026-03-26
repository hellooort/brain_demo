'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/auth';
import { users, players } from '@/lib/data';

export default function AdminMembersPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u || u.role !== 'admin') { router.replace('/login'); return; }
    setReady(true);
  }, [router]);

  if (!ready) return null;

  const memberships = users.filter(u => u.role === 'membership');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">멤버십 관리</h1>
          <button className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-medium rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition">
            멤버십 등록
          </button>
        </div>

        <div className="space-y-4">
          {memberships.map(member => {
            const memberPlayers = players.filter(p => member.assignedPlayerIds?.includes(p.id));
            const isExpired = member.membershipExpiry ? new Date(member.membershipExpiry) < new Date() : false;

            return (
              <div key={member.id} className="bg-white rounded-2xl shadow-sm border p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-bold">{member.name}</h2>
                    <p className="text-sm text-gray-500">ID: {member.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">멤버십 만료일</p>
                    <p className={`font-medium ${isExpired ? 'text-red-500' : 'text-green-600'}`}>
                      {member.membershipExpiry || '미설정'}
                    </p>
                    {!isExpired && member.membershipExpiry && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">활성</span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">소속 선수 ({memberPlayers.length}명)</p>
                  <div className="flex flex-wrap gap-2">
                    {memberPlayers.map(p => (
                      <span key={p.id} className="px-3 py-1 bg-gray-100 rounded-lg text-sm">{p.name}</span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t">
                  <button className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium hover:bg-blue-100 transition">
                    기한 수정
                  </button>
                  <button className="px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-100 transition">
                    선수 배정
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
