import React, { useState } from 'react';
import { generateRoadmap } from '../services/geminiService';
import { Terminal, Database, Globe, Users, DollarSign, Layout, Cpu, RefreshCw } from 'lucide-react';

export const RoadmapView: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [content, setContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const sections = [
    { id: 'tech', label: 'Tech Infrastructure', icon: <Cpu size={18} />, prompt: 'Technical Infrastructure (React, Node.js, Python/MySQL vs Postgres, AWS/CDN)' },
    { id: 'features', label: 'Core Features', icon: <Layout size={18} />, prompt: 'Core Features Implementation (Auth, Search, Player, Watchlist)' },
    { id: 'content', label: 'Content & Licensing', icon: <Globe size={18} />, prompt: 'Content Acquisition & Licensing Strategy (Studios, Localization)' },
    { id: 'business', label: 'Monetization', icon: <DollarSign size={18} />, prompt: 'Monetization & Business Model (Ads vs Subs, Pricing)' },
    { id: 'ux', label: 'UX & Accessibility', icon: <Users size={18} />, prompt: 'UX Design for International & Mobile-First SE Asia Markets' },
    { id: 'launch', label: 'Launch Phases', icon: <Terminal size={18} />, prompt: 'Launch Roadmap & Milestones (Alpha, Beta, Global Release)' },
  ];

  const handleGenerate = async (prompt: string) => {
    setIsLoading(true);
    setContent('Generating strategic plan via Gemini AI...');
    const result = await generateRoadmap(prompt);
    setContent(result);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0f0f11] text-white p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Database className="text-blue-500" />
            Project Roadmap Generator
          </h1>
          <p className="text-gray-400">
            Use this interface to generate detailed strategic planning documents for the AniStream Pro platform. 
            Powered by Google Gemini to analyze requirements for International, Japanese, and SE Asian markets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="space-y-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => {
                  setActiveTab(section.label);
                  handleGenerate(section.prompt);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                  activeTab === section.label
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {section.icon}
                <span className="font-medium">{section.label}</span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3 bg-gray-900 border border-gray-800 rounded-xl p-6 min-h-[500px] shadow-2xl relative">
             {isLoading ? (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/90 rounded-xl z-10">
                 <RefreshCw className="animate-spin text-blue-500 mb-4" size={48} />
                 <p className="text-blue-400 animate-pulse">Consulting AI Architect...</p>
               </div>
             ) : null}

             {!content && !isLoading ? (
               <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-50">
                 <Terminal size={64} className="mb-4" />
                 <p>Select a domain from the left to generate the roadmap.</p>
               </div>
             ) : (
               <div className="prose prose-invert prose-blue max-w-none">
                 <h2 className="text-2xl font-bold text-blue-400 mb-6 border-b border-gray-800 pb-2">
                   {activeTab} Plan
                 </h2>
                 <div className="whitespace-pre-wrap font-sans text-gray-300 leading-relaxed">
                   {content}
                 </div>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};