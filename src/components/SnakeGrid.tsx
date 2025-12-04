"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";

const GRID_SIZE = 20;
type Point = {
  x: number;
  y: number;
};

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export default function SnakeGrid() {
  const [snake, setSnake] = useState<Point[]>([
    { y: 0, x: 2 },
    { y: 0, x: 1 },
    { y: 0, x: 0 },
  ]);
  const [food, setFood] = useState<Point>({ x: 0, y: 0 });
  const [direction, setDirection] = useState<Direction>("RIGHT");
  const [gameOver, setGameOver] = useState<boolean>(false);

  const gridRef = useRef<HTMLDivElement | null>(null);

  const generateFood = () => {
    const x = Math.floor(Math.random() * GRID_SIZE);
    const y = Math.floor(Math.random() * GRID_SIZE);
    setFood({ x, y });
  };

  const moveSnake = () => {
    if (gameOver) return;

    setSnake((prevSnake) => {
      const newSnake = [...prevSnake];
      const snakeHead = { ...newSnake[0] };

      if (direction === "UP") snakeHead.y -= 1;
      if (direction === "DOWN") snakeHead.y += 1;
      if (direction === "LEFT") snakeHead.x -= 1;
      if (direction === "RIGHT") snakeHead.x += 1;

      if (
        snakeHead.x < 0 ||
        snakeHead.x >= GRID_SIZE ||
        snakeHead.y < 0 ||
        snakeHead.y >= GRID_SIZE ||
        newSnake.some(
          (snakePart) =>
            snakePart.x === snakeHead.x && snakePart.y === snakeHead.y
        )
      ) {
        setGameOver(true);
        return prevSnake;
      }

      newSnake.unshift(snakeHead);

      if (snakeHead.x === food.x && snakeHead.y === food.y) {
        generateFood();
      } else {
        newSnake.pop();
      }
      return newSnake;
    });
  };

  useEffect(() => {
    const interval = setInterval(moveSnake, 60);
    return () => clearInterval(interval);
  }, [direction, gameOver]);

  useEffect(() => {
    generateFood();
  }, []);

  useEffect(() => {
    if (!gameOver && gridRef.current) {
      gridRef.current.focus();
    }
  }, [gameOver]);

  const handleKeyPress = (event: KeyboardEvent<HTMLDivElement>) => {
    // if (
    //   ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)
    // ) {
    //   event.preventDefault();
    // }

    if (event.key === "ArrowUp") {
      setDirection("UP");
    }
    if (event.key === "ArrowDown") {
      setDirection("DOWN");
    }
    if (event.key === "ArrowRight") {
      setDirection("RIGHT");
    }
    if (event.key === "ArrowLeft") {
      setDirection("LEFT");
    }
    setTimeout(() => {
      gridRef.current?.focus();
    }, 0);
  };

  const handleReset = () => {
    setSnake([
      { y: 0, x: 2 },
      { y: 0, x: 1 },
      { y: 0, x: 0 },
    ]);
    setDirection("RIGHT");
    setGameOver(false);
    generateFood();
  };
  return (
    <div className="relative inline-block">
      <div
        ref={gridRef}
        onKeyDown={handleKeyPress}
        tabIndex={0}
        className="grid border border-black outline-none"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, 20px)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 20px)`,
        }}
      >
        {Array.from({ length: GRID_SIZE }).map((_, y) =>
          Array.from({ length: GRID_SIZE }).map((_, x) => (
            <div
              key={`${x}-${y}`}
              className={`
                w-5 h-5 border border-gray-400
                ${
                  snake.some((part) => part.x === x && part.y === y)
                    ? "bg-green-500"
                    : ""
                }
                ${food.x === x && food.y === y ? "bg-red-500" : ""}
              `}
            />
          ))
        )}
        {gameOver && (
          <div className="absolute inset-0 flex justify-center items-center bg-black/60">
            <span className="text-2xl font-bold text-red-400">GAME OVER</span>
          </div>
        )}
      </div>

      {gameOver && (
        <button
          onClick={handleReset}
          className="mt-3 w-full bg-blue-600 px-5 py-2 text-white font-bold"
        >
          RESET
        </button>
      )}
    </div>
  );
}
