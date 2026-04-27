import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GameStatus, Point } from '../types';
import { GRID_SIZE, INITIAL_SPEED } from '../constants';

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const gameLoopRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(s => s.x === newFood.x && s.y === newFood.y)) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    const initialSnake = [{ x: 10, y: 10 }];
    setSnake(initialSnake);
    setFood(generateFood(initialSnake));
    setDirection({ x: 0, y: -1 });
    setScore(0);
    setSpeed(INITIAL_SPEED);
    onScoreChange(0);
    setStatus(GameStatus.PLAYING);
  };

  const moveSnake = useCallback(() => {
    if (status !== GameStatus.PLAYING) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(s => s.x === newHead.x && s.y === newHead.y)) {
        setStatus(GameStatus.GAME_OVER);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check collision with food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          onScoreChange(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(prev - 2, 60));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, status, generateFood, onScoreChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (status !== GameStatus.PLAYING) return;
      switch (e.key) {
        case 'ArrowUp': if (direction.y !== 1) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y !== -1) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x !== 1) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x !== -1) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, status]);

  const update = useCallback((time: number) => {
    if (time - lastTimeRef.current >= speed) {
      moveSnake();
      lastTimeRef.current = time;
    }
    gameLoopRef.current = requestAnimationFrame(update);
  }, [moveSnake, speed]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(update);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [update]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw food
    ctx.fillStyle = '#00ffff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#00ffff';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#ff00ff' : '#9400d3';
      ctx.shadowBlur = isHead ? 20 : 10;
      ctx.shadowColor = isHead ? '#ff00ff' : '#9400d3';
      
      const padding = isHead ? 1 : 2;
      ctx.fillRect(
        segment.x * cellSize + padding,
        segment.y * cellSize + padding,
        cellSize - padding * 2,
        cellSize - padding * 2
      );
    });

    // Game Over Overlay
    if (status === GameStatus.GAME_OVER) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#ff00ff';
      ctx.font = 'bold 30px Space Grotesk';
      ctx.textAlign = 'center';
      ctx.shadowBlur = 10;
      ctx.fillText('CRITICAL_SYSTEM_FAILURE', canvas.width / 2, canvas.height / 2 - 20);
      ctx.font = '16px JetBrains Mono';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`LOG_INTEGRITY: ${score} UNITS`, canvas.width / 2, canvas.height / 2 + 20);
      ctx.font = '12px JetBrains Mono';
      ctx.fillStyle = '#00ffff';
      ctx.fillText('RE-INITIATE_SEQUENCE?', canvas.width / 2, canvas.height / 2 + 50);
    }
    
    if (status === GameStatus.IDLE) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#00ffff';
        ctx.font = 'bold 24px Space Grotesk';
        ctx.textAlign = 'center';
        ctx.fillText('PRESS START TO INITIATE', canvas.width / 2, canvas.height / 2);
    }
  }, [snake, food, status, score]);

  return (
    <div className="relative group p-4 bg-cyber-gray/30 rounded-2xl border border-neon-blue/20 backdrop-blur-md">
      <div className="flex justify-between items-center mb-4">
        <div className="flex flex-col">
            <span className="text-[10px] text-neon-blue tracking-[0.2em] font-mono uppercase opacity-70">Sub-System</span>
            <h2 className="text-xl font-display font-bold neon-text-blue">RHYTHM_STRIKE.EXE</h2>
        </div>
        <div className="text-right">
            <span className="text-[10px] text-neon-pink tracking-[0.2em] font-mono uppercase opacity-70">Integrity Score</span>
            <div className="text-2xl font-mono font-bold text-neon-pink neon-text-pink glitch" data-text={score.toString().padStart(5, '0')}>
                {score.toString().padStart(5, '0')}
            </div>
        </div>
      </div>
      
      <div className="relative aspect-square w-full max-w-[500px]">
        <canvas
          ref={canvasRef}
          width={500}
          height={500}
          className="w-full h-full rounded-lg border border-neon-purple/30 bg-cyber-black neon-shadow-blue"
        />
        <div className="absolute inset-0 scanlines opacity-30 rounded-lg pointer-events-none" />
      </div>

      <div className="mt-6 flex justify-center">
        {status !== GameStatus.PLAYING ? (
          <button
            onClick={resetGame}
            className="px-10 py-3 bg-neon-blue/20 border border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-cyber-black transition-all duration-300 rounded-full font-display font-bold uppercase tracking-widest neon-shadow-blue"
          >
            {status === GameStatus.GAME_OVER ? 'Re-Initiate' : 'Initiate Game'}
          </button>
        ) : (
          <div className="text-neon-blue/50 font-mono text-xs uppercase tracking-widest animate-pulse">
            System Synchronized... Use Arrow Keys to Maneuver
          </div>
        )}
      </div>
    </div>
  );
};

export default SnakeGame;
