import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="relative flex flex-col lg:flex-row h-screen w-screen bg-black text-[#0ff] overflow-hidden font-terminal selection:bg-[#f0f] selection:text-black uppercase">
      {/* Glitch & Noise System Overlays */}
      <div className="static-noise" />
      <div className="screen-tear" />
      <div className="scanlines" />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col border-b-4 lg:border-b-0 lg:border-r-8 border-[#f0f] h-[50vh] lg:h-full relative z-10">
        <div className="flex items-center gap-4 p-4 lg:p-6 bg-black border-b-4 border-[#0ff] relative z-10 shadow-[0_4px_0_#0ff]">
          <Terminal className="w-8 h-8 lg:w-10 lg:h-10 text-[#0ff] drop-shadow-[2px_2px_0_#f0f]" />
          <h1 className="text-sm lg:text-2xl font-retro text-[#0ff] glitch-text truncate" data-text="OVOID_WORM.exe">
            OVOID_WORM.exe
          </h1>
        </div>

        <div className="flex-1 flex items-center justify-center p-4 bg-black relative z-0 overflow-auto">
          <SnakeGame />
        </div>
      </div>

      <div className="w-full lg:w-[450px] bg-black h-auto lg:h-full flex-shrink-0 relative z-10">
        <MusicPlayer />
      </div>
    </div>
  );
}
