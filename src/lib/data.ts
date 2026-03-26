import { User, Game, Player, PlayerLeagueRecord, Notice, LevelCardRequest } from './types';

export const users: User[] = [
  {
    id: 'admin-001',
    name: '서진규',
    role: 'admin',
    email: 'admin@kbsf.or.kr',
  },
  {
    id: 'membership-001',
    name: '김나은',
    role: 'membership',
    membershipExpiry: '2027-03-02',
    assignedPlayerIds: ['player-001', 'player-002', 'player-003', 'player-004', 'player-005', 'player-006', 'player-007'],
  },
  {
    id: 'membership-002',
    name: '박지훈',
    role: 'membership',
    membershipExpiry: '2027-06-15',
    assignedPlayerIds: ['player-008', 'player-009', 'player-010'],
  },
  {
    id: 'player-001',
    name: '강백호',
    role: 'player',
  },
];

export const games: Game[] = [
  {
    id: 'game-splendor',
    name: '스플렌더',
    imageUrl: '/images/splendor.jpg',
    description: '보석 수집 전략 보드게임',
    leagues: [
      { id: 'league-elem', gameId: 'game-splendor', name: '초등부 리그', description: '초등학생 대상' },
      { id: 'league-general', gameId: 'game-splendor', name: '일반부 리그', description: '일반인 대상' },
    ],
  },
  {
    id: 'game-rummikub',
    name: '루미큐브',
    imageUrl: '/images/rummikub.jpg',
    description: '숫자 타일 조합 보드게임',
    leagues: [
      { id: 'league-elem', gameId: 'game-rummikub', name: '초등부 리그', description: '초등학생 대상' },
      { id: 'league-youth', gameId: 'game-rummikub', name: '청소년 리그', description: '청소년 대상' },
      { id: 'league-general', gameId: 'game-rummikub', name: '일반부 리그', description: '일반인 대상' },
    ],
  },
  {
    id: 'game-ricochet',
    name: '리코체로보',
    imageUrl: '/images/ricochet.jpg',
    description: '퍼즐 전략 보드게임',
    leagues: [
      { id: 'league-general', gameId: 'game-ricochet', name: '일반부 리그', description: '일반인 대상' },
    ],
  },
];

export const players: Player[] = [
  { id: 'player-001', memberNumber: 'KBF-2024-001', name: '강백호', birthDate: '2014-03-15', registeredAt: '2024-09-01', membershipId: 'membership-001' },
  { id: 'player-002', memberNumber: 'KBF-2024-002', name: '서태웅', birthDate: '2014-07-22', registeredAt: '2024-09-01', membershipId: 'membership-001' },
  { id: 'player-003', memberNumber: 'KBF-2024-003', name: '채치수', birthDate: '2013-01-10', registeredAt: '2024-09-01', membershipId: 'membership-001' },
  { id: 'player-004', memberNumber: 'KBF-2024-004', name: '정대만', birthDate: '2014-11-05', registeredAt: '2024-09-01', membershipId: 'membership-001' },
  { id: 'player-005', memberNumber: 'KBF-2024-005', name: '송태섭', birthDate: '2015-02-18', registeredAt: '2024-09-10', membershipId: 'membership-001' },
  { id: 'player-006', memberNumber: 'KBF-2024-006', name: '권준호', birthDate: '2014-08-30', registeredAt: '2024-09-10', membershipId: 'membership-001' },
  { id: 'player-007', memberNumber: 'KBF-2024-007', name: '이한나', birthDate: '2014-05-12', registeredAt: '2024-09-15', membershipId: 'membership-001' },
  { id: 'player-008', memberNumber: 'KBF-2024-008', name: '김민수', birthDate: '2013-09-20', registeredAt: '2024-10-01', membershipId: 'membership-002' },
  { id: 'player-009', memberNumber: 'KBF-2024-009', name: '이수진', birthDate: '2014-12-03', registeredAt: '2024-10-01', membershipId: 'membership-002' },
  { id: 'player-010', memberNumber: 'KBF-2024-010', name: '박하늘', birthDate: '2015-04-25', registeredAt: '2024-10-15', membershipId: 'membership-002' },
];

