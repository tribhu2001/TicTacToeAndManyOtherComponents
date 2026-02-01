// RobotGame.jsx
import React, { useState, useEffect } from 'react';


const N = 5;
const generateBoard = () => Array.from({ length: N }, () => Array.from({ length: N }, () => Math.floor(Math.random() * 10)));

const initialPositions = [
  { row: 0, col: 0, score: 0, name: 'Player 1' },
  { row: 0, col: N - 1, score: 0, name: 'Player 2' },
];

const RobotGame = () => {
  const [board, setBoard] = useState(generateBoard);
  const [players, setPlayers] = useState(initialPositions);
  const [gameOver, setGameOver] = useState(false);

  const movePlayer = (index, direction) => {
    setPlayers((prev) => {
      const p = { ...prev[index] };
      if (direction === 'down' && p.row < N - 1) p.row++;
      else if (direction === 'right' && p.col < N - 1) p.col++;
      p.score += board[p.row][p.col];
      return prev.map((x, i) => (i === index ? p : x));
    });
  };

  const autoplay = () => {
    let i = 0;
    const interval = setInterval(() => {
      setPlayers((prev) => {
        const newPlayers = [...prev];
        newPlayers.forEach((p, idx) => {
          if (p.row < N - 1) p.row++;
          else if (p.col < N - 1) p.col++;
          p.score += board[p.row][p.col];
        });
        return newPlayers;
      });
      i++;
      if (i >= N - 1) {
        clearInterval(interval);
        setGameOver(true);
      }
    }, 500);
  };

  const resetGame = () => {
    setBoard(generateBoard());
    setPlayers(initialPositions.map(p => ({ ...p })));
    setGameOver(false);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Robot Game</h1>
      <div className="grid grid-cols-5 gap-2" style={{display: 'grid', gridTemplateColumns: 'repeat(5,1fr)'}}>
        {board.map((row, rIdx) =>
          row.map((cell, cIdx) => {
            const playerOnTile = players.find(p => p.row === rIdx && p.col === cIdx);
            return (
              <div
                key={`${rIdx}-${cIdx}`}
                className="w-16 h-16 flex items-center justify-center border bg-gray-100 relative"
              >
                {cell}
                {playerOnTile && (
                  <span className="absolute bottom-0 right-0 text-xs text-blue-600">
                    {playerOnTile.name}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="mt-4 space-x-2">
        <button onClick={() => movePlayer(0, 'down')}>Player 1 Down</button>
        <button onClick={() => movePlayer(0, 'right')}>Player 1 Right</button>
        <button onClick={() => movePlayer(1, 'down')}>Player 2 Down</button>
        <button onClick={() => movePlayer(1, 'right')}>Player 2 Right</button>
        <button onClick={autoplay}>Autoplay</button>
        <button onClick={resetGame}>Reset</button>
      </div>

      <div className="mt-4">
        <h2 className="font-semibold">Scores:</h2>
        {players.map((p, i) => (
          <p key={i}>{p.name}: {p.score}</p>
        ))}
        {gameOver && (
          <p className="text-green-600 font-bold mt-2">
            Winner: {players[0].score > players[1].score ? players[0].name : players[1].name}
          </p>
        )}
      </div>
    </div>
  );
};

export default RobotGame;
