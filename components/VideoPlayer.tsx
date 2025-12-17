import React, { useState, useEffect } from 'react';
import { Anime, StreamSettings } from '../types';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, SkipForward, ArrowLeft } from 'lucide-react';

interface VideoPlayerProps {
  anime: Anime;
  onBack: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ anime, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  
  const [settings, setSettings] = useState<StreamSettings>({
    quality: '1080p',
    subtitles: 'English',
    audio: 'Japanese'
  });

  // Simulate video progress
  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setProgress(p => (p >= 100 ? 0 : p + 0.5));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Hide controls after delay
  useEffect(() => {
    let timeout: number;
    if (isPlaying && showControls) {
      timeout = window.setTimeout(() => setShowControls(false), 3000);
    }
    return () => clearTimeout(timeout);
  }, [isPlaying, showControls]);

  return (
    <div 
      className="fixed inset-0 z-50 bg-black flex flex-col"
      onMouseMove={() => setShowControls(true)}
    >
      {/* Video Area (Simulated) */}
      <div className="relative flex-1 bg-gray-900 flex items-center justify-center overflow-hidden">
        {/* Mock Background simulating video content */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 transition-opacity duration-1000"
          style={{ backgroundImage: `url(${anime.coverUrl})` }}
        />
        
        {!isPlaying && (
          <div className="z-10 bg-black/50 p-6 rounded-full cursor-pointer hover:bg-blue-600/80 transition-all transform hover:scale-110" onClick={() => setIsPlaying(true)}>
            <Play size={48} className="text-white fill-white ml-2" />
          </div>
        )}

        {/* Loading / Buffer Simulation if quality changes */}
        <div className="absolute top-4 right-4 text-xs font-mono text-white/50 bg-black/40 px-2 py-1 rounded">
          Stream: {settings.quality} | Audio: {settings.audio} | Sub: {settings.subtitles}
        </div>

        {/* Controls Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 transition-opacity duration-300 flex flex-col justify-between p-6 ${showControls ? 'opacity-100' : 'opacity-0 cursor-none'}`}>
          
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="text-white hover:text-blue-400 flex items-center gap-2">
              <ArrowLeft size={24} />
              <span className="font-semibold">{anime.title} - E1</span>
            </button>
            <div className="flex gap-4">
               {/* Settings Dropdown */}
               <div className="relative">
                 <button 
                   onClick={() => setShowSettings(!showSettings)}
                   className="text-white hover:text-blue-400"
                 >
                   <Settings size={24} />
                 </button>
                 
                 {showSettings && (
                   <div className="absolute right-0 top-10 w-64 bg-gray-900 border border-gray-700 rounded-lg p-4 shadow-xl text-sm z-50">
                     <h4 className="text-gray-400 mb-2 font-bold uppercase text-xs">Video Quality</h4>
                     <div className="flex gap-2 mb-4">
                       {anime.quality.map(q => (
                         <button 
                           key={q}
                           onClick={() => setSettings({...settings, quality: q})}
                           className={`px-2 py-1 rounded ${settings.quality === q ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300'}`}
                         >
                           {q}
                         </button>
                       ))}
                     </div>
                     
                     <h4 className="text-gray-400 mb-2 font-bold uppercase text-xs">Audio Track</h4>
                     <div className="flex flex-col gap-2 mb-4">
                       {['Japanese', 'English'].map(audio => (
                         <label key={audio} className="flex items-center gap-2 cursor-pointer">
                           <input 
                             type="radio" 
                             checked={settings.audio === audio} 
                             onChange={() => setSettings({...settings, audio: audio as any})}
                             className="text-blue-600" 
                           />
                           {audio}
                         </label>
                       ))}
                     </div>

                     <h4 className="text-gray-400 mb-2 font-bold uppercase text-xs">Subtitles</h4>
                     <div className="flex flex-col gap-2">
                        {['Off', 'English', 'Spanish', 'Japanese (CC)'].map(sub => (
                         <label key={sub} className="flex items-center gap-2 cursor-pointer">
                           <input 
                             type="radio" 
                             checked={settings.subtitles === sub} 
                             onChange={() => setSettings({...settings, subtitles: sub as any})}
                             className="text-blue-600" 
                           />
                           {sub}
                         </label>
                       ))}
                     </div>
                   </div>
                 )}
               </div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="space-y-4">
            {/* Progress Bar */}
            <div className="w-full bg-gray-700 h-1 rounded-full cursor-pointer group" onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pos = (e.clientX - rect.left) / rect.width;
              setProgress(pos * 100);
            }}>
              <div 
                className="bg-blue-600 h-full rounded-full relative group-hover:h-2 transition-all" 
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow" />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <button onClick={() => setIsPlaying(!isPlaying)} className="text-white hover:text-blue-400">
                  {isPlaying ? <Pause size={28} /> : <Play size={28} fill="currentColor" />}
                </button>
                <button onClick={() => setProgress(Math.min(100, progress + 5))} className="text-white hover:text-blue-400">
                  <SkipForward size={24} />
                  <span className="text-[10px] absolute -bottom-3">+10s</span>
                </button>
                <div className="flex items-center gap-2 group relative">
                   <button onClick={() => setIsMuted(!isMuted)} className="text-white hover:text-blue-400">
                     {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                   </button>
                   <input 
                     type="range" 
                     min="0" max="1" step="0.1" 
                     value={isMuted ? 0 : volume}
                     onChange={(e) => {
                       setVolume(parseFloat(e.target.value));
                       setIsMuted(false);
                     }}
                     className="w-0 overflow-hidden group-hover:w-20 transition-all h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer" 
                   />
                </div>
                <span className="text-sm font-mono text-gray-300">
                  {Math.floor((progress / 100) * 24)}:{(Math.floor(((progress / 100) * 24 * 60) % 60)).toString().padStart(2, '0')} / 24:00
                </span>
              </div>
              
              <button className="text-white hover:text-blue-400">
                <Maximize size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};