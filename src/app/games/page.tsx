'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/auth';
import { games } from '@/lib/data';

export default function GamesPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!getCurrentUser()) { router.replace('/login'); return; }
    setReady(true);
  }, [router]);

  if (!ready) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">종목 선택</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {games.map(game => (
            <Link key={game.id} href={`/games/${game.id}`} className="group">
              <div className="bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-lg hover:border-yellow-300 transition">
                <div className="h-48 bg-gradient-to-br from-[#1a237e] to-[#0f3460] flex items-center justify-center">
                  <span className="text-5xl font-bold text-white/20">{game.name.charAt(0)}</span>
                </div>
                <div className="p-5">
                  <h2 className="text-xl font-bold group-hover:text-yellow-600 transition">{game.name}</h2>
                  <p className="text-sm text-gray-500 mt-1">{game.description}</p>
                  <div className="mt-3 flex gap-2">
                    {game.leagues.map(league => (
                      <span key={league.id} className="px-2 py-1 bg-gray-100 rounded-lg text-xs text-gray-600">
                        {league.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
