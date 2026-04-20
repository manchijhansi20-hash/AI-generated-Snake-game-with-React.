import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Cpu } from 'lucide-react';

const AUDIO_MODULES = [
  { id: 1, title: 'SYS_OVERRIDE.vbs', url: 'https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3' },
  { id: 2, title: 'NEURAL_STIM.dll', url: 'https://assets.mixkit.co/music/preview/mixkit-software-engineer-132.mp3' },
  { id: 3, title: 'CRYO_SLEEP.sys', url: 'https://assets.mixkit.co/music/preview/mixkit-valley-sunset-127.mp3' }
];

export function MusicPlayer() {
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = AUDIO_MODULES[currentTrackIdx];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIdx((prev) => (prev + 1) % AUDIO_MODULES.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIdx((prev) => (prev - 1 + AUDIO_MODULES.length) % AUDIO_MODULES.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => {
        console.error("AUDIO_FAULT:", e);
        setIsPlaying(false);
      });
    }
  }, [currentTrackIdx]);

  return (
    <div className="flex flex-col h-full bg-black p-4 lg:p-6 font-terminal text-2xl relative overflow-y-auto overflow-x-hidden text-[#0ff]">
      <div className="flex items-center gap-3 mb-8 border-b-4 border-[#0ff] pb-4">
        <Cpu className="w-8 h-8 text-[#f0f]" />
        <h2 className="text-xl lg:text-2xl font-retro text-[#f0f] glitch-text" data-text="SONIC_PAYLOAD">SONIC_PAYLOAD</h2>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-12 my-auto">
        <div className="text-center w-full border-t-4 border-b-4 border-[#0ff] py-8 relative group">
           <div className={`absolute top-0 left-0 w-full h-full bg-[#f0f]/20 pointer-events-none ${isPlaying ? 'animate-[pulse_0.5s_infinite]' : 'hidden'}`} />
           <p className="text-xs lg:text-sm font-retro text-[#f0f] mb-4 uppercase selection:bg-[#0ff] selection:text-black">
             {isPlaying ? '>> SYS.STREAM_ACTIVE' : '>> SYS.STREAM_HALTED'}
           </p>
           <h3 className="text-2xl lg:text-4xl font-terminal text-[#0ff] px-4 font-bold border-l-8 border-r-8 border-[#f0f] mx-4 uppercase">
             {currentTrack.title}
           </h3>
        </div>

        <div className="flex items-center gap-4 lg:gap-8 border-4 border-[#0ff] p-4 bg-black hover:bg-[#0a0a0a] shadow-[8px_8px_0_#f0f] active:shadow-[2px_2px_0_#f0f] active:translate-x-1 active:translate-y-1 transition-all">
          <button onClick={prevTrack} className="text-[#0ff] hover:text-[#f0f] transition-none focus:outline-none">
            <SkipBack className="w-10 h-10" fill="currentColor" />
          </button>
          <button onClick={togglePlay} className="text-[#f0f] hover:text-[#0ff] transition-none focus:outline-none border-l-4 border-r-4 border-[#0ff] px-6">
            {isPlaying ? (
              <Pause className="w-12 h-12" fill="currentColor" />
            ) : (
              <Play className="w-12 h-12" fill="currentColor" />
            )}
          </button>
          <button onClick={nextTrack} className="text-[#0ff] hover:text-[#f0f] transition-none focus:outline-none">
            <SkipForward className="w-10 h-10" fill="currentColor" />
          </button>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <h4 className="text-[10px] lg:text-xs font-retro text-[#f0f] mb-4">/// ARCHIVE_INDICES</h4>
        <div className="space-y-4 border-l-4 border-[#0ff] pl-4">
          {AUDIO_MODULES.map((track, idx) => (
            <div 
              key={track.id} 
              onClick={() => {
                setCurrentTrackIdx(idx);
                setIsPlaying(true);
              }}
              className={`text-xl lg:text-2xl cursor-pointer px-4 py-2 uppercase border-2 transition-none flex items-center gap-4
                ${idx === currentTrackIdx 
                  ? 'bg-[#f0f] text-black border-[#f0f] font-bold shadow-[4px_4px_0_#0ff]' 
                  : 'text-[#0ff] border-transparent hover:border-[#0ff] hover:bg-[#0ff]/10'
                }`}
            >
              <span className={idx === currentTrackIdx ? "text-black" : "text-[#f0f]"}>0{idx + 1}</span>
              {track.title}
            </div>
          ))}
        </div>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={nextTrack}
      />
    </div>
  );
}
