'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import TierBadge from '@/components/TierBadge';
import StatsTable from '@/components/StatsTable';
import PointChart from '@/components/PointChart';
import { getCurrentUser } from '@/lib/auth';
import { getPlayerById, getPlayerRecords, getGameById, getTierColor } from '@/lib/data';
import { Player, PlayerLeagueRecord, User } from '@/lib/types';

export default function PlayerDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [player, setPlayer] = useState<Player | null>(null);
  const [records, setRecords] = useState<PlayerLeagueRecord[]>([]);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u) { router.replace('/login'); return; }
    setUser(u);

    const p = getPlayerById(params.playerId as string);
    if (!p) { router.replace('/players'); return; }
    setPlayer(p);
    setRecords(getPlayerRecords(p.id));
  }, [router, params.playerId]);

  if (!user || !player) return null;

  const canViewDetail = user.role === 'admin' || user.role === 'membership';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/players" className="hover:text-blue-600">선수 조회</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{player.name}</span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold">{player.name}</h1>
              <p className="text-gray-500 text-sm mt-1">회원번호: {player.memberNumber}</p>
              <p className="text-gray-500 text-sm">생년월일: {player.birthDate}</p>
              <p className="text-gray-500 text-sm">참여 종목: {records.length}개</p>
            </div>
            {canViewDetail && (
              <Link href={`/report/${player.id}`} className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-medium rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition shadow">
                리포트 생성
              </Link>
            )}
          </div>
        </div>

        {records.map(record => {
          const game = getGameById(record.gameId);
          const league = game?.leagues.find(l => l.id === record.leagueId);

          return (
            <div key={`${record.gameId}-${record.leagueId}`} className="bg-white rounded-2xl shadow-sm border mb-6 overflow-hidden">
              <div className="bg-gradient-to-r from-[#1a237e] to-[#0f3460] text-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold">{game?.name} / {league?.name}</h2>
                  </div>
                  <TierBadge tier={record.tier} size="lg" />
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500">현재 포인트</p>
                    <p className="text-xl font-bold" style={{ color: getTierColor(record.tier) }}>{record.currentPoints}</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500">다음 레벨</p>
                    <p className="text-xl font-bold text-gray-400">{record.nextTierPoints}</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500">총 경기수</p>
                    <p className="text-xl font-bold">{record.totalGames}</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500">필요 포인트</p>
                    <p className="text-xl font-bold text-red-500">{record.nextTierPoints - record.currentPoints}</p>
                  </div>
                </div>

                {canViewDetail && (
                  <>
                    <div className="mb-6">
                      <h3 className="font-bold mb-3">세부 기록 (전체 평균)</h3>
                      <StatsTable stats={record.stats} />
                    </div>

                    <div className="mb-6">
                      <h3 className="font-bold mb-3">대회별 기록</h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="bg-gray-50 border-b">
                              <th className="text-left py-2 px-3">날짜</th>
                              <th className="text-left py-2 px-3">대회명</th>
                              <th className="text-center py-2 px-3">순위</th>
                              <th className="text-center py-2 px-3">획득 포인트</th>
                              <th className="text-center py-2 px-3">PPG</th>
                              <th className="text-center py-2 px-3">W%</th>
                            </tr>
                          </thead>
                          <tbody>
                            {record.tournaments.map((t, idx) => (
                              <tr key={idx} className="border-b last:border-0 hover:bg-gray-50">
                                <td className="py-2 px-3">{t.date}</td>
                                <td className="py-2 px-3">{t.name}</td>
                                <td className="py-2 px-3 text-center font-medium">{t.rank}</td>
                                <td className="py-2 px-3 text-center">{t.points}</td>
                                <td className="py-2 px-3 text-center">{t.stats.ppg?.toFixed(2)}</td>
                                <td className="py-2 px-3 text-center">{t.stats.winRate?.toFixed(1)}%</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <PointChart data={record.pointHistory} />
                  </>
                )}

                {!canViewDetail && (
                  <div className="text-center py-8 text-gray-400">
                    <p>세부 기록은 지도사 또는 관리자만 조회할 수 있습니다.</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
