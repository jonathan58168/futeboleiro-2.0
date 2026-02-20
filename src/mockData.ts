
import { Match, League, NewsItem, VideoItem } from './types/types';

export const MOCK_MATCHES: Match[] = [
  {
    id: '1',
    league: 'Brasileirão Série A',
    country: 'Brasil',
    homeTeam: { name: 'Flamengo', logo: 'https://api.sofascore.app/api/v1/team/5981/image' },
    awayTeam: { name: 'Palmeiras', logo: 'https://api.sofascore.app/api/v1/team/1963/image' },
    homeScore: 2,
    awayScore: 1,
    status: 'LIVE',
    minute: 74,
    events: [
      { minute: 12, type: 'goal', player: 'Pedro', team: 'home' },
      { minute: 45, type: 'goal', player: 'Veiga', team: 'away' },
      { minute: 68, type: 'goal', player: 'Gabi', team: 'home' }
    ],
    stats: {
      possession: { home: 54, away: 46 },
      shots: { home: 12, away: 9 },
      shotsOnGoal: { home: 6, away: 3 },
      corners: { home: 5, away: 4 },
      cards: { home: 2, away: 3 }
    }
  },
  {
    id: '2',
    league: 'Champions League',
    country: 'Europa',
    homeTeam: { name: 'Real Madrid', logo: 'https://api.sofascore.app/api/v1/team/2829/image' },
    awayTeam: { name: 'Man City', logo: 'https://api.sofascore.app/api/v1/team/17/image' },
    homeScore: 0,
    awayScore: 0,
    status: '21:00',
    stats: {
      possession: { home: 50, away: 50 },
      shots: { home: 0, away: 0 },
      shotsOnGoal: { home: 0, away: 0 },
      corners: { home: 0, away: 0 },
      cards: { home: 0, away: 0 }
    }
  },
  {
    id: '3',
    league: 'Premier League',
    country: 'Inglaterra',
    homeTeam: { name: 'Arsenal', logo: 'https://api.sofascore.app/api/v1/team/42/image' },
    awayTeam: { name: 'Liverpool', logo: 'https://api.sofascore.app/api/v1/team/44/image' },
    homeScore: 3,
    awayScore: 2,
    status: 'FT',
    stats: {
      possession: { home: 48, away: 52 },
      shots: { home: 15, away: 18 },
      shotsOnGoal: { home: 8, away: 7 },
      corners: { home: 6, away: 9 },
      cards: { home: 3, away: 2 }
    }
  },
  {
    id: '4',
    league: 'Brasileirão Série A',
    country: 'Brasil',
    homeTeam: { name: 'São Paulo', logo: 'https://api.sofascore.app/api/v1/team/1981/image' },
    awayTeam: { name: 'Corinthians', logo: 'https://api.sofascore.app/api/v1/team/1966/image' },
    homeScore: 1,
    awayScore: 1,
    status: 'LIVE',
    minute: 32,
    stats: {
      possession: { home: 60, away: 40 },
      shots: { home: 8, away: 3 },
      shotsOnGoal: { home: 4, away: 1 },
      corners: { home: 4, away: 2 },
      cards: { home: 1, away: 2 }
    }
  },
  {
    id: '6',
    league: 'Premier League',
    country: 'Inglaterra',
    homeTeam: { name: 'Chelsea', logo: 'https://api.sofascore.app/api/v1/team/38/image' },
    awayTeam: { name: 'Tottenham', logo: 'https://api.sofascore.app/api/v1/team/33/image' },
    homeScore: 0,
    awayScore: 0,
    status: 'LIVE',
    minute: 15,
    stats: {
      possession: { home: 52, away: 48 },
      shots: { home: 4, away: 5 },
      shotsOnGoal: { home: 1, away: 2 },
      corners: { home: 2, away: 3 },
      cards: { home: 0, away: 1 }
    }
  },
  {
    id: '5',
    league: 'La Liga',
    country: 'Espanha',
    homeTeam: { name: 'Barcelona', logo: 'https://api.sofascore.app/api/v1/team/2817/image' },
    awayTeam: { name: 'Getafe', logo: 'https://api.sofascore.app/api/v1/team/2859/image' },
    homeScore: 4,
    awayScore: 0,
    status: 'FT',
    stats: {
      possession: { home: 70, away: 30 },
      shots: { home: 22, away: 5 },
      shotsOnGoal: { home: 12, away: 1 },
      corners: { home: 10, away: 2 },
      cards: { home: 1, away: 4 }
    }
  }
];

export const MOCK_LEAGUES: League[] = [
  { id: 'br-s-a', name: 'Brasileirão Série A', country: 'Brasil', icon: '🇧🇷' },
  { id: 'eng-pl', name: 'Premier League', country: 'Inglaterra', icon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { id: 'esp-ll', name: 'La Liga', country: 'Espanha', icon: '🇪🇸' },
  { id: 'arg-lpf', name: 'Liga Profissional', country: 'Argentina', icon: '🇦🇷' },
  { id: 'ita-sa', name: 'Serie A', country: 'Itália', icon: '🇮🇹' },
  { id: 'ger-bl', name: 'Bundesliga', country: 'Alemanha', icon: '🇩🇪' }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'Flamengo anuncia nova contratação bombástica para o ataque',
    category: 'Mercado',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800',
    publishedAt: '2 horas atrás',
    summary: 'O clube carioca fechou acordo com astro europeu que chega na próxima semana.'
  },
  {
    id: 'n2',
    title: 'Neymar volta a treinar com bola e anima torcedores',
    category: 'Internacional',
    image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&q=80&w=800',
    publishedAt: '4 horas atrás',
    summary: 'Recuperação do craque está avançada e retorno aos gramados está próximo.'
  },
  {
    id: 'n3',
    title: 'Tudo pronto para o clássico: Prováveis escalações de Real x Barça',
    category: 'La Liga',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&q=80&w=800',
    publishedAt: '5 horas atrás',
    summary: 'Os gigantes espanhóis se enfrentam amanhã no Santiago Bernabéu.'
  }
];

export const MOCK_VIDEOS: VideoItem[] = [
  {
    id: 'v1',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Melhores Momentos: Flamengo 2-1 Palmeiras',
    league: 'Brasileirão',
    thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=400',
    duration: '10:45',
    channel: 'FUTEBoleiro TV'
  },
  {
    id: 'v2',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Gols da Rodada #15 do Campeonato Inglês',
    league: 'Premier League',
    thumbnail: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&q=80&w=400',
    duration: '05:20',
    channel: 'Premier Highlights'
  },
  {
    id: 'v3',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Entrevista Exclusiva: O futuro da Seleção Brasileira',
    league: 'Seleção',
    thumbnail: 'https://images.unsplash.com/photo-1516567727245-ad8c68f3ec93?auto=format&fit=crop&q=80&w=400',
    duration: '15:00',
    channel: 'FUTEBoleiro TV'
  },
  {
    id: 'v4',
    youtubeId: 'pS-fO900p0M',
    title: 'Top 10 Defesas da Semana no Futebol Europeu',
    league: 'Europa',
    thumbnail: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&q=80&w=400',
    duration: '08:15',
    channel: 'Goleiro Pro'
  }
];
