export type UserRole = 'admin' | 'membership' | 'player';

export type TierLevel = 'UNRANKED' | 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND' | 'MASTER';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email?: string;
  membershipExpiry?: string;
  assignedPlayerIds?: string[];
}

export interface Game {
  id: string;
  name: string;
  imageUrl?: string;
  description?: string;
  leagues: League[];
}

export interface League {
  id: string;
  gameId: string;
  name: string;
  description?: string;
}

export interface Player {
  id: string;
  memberNumber: string;
  name: string;
  birthDate: string;
  password?: string;
  registeredAt: string;
  membershipId?: string;
}

export interface PlayerLeagueRecord {
  playerId: string;
  gameId: string;
  leagueId: string;
  tier: TierLevel;
  currentPoints: number;
  nextTierPoints: number;
  totalGames: number;
  rank?: number;
  stats: LeagueStats;
  tournaments: TournamentRecord[];
  pointHistory: PointHistoryEntry[];
}

export interface LeagueStats {
  ppg: number;
  cpg: number;
  l1pg: number;
  l2pg: number;
  l3pg: number;
  npg: number;
  pcs: number;
  hcpg: number;
  winRate: number;
  [key: string]: number;
}

export interface TournamentRecord {
  date: string;
  name: string;
  rank: number;
  points: number;
  stats: Record<string, number>;
}

export interface PointHistoryEntry {
  date: string;
  pointsEarned: number;
  cumulative: number;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
  authorId: string;
}

export interface LevelCardRequest {
  id: string;
  playerId: string;
  playerName: string;
  gameId: string;
  leagueId: string;
  tier: TierLevel;
  requestedBy: string;
  requestedAt: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
}

export interface ReportMemo {
  playerId: string;
  membershipId: string;
  content: string;
  updatedAt: string;
}
