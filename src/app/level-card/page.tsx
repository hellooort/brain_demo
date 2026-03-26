'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import TierBadge from '@/components/TierBadge';
import { getCurrentUser } from '@/lib/auth';
import { levelCardRequests, players, games, getPlayerRecords } from '@/lib/data';
import { User, LevelCardRequest } from '@/lib/types';

export default function LevelCardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState('');
  const [requests, setRequests] = useState<LevelCardRequest[]>(levelCardRequests);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u) { router.replace('/login'); return; }
    setUser(u);
  }, [router]);

  if (!user) return null;

  const isAdmin = user.role === 'admin';
  const isMembership = user.role === 'membership';

  const myRequests = isAdmin ? requests : requests.filter(r => r.requestedBy === user.id);
  const myPlayers = players.filter(p => user.assignedPlayerIds?.includes(p.id));

  const handleRequest = () => {
    if (!selectedPlayer) return;
    const player = players.find(p => p.id === selectedPlayer);
    const records = getPlayerRecords(selectedPlayer);
    if (!player || records.length === 0) return;

    const bestRecord = records.sort((a, b) => b.currentPoints - a.currentPoints)[0];
    const newRequest: LevelCardRequest = {
      id: `lcr-${Date.now()}`,
      playerId: player.id,
      playerName: player.name,
      gameId: bestRecord.gameId,
      leagueId: bestRecord.leagueId,
      tier: bestRecord.tier,
      requestedBy: user.id,
      requestedAt: new Date().toISOString().split('T')[0],
      status: 'pending',
    };

    setRequests([...requests, newRequest]);
    setShowRequestModal(false);
    setSelectedPlayer('');
  };

  const statusLabels: Record<string, { text: string; color: string }> = {
    pending: { text: '대기', color: 'bg-yellow-100 text-yellow-700' },
    approved: { text: '승인', color: 'bg-green-100 text-green-700' },
    rejected: { text: '거절', color: 'bg-red-100 text-red-700' },
    completed: { text: '완료', color: 'bg-blue-100 text-blue-700' },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">레벨카드 {isAdmin ? '관리' : '신청'}</h1>
          {isMembership && (
            <button
              onClick={() => setShowRequestModal(true)}
              className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-medium rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition"
            >
              레벨카드 신청
            </button>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-sm text-gray-500 border-b">
                <th className="text-left py-3 px-4">선수명</th>
                <th className="text-left py-3 px-4">종목</th>
                <th className="text-center py-3 px-4">등급</th>
                <th className="text-center py-3 px-4">신청일</th>
                <th className="text-center py-3 px-4">상태</th>
                {isAdmin && <th className="text-center py-3 px-4">관리</th>}
              </tr>
            </thead>
            <tbody>
              {myRequests.map(req => {
                const game = games.find(g => g.id === req.gameId);
                const league = game?.leagues.find(l => l.id === req.leagueId);
                const status = statusLabels[req.status];

                return (
                  <tr key={req.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{req.playerName}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{game?.name} {league?.name}</td>
                    <td className="py-3 px-4 text-center"><TierBadge tier={req.tier} size="sm" /></td>
                    <td className="py-3 px-4 text-center text-sm text-gray-500">{req.requestedAt}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-block px-2 py-1 rounded-lg text-xs font-medium ${status.color}`}>{status.text}</span>
                    </td>
                    {isAdmin && (
                      <td className="py-3 px-4 text-center">
                        {req.status === 'pending' && (
                          <div className="flex gap-1 justify-center">
                            <button
                              onClick={() => setRequests(rs => rs.map(r => r.id === req.id ? { ...r, status: 'approved' } : r))}
                              className="px-2 py-1 bg-green-50 text-green-600 rounded text-xs hover:bg-green-100"
                            >
                              승인
                            </button>
                            <button
                              onClick={() => setRequests(rs => rs.map(r => r.id === req.id ? { ...r, status: 'rejected' } : r))}
                              className="px-2 py-1 bg-red-50 text-red-600 rounded text-xs hover:bg-red-100"
                            >
                              거절
                            </button>
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
              {myRequests.length === 0 && (
                <tr><td colSpan={6} className="py-8 text-center text-gray-400">신청 내역이 없습니다.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {showRequestModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md">
              <h2 className="text-lg font-bold mb-4">레벨카드 신청</h2>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">선수 선택</label>
                <select
                  value={selectedPlayer}
                  onChange={e => setSelectedPlayer(e.target.value)}
                  className="w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                >
                  <option value="">선수를 선택하세요</option>
                  {myPlayers.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.memberNumber})</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2 justify-end">
                <button onClick={() => setShowRequestModal(false)} className="px-4 py-2 bg-gray-100 rounded-xl text-sm hover:bg-gray-200 transition">
                  취소
                </button>
                <button onClick={handleRequest} disabled={!selectedPlayer} className="px-4 py-2 bg-yellow-500 text-white rounded-xl text-sm font-medium hover:bg-yellow-400 transition disabled:opacity-50">
                  신청
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
