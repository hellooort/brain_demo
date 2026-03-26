'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/auth';
import { players, users } from '@/lib/data';

export default function AdminPlayersPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newBirth, setNewBirth] = useState('');
  const [newMembership, setNewMembership] = useState('');

  useEffect(() => {
    const u = getCurrentUser();
    if (!u || u.role !== 'admin') { router.replace('/login'); return; }
    setReady(true);
  }, [router]);

  if (!ready) return null;

  const memberships = users.filter(u => u.role === 'membership');

  const handleCreate = () => {
    if (!newName || !newBirth) return;
    alert(`선수 "${newName}" 이(가) 등록되었습니다. (데모)`);
    setShowCreateModal(false);
    setNewName('');
    setNewBirth('');
    setNewMembership('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">선수 관리</h1>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-medium rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition"
          >
            선수 등록
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-sm text-gray-500 border-b">
                <th className="text-left py-3 px-4">이름</th>
                <th className="text-left py-3 px-4">회원번호</th>
                <th className="text-left py-3 px-4">생년월일</th>
                <th className="text-left py-3 px-4">소속 지도사</th>
                <th className="text-left py-3 px-4">등록일</th>
                <th className="text-center py-3 px-4">관리</th>
              </tr>
            </thead>
            <tbody>
              {players.map(player => {
                const membership = users.find(u => u.assignedPlayerIds?.includes(player.id));
                return (
                  <tr key={player.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{player.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{player.memberNumber}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{player.birthDate}</td>
                    <td className="py-3 px-4 text-sm">
                      {membership ? (
                        <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium">{membership.name}</span>
                      ) : (
                        <span className="text-gray-400 text-xs">미배정</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">{player.registeredAt}</td>
                    <td className="py-3 px-4 text-center">
                      <button className="px-2 py-1 bg-gray-100 rounded text-xs hover:bg-gray-200 transition">수정</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md">
              <h2 className="text-lg font-bold mb-4">선수 등록</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">이름</label>
                  <input type="text" value={newName} onChange={e => setNewName(e.target.value)} className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500/50" placeholder="선수 이름" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">생년월일</label>
                  <input type="date" value={newBirth} onChange={e => setNewBirth(e.target.value)} className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500/50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">소속 지도사 (멤버십)</label>
                  <select value={newMembership} onChange={e => setNewMembership(e.target.value)} className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500/50">
                    <option value="">선택 안함</option>
                    {memberships.map(m => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-2 justify-end mt-6">
                <button onClick={() => setShowCreateModal(false)} className="px-4 py-2 bg-gray-100 rounded-xl text-sm hover:bg-gray-200 transition">취소</button>
                <button onClick={handleCreate} disabled={!newName || !newBirth} className="px-4 py-2 bg-yellow-500 text-white rounded-xl text-sm font-medium hover:bg-yellow-400 transition disabled:opacity-50">등록</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
