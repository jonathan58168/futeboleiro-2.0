
export interface Team {
  name: string;
  logo: string;
}

export interface MatchEvent {
  minute: number;
  type: 'goal' | 'card-yellow' | 'card-red' | 'sub';
  player: string;
  team: 'home' | 'away';
}

export interface MatchStats {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnGoal: { home: number; away: number };
  corners: { home: number; away: number };
  cards: { home: number; away: number };
}

export interface Match {
  id: string;
  league: string;
  country: string;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: number;
  awayScore: number;
  status: 'LIVE' | 'FT' | string; // e.g., '20:30'
  minute?: number;
  events?: MatchEvent[];
  stats?: MatchStats;
}

export interface League {
  id: string;
  name: string;
  country: string;
  icon: string;
  standings?: StandingRow[];
}

export interface StandingRow {
  pos: number;
  team: string;
  p: number;
  w: number;
  d: number;
  l: number;
  pts: number;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  image: string;
  publishedAt: string;
  summary: string;
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  league: string;
  thumbnail: string;
  duration: string;
  channel: string;
}

export interface Ad {
  id: string;
  title: string;
  image: string;
  link: string;
  type: 'banner' | 'sidebar' | 'native';
}
