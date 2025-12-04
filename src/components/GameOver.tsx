"use client";
export default function GameOver({ restart }: { restart: () => void }) {
  return (
    <div className="text-center">
      <p className="text-red-500 text-lg font-semibold">Game Over 😭</p>
      <button
        onClick={restart}
        className="px-4 py-2 bg-blue-600 text-white rounded mt-2"
      >
        Restart
      </button>
    </div>
  );
}