export const playerLeagueRecords: PlayerLeagueRecord[] = [
  {
    playerId: 'player-001',
    gameId: 'game-splendor',
    leagueId: 'league-elem',
    tier: 'GOLD',
    currentPoints: 748,
    nextTierPoints: 900,
    totalGames: 40,
    rank: 1,
    stats: { ppg: 9.96, cpg: 9.92, l1pg: 3.28, l2pg: 3.56, l3pg: 3.08, npg: 0.94, pcs: 7.13, hcpg: 0.21, winRate: 28.17 },
    tournaments: [
      { date: '2024-09-13', name: '제1회 SCL 스플렌더 초등부', rank: 3, points: 48, stats: { ppg: 9.2, cpg: 9.5, l1pg: 3.1, l2pg: 3.3, l3pg: 2.9, npg: 0.8, pcs: 6.8, hcpg: 0.18, winRate: 25 } },
      { date: '2024-09-14', name: '제2회 SCL 스플렌더 초등부', rank: 2, points: 95, stats: { ppg: 10.1, cpg: 9.8, l1pg: 3.3, l2pg: 3.6, l3pg: 3.1, npg: 0.9, pcs: 7.2, hcpg: 0.22, winRate: 30 } },
      { date: '2024-09-30', name: '제3회 SCL 스플렌더 초등부', rank: 1, points: 235, stats: { ppg: 10.5, cpg: 10.2, l1pg: 3.5, l2pg: 3.8, l3pg: 3.2, npg: 1.0, pcs: 7.5, hcpg: 0.25, winRate: 32 } },
      { date: '2024-10-10', name: '제4회 SCL 스플렌더 초등부', rank: 1, points: 185, stats: { ppg: 10.0, cpg: 9.95, l1pg: 3.31, l2pg: 3.64, l3pg: 3.01, npg: 0.96, pcs: 7.13, hcpg: 0.22, winRate: 29.01 } },
      { date: '2024-10-10', name: '제5회 SCL 스플렌더 초등부', rank: 2, points: 185, stats: { ppg: 9.97, cpg: 9.45, l1pg: 3.25, l2pg: 3.38, l3pg: 3.83, npg: 0.82, pcs: 7.50, hcpg: 0.07, winRate: 12.50 } },
    ],
    pointHistory: [
      { date: '2024-09-13', pointsEarned: 48, cumulative: 48 },
      { date: '2024-09-14', pointsEarned: 95, cumulative: 143 },
      { date: '2024-09-30', pointsEarned: 235, cumulative: 378 },
      { date: '2024-10-10', pointsEarned: 185, cumulative: 563 },
      { date: '2024-10-10', pointsEarned: 185, cumulative: 748 },
    ],
  },
  {
    playerId: 'player-001',
    gameId: 'game-rummikub',
    leagueId: 'league-elem',
    tier: 'SILVER',
    currentPoints: 320,
    nextTierPoints: 500,
    totalGames: 15,
    rank: 5,
    stats: { ppg: 8.5, cpg: 7.8, l1pg: 2.9, l2pg: 3.1, l3pg: 2.5, npg: 0.7, pcs: 5.2, hcpg: 0.15, winRate: 20 },
    tournaments: [
      { date: '2024-09-20', name: '제1회 SCL 루미큐브 초등부', rank: 5, points: 120, stats: { ppg: 8.0, cpg: 7.5, l1pg: 2.8, l2pg: 3.0, l3pg: 2.3, npg: 0.6, pcs: 5.0, hcpg: 0.12, winRate: 18 } },
      { date: '2024-10-05', name: '제2회 SCL 루미큐브 초등부', rank: 3, points: 200, stats: { ppg: 9.0, cpg: 8.1, l1pg: 3.0, l2pg: 3.2, l3pg: 2.7, npg: 0.8, pcs: 5.4, hcpg: 0.18, winRate: 22 } },
    ],
    pointHistory: [
      { date: '2024-09-20', pointsEarned: 120, cumulative: 120 },
      { date: '2024-10-05', pointsEarned: 200, cumulative: 320 },
    ],
  },
  {
    playerId: 'player-002',
    gameId: 'game-splendor',
    leagueId: 'league-elem',
    tier: 'SILVER',
    currentPoints: 410,
    nextTierPoints: 500,
    totalGames: 25,
    rank: 3,
    stats: { ppg: 8.8, cpg: 8.5, l1pg: 3.0, l2pg: 3.2, l3pg: 2.6, npg: 0.7, pcs: 6.0, hcpg: 0.15, winRate: 22 },
    tournaments: [
      { date: '2024-09-14', name: '제2회 SCL 스플렌더 초등부', rank: 5, points: 60, stats: { ppg: 8.5, cpg: 8.2, l1pg: 2.9, l2pg: 3.1, l3pg: 2.5, npg: 0.6, pcs: 5.8, hcpg: 0.14, winRate: 20 } },
      { date: '2024-09-30', name: '제3회 SCL 스플렌더 초등부', rank: 3, points: 180, stats: { ppg: 9.0, cpg: 8.7, l1pg: 3.1, l2pg: 3.3, l3pg: 2.7, npg: 0.8, pcs: 6.2, hcpg: 0.16, winRate: 24 } },
      { date: '2024-10-10', name: '제4회 SCL 스플렌더 초등부', rank: 4, points: 170, stats: { ppg: 8.9, cpg: 8.6, l1pg: 3.0, l2pg: 3.2, l3pg: 2.6, npg: 0.7, pcs: 6.0, hcpg: 0.15, winRate: 22 } },
    ],
    pointHistory: [
      { date: '2024-09-14', pointsEarned: 60, cumulative: 60 },
      { date: '2024-09-30', pointsEarned: 180, cumulative: 240 },
      { date: '2024-10-10', pointsEarned: 170, cumulative: 410 },
    ],
  },
  ...generateOtherPlayerRecords(),
];

