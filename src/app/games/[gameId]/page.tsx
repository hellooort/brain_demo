'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/auth';
import { getGameById } from '@/lib/data';
import { Game } from '@/lib/types';

export default function GameDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [game, setGame] = useState<Game | null>(null);

  useEffect(() => {
    if (!getCurrentUser()) { router.replace('/login'); return; }
    const g = getGameById(params.gameId as string);
    if (!g) { router.replace('/games'); return; }
    setGame(g);
  }, [router, params.gameId]);

  if (!game) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/games" className="hover:text-blue-600">종목</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{game.name}</span>
        </div>

        <div className="mb-8">
          <h1 className="text-2xl font-bold">{game.name}</h1>
          <p className="text-gray-500 mt-1">{game.description}</p>
        </div>

        <h2 className="text-lg font-bold mb-4">리그 선택</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {game.leagues.map(league => (
            <Link key={league.id} href={`/games/${game.id}/${league.id}`} className="group">
              <div className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-lg hover:border-yellow-300 transition">
                <h3 className="text-lg font-bold group-hover:text-yellow-600 transition">{league.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{league.description}</p>
                <div className="mt-4 text-sm text-blue-600">선수 목록 보기 →</div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
