export interface Anime {
  id: string;
  title: string;
  thumbnailUrl: string;
  coverUrl: string;
  rating: number;
  episodes: number;
  genres: string[];
  description: string;
  releaseYear: number;
  isPremium: boolean;
  quality: ('480p' | '720p' | '1080p' | '4K')[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  isPremium: boolean;
  watchlist: string[];
}

export interface StreamSettings {
  quality: '480p' | '720p' | '1080p' | '4K';
  subtitles: 'Off' | 'English' | 'Spanish' | 'Japanese (CC)';
  audio: 'Japanese' | 'English';
}

export enum ViewState {
  HOME = 'HOME',
  PLAYER = 'PLAYER',
  ROADMAP = 'ROADMAP',
  SEARCH = 'SEARCH'
}