function generateOtherPlayerRecords(): PlayerLeagueRecord[] {
  const otherPlayers = players.filter(p => !['player-001', 'player-002'].includes(p.id));
  const records: PlayerLeagueRecord[] = [];

  otherPlayers.forEach((player, idx) => {
    const tiers: ('BRONZE' | 'SILVER' | 'GOLD')[] = ['BRONZE', 'SILVER', 'BRONZE'];
    const tier = tiers[idx % 3];
    const pts = 100 + idx * 80;

    records.push({
      playerId: player.id,
      gameId: 'game-splendor',
      leagueId: 'league-elem',
      tier,
      currentPoints: pts,
      nextTierPoints: tier === 'BRONZE' ? 300 : tier === 'SILVER' ? 500 : 900,
      totalGames: 10 + idx * 3,
      rank: idx + 4,
      stats: {
        ppg: 7 + Math.random() * 3,
        cpg: 7 + Math.random() * 3,
        l1pg: 2 + Math.random() * 2,
        l2pg: 2 + Math.random() * 2,
        l3pg: 2 + Math.random() * 2,
        npg: 0.5 + Math.random() * 0.5,
        pcs: 4 + Math.random() * 3,
        hcpg: 0.1 + Math.random() * 0.2,
        winRate: 15 + Math.random() * 15,
      },
      tournaments: [
        {
          date: '2024-09-30',
          name: '제3회 SCL 스플렌더 초등부',
          rank: idx + 4,
          points: pts,
          stats: {
            ppg: 7 + Math.random() * 3,
            cpg: 7 + Math.random() * 3,
            l1pg: 2 + Math.random() * 2,
            l2pg: 2 + Math.random() * 2,
            l3pg: 2 + Math.random() * 2,
            npg: 0.5 + Math.random() * 0.5,
            pcs: 4 + Math.random() * 3,
            hcpg: 0.1 + Math.random() * 0.2,
            winRate: 15 + Math.random() * 15,
          },
        },
      ],
      pointHistory: [{ date: '2024-09-30', pointsEarned: pts, cumulative: pts }],
    });
  });

  return records;
}

