'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import TierBadge from '@/components/TierBadge';
import StatsTable from '@/components/StatsTable';
import PointChart from '@/components/PointChart';
import { getCurrentUser } from '@/lib/auth';
import { getPlayerById, getPlayerRecords, getGameById, getTierColor } from '@/lib/data';
import { Player, PlayerLeagueRecord, User } from '@/lib/types';

export default function ReportPage() {
  const router = useRouter();
  const params = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [player, setPlayer] = useState<Player | null>(null);
  const [records, setRecords] = useState<PlayerLeagueRecord[]>([]);
  const [generating, setGenerating] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u || u.role === 'player') { router.replace('/login'); return; }
    setUser(u);

    const p = getPlayerById(params.playerId as string);
    if (!p) { router.replace('/players'); return; }
    setPlayer(p);
    setRecords(getPlayerRecords(p.id));
  }, [router, params.playerId]);

  const handlePrint = () => {
    window.print();
  };

  const handlePDFDownload = async () => {
    setGenerating(true);
    try {
      const html2canvas = (await import('html2canvas')).default;
      const { jsPDF } = await import('jspdf');

      const element = reportRef.current;
      if (!element) return;

      const pages = element.querySelectorAll('.report-page');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = 210;
      const pdfHeight = 297;

      for (let i = 0; i < pages.length; i++) {
        if (i > 0) pdf.addPage();

        const canvas = await html2canvas(pages[i] as HTMLElement, {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff',
        });

        const imgData = canvas.toDataURL('image/png');
        const imgWidth = pdfWidth;
        const imgHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, Math.min(imgHeight, pdfHeight));
      }

      pdf.save(`${player?.name}_통합보고서.pdf`);
    } catch (err) {
      console.error('PDF 생성 오류:', err);
      alert('PDF 생성 중 오류가 발생했습니다. 인쇄 기능을 사용해주세요.');
    } finally {
      setGenerating(false);
    }
  };

  if (!user || !player) return null;

  const today = new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="no-print">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm">
            <div>
              <h1 className="font-bold">{player.name} 선수 통합 보고서</h1>
              <p className="text-sm text-gray-500">미리보기 — 총 {1 + records.length}페이지</p>
            </div>
            <div className="flex gap-2">
              <button onClick={handlePrint} className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
                🖨️ 인쇄
              </button>
              <button
                onClick={handlePDFDownload}
                disabled={generating}
                className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg text-sm font-medium hover:from-yellow-400 hover:to-yellow-500 transition disabled:opacity-50"
              >
                {generating ? '생성 중...' : '📄 PDF 다운로드'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div ref={reportRef} className="max-w-4xl mx-auto px-4 pb-8">
        {/* Page 1: Summary */}
        <div className="report-page bg-white rounded-xl shadow-sm mb-6 overflow-hidden" style={{ minHeight: '29.7cm' }}>
          <div className="bg-gradient-to-r from-[#1a237e] to-[#0f3460] text-white p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center font-bold text-lg text-[#1a1a2e]">
                  SCL
                </div>
                <div>
                  <div className="text-sm opacity-60">KbSF</div>
                  <div className="text-xs opacity-40">Korea boardgame Sports Federation</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm opacity-60">SCL</div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="text-center mb-12">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">선수 통합 보고서</h1>
              <p className="text-gray-500">Player Integrated Report</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 mb-8">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">선수 이름</p>
                  <p className="text-xl font-bold">{player.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">회원 번호</p>
                  <p className="text-xl font-bold">{player.memberNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">생년월일</p>
                  <p className="text-lg font-medium">{player.birthDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">보고서 발행일</p>
                  <p className="text-lg font-medium">{today}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center bg-blue-50 rounded-2xl p-6">
                <p className="text-4xl font-bold text-blue-600">{records.length}</p>
                <p className="text-sm text-gray-500 mt-2">참여 리그</p>
              </div>
              <div className="text-center bg-green-50 rounded-2xl p-6">
                <p className="text-4xl font-bold text-green-600">{new Set(records.map(r => r.gameId)).size}</p>
                <p className="text-sm text-gray-500 mt-2">참여 종목</p>
              </div>
              <div className="text-center bg-yellow-50 rounded-2xl p-6">
                <p className="text-4xl font-bold text-yellow-600">{records.reduce((sum, r) => sum + r.totalGames, 0)}</p>
                <p className="text-sm text-gray-500 mt-2">총 경기 수</p>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-lg font-bold mb-4">참여 리그 요약</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#1a237e] text-white">
                      <th className="py-2 px-3 text-left">종목</th>
                      <th className="py-2 px-3 text-left">리그</th>
                      <th className="py-2 px-3 text-center">등급</th>
                      <th className="py-2 px-3 text-center">포인트</th>
                      <th className="py-2 px-3 text-center">경기수</th>
                      <th className="py-2 px-3 text-center">순위</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map(record => {
                      const game = getGameById(record.gameId);
                      const league = game?.leagues.find(l => l.id === record.leagueId);
                      return (
                        <tr key={`${record.gameId}-${record.leagueId}`} className="border-b">
                          <td className="py-2 px-3 font-medium">{game?.name}</td>
                          <td className="py-2 px-3">{league?.name}</td>
                          <td className="py-2 px-3 text-center">
                            <span style={{ color: getTierColor(record.tier) }} className="font-bold">{record.tier}</span>
                          </td>
                          <td className="py-2 px-3 text-center font-medium">{record.currentPoints}</td>
                          <td className="py-2 px-3 text-center">{record.totalGames}</td>
                          <td className="py-2 px-3 text-center">{record.rank || '-'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Page 2+: Per-league details */}
        {records.map((record, pageIdx) => {
          const game = getGameById(record.gameId);
          const league = game?.leagues.find(l => l.id === record.leagueId);
          const remaining = record.nextTierPoints - record.currentPoints;

          return (
            <div key={`${record.gameId}-${record.leagueId}`} className="report-page bg-white rounded-xl shadow-sm mb-6 overflow-hidden" style={{ minHeight: '29.7cm' }}>
              <div className="bg-gradient-to-r from-[#1a237e] to-[#0f3460] text-white p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center font-bold text-xs text-[#1a1a2e]">
                      SCL
                    </div>
                    <span className="text-sm opacity-60">KbSF</span>
                  </div>
                  <div className="text-right text-sm opacity-60">SCL</div>
                </div>
              </div>

              <div className="p-6">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold">{game?.name}</h2>
                  <p className="text-gray-500">{league?.name}</p>
                </div>

                <div className="text-center mb-6">
                  <span className="text-4xl font-black" style={{ color: getTierColor(record.tier) }}>
                    {record.tier}
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 mb-6 text-sm">
                  <span className="text-gray-500">현재점수</span>
                  <span className="font-bold text-lg">{record.currentPoints}</span>
                  <span className="text-gray-400">▶</span>
                  <span className="text-gray-500">다음레벨<br />필요점수</span>
                  <span className="font-bold text-lg text-red-500">{remaining}</span>
                </div>

                <div className="mb-6">
                  <table className="w-full text-xs border border-gray-300">
                    <thead>
                      <tr className="bg-blue-100">
                        <th className="border border-gray-300 px-1.5 py-1">리그종류</th>
                        <th className="border border-gray-300 px-1.5 py-1">L포인트</th>
                        <th className="border border-gray-300 px-1.5 py-1">게임횟수</th>
                        <th className="border border-gray-300 px-1.5 py-1">총포인트</th>
                        <th className="border border-gray-300 px-1.5 py-1">승점집계</th>
                        <th className="border border-gray-300 px-1.5 py-1">카드수</th>
                        <th className="border border-gray-300 px-1.5 py-1">L1C</th>
                        <th className="border border-gray-300 px-1.5 py-1">L2C</th>
                        <th className="border border-gray-300 px-1.5 py-1">L3C</th>
                        <th className="border border-gray-300 px-1.5 py-1">귀족수</th>
                        <th className="border border-gray-300 px-1.5 py-1">손카드</th>
                        <th className="border border-gray-300 px-1.5 py-1">1등횟수</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white">
                        <td className="border border-gray-300 px-1.5 py-1 text-center">전체</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.ppg * record.totalGames / 5).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.ppg * 3.2).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.ppg * 10.5).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.ppg * 10.6).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.cpg * 3.4).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.l1pg * 10.6).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.l2pg * 10.0).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.l3pg * 10.5).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{record.stats.npg.toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.hcpg * 10).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.winRate / 10).toFixed(1)}</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-1.5 py-1 text-center">리그<br/>평균</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.ppg * 0.9 * record.totalGames / 5).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.ppg * 2.8).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.ppg * 9.2).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.ppg * 9.5).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.cpg * 3.0).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.l1pg * 9.8).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.l2pg * 9.3).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.l3pg * 9.7).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.npg * 0.85).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.hcpg * 9).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.winRate / 10.5).toFixed(1)}</td>
                      </tr>
                      <tr className="bg-yellow-50 font-bold">
                        <td className="border border-gray-300 px-1.5 py-1 text-center">활아인</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{record.currentPoints.toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{record.totalGames.toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.ppg * record.totalGames).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.cpg * record.totalGames).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.cpg * record.totalGames * 0.34).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.l1pg * record.totalGames).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.l2pg * record.totalGames).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.l3pg * record.totalGames).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.npg * record.totalGames).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.hcpg * record.totalGames).toFixed(1)}</td>
                        <td className="border border-gray-300 px-1.5 py-1 text-center">{(record.stats.winRate * record.totalGames / 100).toFixed(1)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mb-6">
                  <StatsTable stats={record.stats} />
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-bold mb-2">대회별 포인트 기록</h3>
                  <table className="w-full text-xs border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-2 py-1">날짜</th>
                        <th className="border border-gray-300 px-2 py-1">포인트획득</th>
                        <th className="border border-gray-300 px-2 py-1">누적포인트</th>
                      </tr>
                    </thead>
                    <tbody>
                      {record.pointHistory.map((ph, i) => (
                        <tr key={i}>
                          <td className="border border-gray-300 px-2 py-1 text-center">{ph.date.replace(/-/g, '').slice(2)}</td>
                          <td className="border border-gray-300 px-2 py-1 text-center">{ph.pointsEarned}</td>
                          <td className="border border-gray-300 px-2 py-1 text-center">{ph.cumulative}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <PointChart data={record.pointHistory} title="SCL포인트" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
