import React from 'react';
import { Anime } from '../types';
import { Play, Star, Clock } from 'lucide-react';

interface AnimeCardProps {
  anime: Anime;
  onClick: (anime: Anime) => void;
}

export const AnimeCard: React.FC<AnimeCardProps> = ({ anime, onClick }) => {
  return (
    <div 
      className="group relative flex flex-col gap-2 cursor-pointer w-full"
      onClick={() => onClick(anime)}
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-gray-800">
        <img
          src={anime.thumbnailUrl}
          alt={anime.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="bg-blue-600 rounded-full p-3 shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
            <Play className="text-white fill-white ml-1" size={24} />
          </div>
        </div>

        {/* Tags */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {anime.isPremium && (
            <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-0.5 rounded shadow-sm">
              PREMIUM
            </span>
          )}
          {anime.quality.includes('4K') && (
            <span className="bg-purple-600 text-white text-xs font-bold px-2 py-0.5 rounded shadow-sm">
              4K
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-white font-medium truncate group-hover:text-blue-400 transition-colors">
          {anime.title}
        </h3>
        <div className="flex items-center text-xs text-gray-400 space-x-2">
          <div className="flex items-center text-yellow-500">
            <Star size={12} fill="currentColor" className="mr-1" />
            <span>{anime.rating}</span>
          </div>
          <span>•</span>
          <span>{anime.releaseYear}</span>
          <span>•</span>
          <span>{anime.episodes} eps</span>
        </div>
      </div>
    </div>
  );
};