'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/auth';
import { players } from '@/lib/data';
import { Player, User } from '@/lib/types';

export default function PlayersPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [search, setSearch] = useState('');
  const [searchType, setSearchType] = useState<'name' | 'number'>('name');

  useEffect(() => {
    const u = getCurrentUser();
    if (!u) { router.replace('/login'); return; }
    setUser(u);
  }, [router]);

  if (!user) return null;

  let visiblePlayers: Player[];
  if (user.role === 'membership') {
    visiblePlayers = players.filter(p => user.assignedPlayerIds?.includes(p.id));
  } else {
    visiblePlayers = players;
  }

  const filtered = visiblePlayers.filter(p => {
    if (!search) return true;
    if (searchType === 'name') return p.name.includes(search);
    return p.memberNumber.includes(search);
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">선수 조회</h1>

        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex gap-2">
              <button
                onClick={() => setSearchType('name')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${searchType === 'name' ? 'bg-[#1a237e] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                이름
              </button>
              <button
                onClick={() => setSearchType('number')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${searchType === 'number' ? 'bg-[#1a237e] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                회원번호
              </button>
            </div>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={searchType === 'name' ? '선수 이름을 입력하세요' : '회원번호를 입력하세요'}
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-sm text-gray-500 border-b">
                <th className="text-left py-3 px-4">이름</th>
                <th className="text-left py-3 px-4">회원번호</th>
                <th className="text-left py-3 px-4">생년월일</th>
                <th className="text-left py-3 px-4">등록일</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(player => (
                <tr key={player.id} className="border-b last:border-0 hover:bg-gray-50 transition">
                  <td className="py-3 px-4">
                    <Link href={`/players/${player.id}`} className="font-medium text-blue-600 hover:underline">
                      {player.name}
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">{player.memberNumber}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{player.birthDate}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{player.registeredAt}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={4} className="py-8 text-center text-gray-400">검색 결과가 없습니다.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
