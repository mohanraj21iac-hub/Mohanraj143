import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { AnimeCard } from './components/AnimeCard';
import { VideoPlayer } from './components/VideoPlayer';
import { RoadmapView } from './components/RoadmapView';
import { Anime, ViewState } from './types';
import { MOCK_ANIME, GENRES } from './constants';
import { Play } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAnimeClick = (anime: Anime) => {
    setSelectedAnime(anime);
    setCurrentView(ViewState.PLAYER);
  };

  const handleBackFromPlayer = () => {
    setSelectedAnime(null);
    setCurrentView(ViewState.HOME);
  };

  const filteredAnime = searchQuery
    ? MOCK_ANIME.filter(a => a.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : MOCK_ANIME;

  const renderHome = () => (
    <div className="min-h-screen pb-12">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${MOCK_ANIME[0].coverUrl})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f11] via-[#0f0f11]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f11] via-[#0f0f11]/60 to-transparent" />
        </div>
        
        <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full md:w-2/3 lg:w-1/2 z-10">
          <span className="text-blue-500 font-bold tracking-wider text-sm mb-2 block">TRENDING NOW</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">{MOCK_ANIME[0].title}</h1>
          <p className="text-gray-300 text-sm md:text-base mb-6 line-clamp-3">
            {MOCK_ANIME[0].description}
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => handleAnimeClick(MOCK_ANIME[0])}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 transition-transform active:scale-95"
            >
              <Play fill="currentColor" size={20} />
              Watch Now
            </button>
            <button className="bg-gray-800/80 hover:bg-gray-700 text-white px-8 py-3 rounded-full font-bold backdrop-blur-sm transition-colors">
              + Watchlist
            </button>
          </div>
        </div>
      </div>

      {/* Content Rows */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        
        {/* Continue Watching Section (Mock) */}
        <section>
          <h2 className="text-xl font-bold text-white mb-6 pl-2 border-l-4 border-blue-600">Continue Watching</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {MOCK_ANIME.slice(1, 3).map(anime => (
               <AnimeCard key={anime.id} anime={anime} onClick={handleAnimeClick} />
            ))}
          </div>
        </section>

        {/* Popular Section */}
        <section>
          <h2 className="text-xl font-bold text-white mb-6 pl-2 border-l-4 border-purple-600">Popular This Season</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {MOCK_ANIME.map(anime => (
              <AnimeCard key={anime.id} anime={anime} onClick={handleAnimeClick} />
            ))}
          </div>
        </section>

        {/* Genres Section */}
        <section>
          <h2 className="text-xl font-bold text-white mb-6 pl-2 border-l-4 border-green-500">Browse by Genre</h2>
          <div className="flex flex-wrap gap-3">
            {GENRES.map(genre => (
              <button key={genre} className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg text-sm text-gray-300 transition-colors">
                {genre}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );

  const renderSearch = () => (
    <div className="min-h-screen max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Results for "{searchQuery}"</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {filteredAnime.map(anime => (
          <AnimeCard key={anime.id} anime={anime} onClick={handleAnimeClick} />
        ))}
      </div>
      {filteredAnime.length === 0 && (
        <div className="text-center text-gray-500 mt-20">
          <p>No anime found matching your criteria.</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-[#0f0f11] min-h-screen text-white font-sans">
      {/* If Player is active, it takes over the screen */}
      {currentView === ViewState.PLAYER && selectedAnime ? (
        <VideoPlayer anime={selectedAnime} onBack={handleBackFromPlayer} />
      ) : (
        <>
          <Navbar 
            currentView={currentView} 
            setView={setCurrentView} 
            onSearch={(q) => {
              setSearchQuery(q);
              setCurrentView(ViewState.SEARCH);
            }} 
          />
          
          <main>
            {currentView === ViewState.HOME && renderHome()}
            {currentView === ViewState.SEARCH && renderSearch()}
            {currentView === ViewState.ROADMAP && <RoadmapView />}
          </main>
        </>
      )}
    </div>
  );
};

export default App;