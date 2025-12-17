import { Anime } from './types';

export const MOCK_ANIME: Anime[] = [
  {
    id: '1',
    title: 'Cyber Ronin: Neon Shift',
    thumbnailUrl: 'https://picsum.photos/300/450?random=1',
    coverUrl: 'https://picsum.photos/1200/600?random=1',
    rating: 4.8,
    episodes: 24,
    genres: ['Action', 'Sci-Fi', 'Cyberpunk'],
    description: 'In a dystopian Tokyo, a rogue samurai fights against the mega-corporations controlling the city\'s energy supply.',
    releaseYear: 2024,
    isPremium: true,
    quality: ['480p', '720p', '1080p', '4K']
  },
  {
    id: '2',
    title: 'Academy of Mages',
    thumbnailUrl: 'https://picsum.photos/300/450?random=2',
    coverUrl: 'https://picsum.photos/1200/600?random=2',
    rating: 4.5,
    episodes: 12,
    genres: ['Fantasy', 'School', 'Magic'],
    description: 'A talentless boy enrolls in the most prestigious magic academy only to discover he possesses a forbidden ancient power.',
    releaseYear: 2023,
    isPremium: false,
    quality: ['480p', '720p', '1080p']
  },
  {
    id: '3',
    title: 'Silent Voice of the Wind',
    thumbnailUrl: 'https://picsum.photos/300/450?random=3',
    coverUrl: 'https://picsum.photos/1200/600?random=3',
    rating: 4.9,
    episodes: 1,
    genres: ['Drama', 'Slice of Life', 'Romance'],
    description: 'A heartwarming tale of connection across vast distances, told through letters carried by the wind.',
    releaseYear: 2022,
    isPremium: true,
    quality: ['1080p', '4K']
  },
  {
    id: '4',
    title: 'Mecha Guardian Z',
    thumbnailUrl: 'https://picsum.photos/300/450?random=4',
    coverUrl: 'https://picsum.photos/1200/600?random=4',
    rating: 4.2,
    episodes: 50,
    genres: ['Mecha', 'Action', 'Space'],
    description: 'Humanity\'s last hope lies in the cockpit of Guardian Z, an ancient robot buried on Mars.',
    releaseYear: 2024,
    isPremium: false,
    quality: ['480p', '720p', '1080p']
  },
  {
    id: '5',
    title: 'Cooking in Another World',
    thumbnailUrl: 'https://picsum.photos/300/450?random=5',
    coverUrl: 'https://picsum.photos/1200/600?random=5',
    rating: 4.6,
    episodes: 12,
    genres: ['Isekai', 'Cooking', 'Comedy'],
    description: 'Summoned to slay a demon lord, he decides to open a restaurant instead.',
    releaseYear: 2023,
    isPremium: false,
    quality: ['720p', '1080p']
  },
  {
    id: '6',
    title: 'Shadows of Kyoto',
    thumbnailUrl: 'https://picsum.photos/300/450?random=6',
    coverUrl: 'https://picsum.photos/1200/600?random=6',
    rating: 4.7,
    episodes: 26,
    genres: ['Historical', 'Supernatural', 'Mystery'],
    description: 'Dark spirits haunt the ancient capital, and only one shrine maiden can see them.',
    releaseYear: 2021,
    isPremium: true,
    quality: ['1080p']
  }
];

export const GENRES = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 
  'Isekai', 'Mecha', 'Music', 'Mystery', 'Romance', 
  'Sci-Fi', 'Slice of Life', 'Sports', 'Thriller'
];