export const notices: Notice[] = [
  {
    id: 'notice-001',
    title: '제6회 SCL 스플렌더 초등부 리그 안내',
    content: '2024년 11월 10일(토) 제6회 SCL 스플렌더 초등부 리그가 개최됩니다.\n\n장소: KbSF 공식 경기장\n시간: 오후 2시~6시\n참가비: 무료\n\n많은 참여 부탁드립니다.',
    imageUrl: '/images/tournament.jpg',
    createdAt: '2024-10-20',
    updatedAt: '2024-10-20',
    authorId: 'admin-001',
  },
  {
    id: 'notice-002',
    title: '루미큐브 청소년 리그 신설 안내',
    content: '2024년 11월부터 루미큐브 청소년 리그가 신설됩니다.\n\n대상: 중학생~고등학생\n정기 대회: 매월 셋째 주 토요일\n\n자세한 사항은 각 지도사에게 문의하세요.',
    createdAt: '2024-10-15',
    updatedAt: '2024-10-15',
    authorId: 'admin-001',
  },
  {
    id: 'notice-003',
    title: '레벨카드 디자인 리뉴얼 안내',
    content: '기존 레벨카드의 디자인이 리뉴얼되었습니다.\n새로운 디자인은 각 티어별 고유 색상과 로고가 적용됩니다.\n\n기존 카드는 계속 사용 가능하며, 신규 발급분부터 적용됩니다.',
    createdAt: '2024-10-10',
    updatedAt: '2024-10-10',
    authorId: 'admin-001',
  },
];

export const levelCardRequests: LevelCardRequest[] = [
  {
    id: 'lcr-001',
    playerId: 'player-001',
    playerName: '강백호',
    gameId: 'game-splendor',
    leagueId: 'league-elem',
    tier: 'GOLD',
    requestedBy: 'membership-001',
    requestedAt: '2024-10-15',
    status: 'approved',
  },
  {
    id: 'lcr-002',
    playerId: 'player-002',
    playerName: '서태웅',
    gameId: 'game-splendor',
    leagueId: 'league-elem',
    tier: 'SILVER',
    requestedBy: 'membership-001',
    requestedAt: '2024-10-16',
    status: 'pending',
  },
];

export function getPlayerById(id: string): Player | undefined {
  return players.find(p => p.id === id);
}

export function getPlayerRecords(playerId: string): PlayerLeagueRecord[] {
  return playerLeagueRecords.filter(r => r.playerId === playerId);
}

export function getGameById(id: string): Game | undefined {
  return games.find(g => g.id === id);
}

export function getLeaguePlayers(gameId: string, leagueId: string): (Player & { record: PlayerLeagueRecord })[] {
  const records = playerLeagueRecords.filter(r => r.gameId === gameId && r.leagueId === leagueId);
  return records
    .map(record => {
      const player = getPlayerById(record.playerId);
      if (!player) return null;
      return { ...player, record };
    })
    .filter((p): p is Player & { record: PlayerLeagueRecord } => p !== null)
    .sort((a, b) => (a.record.rank ?? 999) - (b.record.rank ?? 999));
}

export function getUserByCredentials(name: string, password: string): User | undefined {
  if (name === '관리자' && password === 'admin') return users[0];
  const user = users.find(u => u.name === name);
  if (user && password === '1234') return user;
  const player = players.find(p => p.name === name);
  if (player && password === player.birthDate.replace(/-/g, '').slice(4)) {
    return { id: player.id, name: player.name, role: 'player' };
  }
  return undefined;
}

export function getTierColor(tier: string): string {
  const colors: Record<string, string> = {
    UNRANKED: '#888888',
    BRONZE: '#cd7f32',
    SILVER: '#c0c0c0',
    GOLD: '#ffd700',
    PLATINUM: '#e5e4e2',
    DIAMOND: '#b9f2ff',
    MASTER: '#ff6b6b',
  };
  return colors[tier] || '#888888';
}

export function getTierLabel(tier: string): string {
  const labels: Record<string, string> = {
    UNRANKED: 'Unranked',
    BRONZE: 'BRONZE',
    SILVER: 'SILVER',
    GOLD: 'GOLD',
    PLATINUM: 'PLATINUM',
    DIAMOND: 'DIAMOND',
    MASTER: 'MASTER',
  };
  return labels[tier] || 'Unranked';
}
