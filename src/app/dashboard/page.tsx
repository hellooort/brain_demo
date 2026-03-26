'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { getCurrentUser } from '@/lib/auth';
import { User } from '@/lib/types';
import { games, players, notices, levelCardRequests, getPlayerRecords } from '@/lib/data';

export default function DashboardPage() {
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
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">안녕하세요, {user.name}님</h1>
          <p className="text-gray-500 mt-1">KbSF 대회 기록 및 리포트 플랫폼에 오신 것을 환영합니다.</p>
        </div>

        {user.role === 'admin' && <AdminDashboard />}
        {user.role === 'membership' && <MembershipDashboard user={user} />}
        {user.role === 'player' && <PlayerDashboard user={user} />}
      </main>
    </div>
  );
}

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="종목 수" value={games.length.toString()} color="blue" />
        <StatCard title="총 선수 수" value={players.length.toString()} color="green" />
        <StatCard title="공지사항" value={notices.length.toString()} color="yellow" />
        <StatCard title="레벨카드 신청" value={levelCardRequests.filter(r => r.status === 'pending').length.toString()} color="red" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <QuickActionCard href="/upload" title="데이터 업로드" desc="엑셀 파일로 대회 기록을 업로드합니다" icon="📤" />
        <QuickActionCard href="/admin/players" title="선수 관리" desc="선수 등록 및 소속 배정을 관리합니다" icon="👥" />
        <QuickActionCard href="/admin/members" title="멤버십 관리" desc="지도사 멤버십을 관리합니다" icon="🏅" />
        <QuickActionCard href="/notices/create" title="공지 작성" desc="대회 소식이나 공지사항을 작성합니다" icon="📝" />
        <QuickActionCard href="/games" title="종목/리그 조회" desc="종목별 리그 현황을 확인합니다" icon="🎯" />
        <QuickActionCard href="/level-card" title="레벨카드 관리" desc="레벨카드 신청 내역을 확인합니다" icon="💳" />
      </div>
    </div>
  );
}

function MembershipDashboard({ user }: { user: User }) {
  const myPlayers = players.filter(p => user.assignedPlayerIds?.includes(p.id));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="소속 선수" value={myPlayers.length.toString()} color="blue" />
        <StatCard title="멤버십 만료일" value={user.membershipExpiry || '-'} color="yellow" />
        <StatCard title="레벨카드 신청" value={levelCardRequests.filter(r => r.requestedBy === user.id).length.toString()} color="green" />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">내 소속 선수</h2>
          <Link href="/players" className="text-sm text-blue-600 hover:underline">전체보기</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-sm text-gray-500">
                <th className="text-left py-2 px-3">번호</th>
                <th className="text-left py-2 px-3">이름</th>
                <th className="text-left py-2 px-3">회원번호</th>
                <th className="text-center py-2 px-3">리포트</th>
                <th className="text-center py-2 px-3">레벨카드</th>
              </tr>
            </thead>
            <tbody>
              {myPlayers.map((player, idx) => (
                <tr key={player.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="py-3 px-3 text-sm">{idx + 1}</td>
                  <td className="py-3 px-3 font-medium">
                    <Link href={`/players/${player.id}`} className="text-blue-600 hover:underline">{player.name}</Link>
                  </td>
                  <td className="py-3 px-3 text-sm text-gray-500">{player.memberNumber}</td>
                  <td className="py-3 px-3 text-center">
                    <Link href={`/report/${player.id}`} className="inline-block px-3 py-1 bg-orange-500 text-white text-xs rounded-lg hover:bg-orange-600 transition">
                      리포트
                    </Link>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <Link href={`/level-card?player=${player.id}`} className="inline-block px-3 py-1 bg-orange-500 text-white text-xs rounded-lg hover:bg-orange-600 transition">
                      신청
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PlayerDashboard({ user }: { user: User }) {
  const player = players.find(p => p.id === user.id);
  const records = player ? getPlayerRecords(player.id) : [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="참여 리그" value={records.length.toString()} color="blue" />
        <StatCard title="총 경기 수" value={records.reduce((sum, r) => sum + r.totalGames, 0).toString()} color="green" />
        <StatCard title="최고 등급" value={records.length > 0 ? records.sort((a, b) => tierOrder(b.tier) - tierOrder(a.tier))[0].tier : '-'} color="yellow" />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border p-6">
        <h2 className="text-lg font-bold mb-4">내 기본 기록</h2>
        {records.length === 0 ? (
          <p className="text-gray-500">참여한 리그가 없습니다.</p>
        ) : (
          <div className="space-y-3">
            {records.map(record => {
              const game = games.find(g => g.id === record.gameId);
              const league = game?.leagues.find(l => l.id === record.leagueId);
              return (
                <Link key={`${record.gameId}-${record.leagueId}`} href={`/players/${user.id}`} className="block p-4 border rounded-xl hover:bg-gray-50 transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium">{game?.name}</span>
                      <span className="text-gray-500 ml-2 text-sm">{league?.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm" style={{ color: tierColorMap[record.tier] || '#888' }}>{record.tier}</span>
                      <span className="text-sm text-gray-500">{record.currentPoints}pts</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

const tierColorMap: Record<string, string> = {
  GOLD: '#ffd700', SILVER: '#c0c0c0', BRONZE: '#cd7f32',
  PLATINUM: '#e5e4e2', DIAMOND: '#b9f2ff', MASTER: '#ff6b6b',
};

function tierOrder(tier: string): number {
  const order: Record<string, number> = { UNRANKED: 0, BRONZE: 1, SILVER: 2, GOLD: 3, PLATINUM: 4, DIAMOND: 5, MASTER: 6 };
  return order[tier] || 0;
}

function StatCard({ title, value, color }: { title: string; value: string; color: string }) {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 border-blue-200',
    green: 'bg-green-50 border-green-200',
    yellow: 'bg-yellow-50 border-yellow-200',
    red: 'bg-red-50 border-red-200',
  };
  return (
    <div className={`rounded-2xl border p-5 ${colorClasses[color]}`}>
      <p className="text-sm text-gray-500 mb-1">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

function QuickActionCard({ href, title, desc, icon }: { href: string; title: string; desc: string; icon: string }) {
  return (
    <Link href={href} className="block bg-white rounded-2xl shadow-sm border p-5 hover:shadow-md hover:border-yellow-300 transition group">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-bold group-hover:text-yellow-600 transition">{title}</h3>
      <p className="text-sm text-gray-500 mt-1">{desc}</p>
    </Link>
  );
}
