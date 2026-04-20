import React, { useState, useEffect, useRef, useCallback } from 'react';

function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);
  useEffect(() => { savedCallback.current = callback; }, [callback]);
  useEffect(() => {
    if (delay !== null) {
      const id = setInterval(() => savedCallback.current(), delay);
      return () => clearInterval(id);
    }
  }, [delay]);
}

type Point = { x: number; y: number };
const GRID_SIZE = 20;

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [direction, setDirection] = useState<Point>({ x: 0, y: 0 });
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('glitch_snake_highscore');
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
        newFood = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
        };
        const onSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
        if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: -1 }); 
    setFood(generateFood([{ x: 10, y: 10 }]));
    setScore(0);
    setIsGameOver(false);
    setIsPlaying(true);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "w", "a", "s", "d"].includes(e.key)) {
      e.preventDefault();
    }

    if (e.key === ' ' || e.key === 'Enter') {
      if (!isPlaying || isGameOver) resetGame();
      return;
    }

    if (!isPlaying || isGameOver) return;

    setDirection(prevDir => {
      let newDir = prevDir;
      const key = e.key.toLowerCase();
      if ((key === 'arrowup' || key === 'w') && prevDir.y === 0) newDir = { x: 0, y: -1 };
      else if ((key === 'arrowdown' || key === 's') && prevDir.y === 0) newDir = { x: 0, y: 1 };
      else if ((key === 'arrowleft' || key === 'a') && prevDir.x === 0) newDir = { x: -1, y: 0 };
      else if ((key === 'arrowright' || key === 'd') && prevDir.x === 0) newDir = { x: 1, y: 0 };
      return newDir;
    });
  }, [isPlaying, isGameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const gameTick = useCallback(() => {
    if (!isPlaying || isGameOver || (direction.x === 0 && direction.y === 0)) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { x: head.x + direction.x, y: head.y + direction.y };

      if (
        newHead.x < 0 || 
        newHead.x >= GRID_SIZE || 
        newHead.y < 0 || 
        newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        setIsPlaying(false);
        if (score > highScore) {
          setHighScore(score);
          localStorage.setItem('glitch_snake_highscore', score.toString());
        }
        return prevSnake;
      }

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        setIsPlaying(false);
        if (score > highScore) {
          setHighScore(score);
          localStorage.setItem('glitch_snake_highscore', score.toString());
        }
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop(); 
      }

      return newSnake;
    });
  }, [direction, food, score, highScore, isGameOver, isPlaying, generateFood]);

  const delay = isPlaying && !isGameOver ? Math.max(50, 120 - (score / 10) * 4) : null;
  useInterval(gameTick, delay);

  return (
    <div className="flex flex-col items-center justify-center w-full font-terminal relative group transform scale-[0.8] lg:scale-[0.9] xl:scale-100 origin-center md:origin-top">
      
      <div className="flex flex-row justify-between w-[400px] mb-4 text-[#0ff] p-2 border-b-4 border-dashed border-[#f0f]">
        <div className="flex flex-col">
          <span className="text-[#f0f] font-retro text-[10px]">DATA_HARVESTED</span>
          <span className="text-3xl font-bold">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[#f0f] font-retro text-[10px]">PEAK_YIELD</span>
          <span className="text-3xl font-bold opacity-75">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative p-2 bg-black border-4 border-[#0ff] shadow-[8px_8px_0_#f0f] z-10">
        <div 
          className="bg-black relative overflow-hidden border-2 border-[#f0f] cursor-crosshair"
          style={{ width: '400px', height: '400px' }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
          
          {snake.map((segment, i) => {
            const isHead = i === 0;
            return (
              <div
                key={i}
                className={`absolute z-20 transition-none ${
                  isHead ? 'bg-[#f0f] z-30 shadow-[0_0_10px_#f0f]' : 'bg-[#0ff] opacity-80'
                }`}
                style={{
                  width: '20px',
                  height: '20px',
                  left: `${segment.x * 20}px`,
                  top: `${segment.y * 20}px`,
                  border: '1px solid black'
                }}
              />
            );
          })}

          <div
            className="absolute bg-white z-20 animate-[pulse_0.2s_infinite]"
            style={{
              width: '20px',
              height: '20px',
              left: `${food.x * 20}px`,
              top: `${food.y * 20}px`,
              border: '2px solid #f0f',
              boxShadow: '0 0 10px #f0f'
            }}
          />

          {(!isPlaying || isGameOver) && (
            <div className="absolute inset-0 z-40 bg-black/90 flex flex-col items-center justify-center border-4 border-[#0ff]">
              <div className="text-center p-6 bg-black border-4 border-[#f0f] shadow-[10px_10px_0_#0ff] max-w-[90%]">
                {isGameOver ? (
                  <>
                    <h2 className="text-lg md:text-xl font-retro text-[#f0f] glitch-text mb-4" data-text="FATAL_EXCEPTION">
                      FATAL_EXCEPTION
                    </h2>
                    <p className="text-[#0ff] mb-6 font-terminal text-2xl uppercase">Segment_Dump: {score}</p>
                  </>
                ) : (
                  <h2 className="text-lg md:text-xl font-retro text-[#0ff] glitch-text mb-6" data-text="SYSTEM_IDLE">
                    SYSTEM_IDLE
                  </h2>
                )}
                
                <button 
                  onClick={resetGame}
                  className="px-6 py-4 bg-[#f0f] border-4 border-[#f0f] text-black font-retro text-[10px] md:text-sm hover:bg-[#0ff] hover:text-black hover:border-black transition-none focus:outline-none active:shadow-[-4px_-4px_0_#0ff]"
                >
                  {isGameOver ? '> REBOOT_SYS' : '> EXECUTE.bat'}
                </button>
                <div className="mt-8 text-sm md:text-lg text-[#0ff] font-terminal animate-pulse uppercase">
                  [SPACE] TO INIT<br/>[ARROWS] TO SHIFT
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
