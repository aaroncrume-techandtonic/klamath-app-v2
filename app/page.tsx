// src/app/page.tsx
"use client"; // Required because we are using interactive state

import { useState } from 'react';
import { dictionaryEntries } from '../data/vocabulary';

export default function Home() {
  const [reviewMode, setReviewMode] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [playingAudioId, setPlayingAudioId] = useState<DictionaryEntry["id"] | null>(null);

  // Filter words based on selected category
  interface DictionaryEntry {
    id: string | number;
    native: string;
    english: string;
    category: string;
    notes: string;
    pronunciation?: string;
  }

  const filteredWords: DictionaryEntry[] =
    activeCategory === "All"
      ? dictionaryEntries
      : dictionaryEntries.filter((word) => word.category === activeCategory);

  // Get unique categories for the filter buttons
  const categories = ["All", ...Array.from(new Set(dictionaryEntries.map(w => w.category)))];

  const speakWord = (word: string, id: DictionaryEntry["id"]) => {
    const audio = new Audio(`https://example.com/${id}.mp3`);
    audio.play().catch(() => console.error("Audio playback failed"));
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 md:p-12">
      
      {/* Header & Controls */}
      <header className="max-w-5xl mx-auto mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Maqlaqs Dictionary Review
        </h1>
        <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
          Practice and review the vocabulary of the Klamath, Modoc, and Yahooskin peoples.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === cat ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Review Mode Toggle */}
          <div className="border-l-0 md:border-l-2 border-slate-200 pl-0 md:pl-6">
            <button 
              onClick={() => setReviewMode(!reviewMode)}
              className={`px-6 py-2 rounded-lg text-sm font-bold tracking-wide transition-colors ${
                reviewMode ? "bg-red-600 text-white" : "bg-slate-800 text-white hover:bg-slate-700"
              }`}
            >
              {reviewMode ? "Exit Review Mode" : "Enter Review Mode"}
            </button>
          </div>

        </div>
      </header>

      {/* Vocabulary Grid */}
      <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWords.map((word) => (
          <div 
            key={word.id} 
            className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-3 block">
                {word.category}
              </span>
              
              <h2 className="text-3xl font-black text-slate-900 mb-2">
                {word.native}
              </h2>
              
              {/* Conditional Rendering for Review Mode */}
              <h3 className={`text-lg font-medium mb-4 transition-all duration-300 ${
                reviewMode ? "text-transparent bg-slate-200 select-none blur-sm rounded" : "text-slate-700"
              }`}>
                {word.english}
              </h3>
            </div>
            
            <p className="text-xs text-slate-400 mt-4 border-t border-slate-100 pt-3">
              {word.notes}
            </p>
          </div>
        ))}
      </section>

      {/* Audio Player Controls */}
      {playingAudioId && (
        <div className="fixed bottom-0 left-0 right-0 bg-black text-white p-4 flex justify-center items-center z-10">
          <button 
            onClick={() => setPlayingAudioId(null)}
            className="px-4 py-2 rounded-lg text-sm font-bold"
          >
            Stop
          </button>
        </div>
      )}

    </main>
  );
}