'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import TierBadge from '@/components/TierBadge';
import { getCurrentUser } from '@/lib/auth';
import { getGameById, getLeaguePlayers } from '@/lib/data';
import { Game, League, Player, PlayerLeagueRecord } from '@/lib/types';

export default function LeagueDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [game, setGame] = useState<Game | null>(null);
  const [league, setLeague] = useState<League | null>(null);
  const [leaguePlayers, setLeaguePlayers] = useState<(Player & { record: PlayerLeagueRecord })[]>([]);

  useEffect(() => {
    if (!getCurrentUser()) { router.replace('/login'); return; }
    const g = getGameById(params.gameId as string);
    if (!g) { router.replace('/games'); return; }
    setGame(g);
    const l = g.leagues.find(l => l.id === params.leagueId);
    if (!l) { router.replace(`/games/${g.id}`); return; }
    setLeague(l);
    setLeaguePlayers(getLeaguePlayers(g.id, l.id));
  }, [router, params.gameId, params.leagueId]);

  if (!game || !league) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/games" className="hover:text-blue-600">종목</Link>
          <span>/</span>
          <Link href={`/games/${game.id}`} className="hover:text-blue-600">{game.name}</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{league.name}</span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="bg-gradient-to-r from-[#1a237e] to-[#0f3460] text-white p-6">
            <h1 className="text-2xl font-bold">{game.name} {league.name}</h1>
            <p className="text-white/60 mt-1">총 {leaguePlayers.length}명의 선수</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b">
                  <th className="text-center py-3 px-4 w-16">순위</th>
                  <th className="text-left py-3 px-4">이름</th>
                  <th className="text-left py-3 px-4">회원번호</th>
                  <th className="text-center py-3 px-4">등급</th>
                  <th className="text-center py-3 px-4">포인트</th>
                  <th className="text-center py-3 px-4">경기수</th>
                  <th className="text-center py-3 px-4">승률</th>
                </tr>
              </thead>
              <tbody>
                {leaguePlayers.map((player, idx) => (
                  <tr key={player.id} className="border-b last:border-0 hover:bg-gray-50 transition">
                    <td className="text-center py-4 px-4 font-bold text-lg">
                      {idx < 3 ? ['🥇', '🥈', '🥉'][idx] : idx + 1}
                    </td>
                    <td className="py-4 px-4">
                      <Link href={`/players/${player.id}`} className="font-medium text-blue-600 hover:underline">
                        {player.name}
                      </Link>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-500">{player.memberNumber}</td>
                    <td className="py-4 px-4 text-center">
                      <TierBadge tier={player.record.tier} size="sm" />
                    </td>
                    <td className="py-4 px-4 text-center font-medium">{player.record.currentPoints}</td>
                    <td className="py-4 px-4 text-center text-sm">{player.record.totalGames}</td>
                    <td className="py-4 px-4 text-center text-sm">{player.record.stats.winRate.toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
