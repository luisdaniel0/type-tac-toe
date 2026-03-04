import { useState } from "react";
import { Square } from "./Square";

type PlayerTurn = "X" | "O";
type Board = ("X" | "O" | null)[];
type Winner = PlayerTurn | null;

export const Board = () => {
  const [playerTurn, setPlayerTurn] = useState<PlayerTurn>("X");
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [winner, setWinner] = useState<Winner>(null);
  const [isTieGame, setIsTieGame] = useState(false);

  function handlePlayerTurn(index: number) {
    if (board[index]) {
      return;
    }

    if (winner !== null) {
      return;
    }
    if (playerTurn === "X") {
      setPlayerTurn("O");
    } else {
      setPlayerTurn("X");
    }

    const newBoard: Board = [...board];
    newBoard[index] = playerTurn;
    setBoard(newBoard);
    const winningPlayer: Winner = checkWinner(newBoard);
    checkTieGame(newBoard, winningPlayer);
  }

  function checkWinner(gameBoard: Board): Winner {
    let winningPlayer: Winner = null;
    const winningCombinations: number[][] = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    winningCombinations.some((winCom) => {
      const pos1: number = winCom[0];
      const pos2: number = winCom[1];
      const pos3: number = winCom[2];

      if (
        gameBoard[pos1] &&
        gameBoard[pos1] === gameBoard[pos2] &&
        gameBoard[pos2] === gameBoard[pos3]
      ) {
        console.log(`${playerTurn} wins!`);
        setWinner(gameBoard[pos1]);
        winningPlayer = gameBoard[pos1];
      }
    });
    return winningPlayer;
  }
  function resetGame() {
    const newGameBoard: Board = Array(9).fill(null);
    setBoard(newGameBoard);
    setPlayerTurn("X");
    setWinner(null);
    setIsTieGame(false);
  }

  function checkTieGame(gameBoard: Board, winningPlayer: Winner) {
    const checkEntireBoard: boolean = gameBoard.every(
      (square) => square !== null,
    );

    if (checkEntireBoard && winningPlayer === null) {
      setIsTieGame(true);
    }
  }
  return (
    <div className="board">
      <div>
        {!winner && <h3>{playerTurn}'s turn</h3>}
        {winner && <h3>{winner} wins!</h3>}
        {isTieGame && <h3>It's a tie!</h3>}
      </div>
      <div className="board-row">
        <Square handlePlayerTurn={() => handlePlayerTurn(0)} value={board[0]} />
        <Square handlePlayerTurn={() => handlePlayerTurn(1)} value={board[1]} />
        <Square handlePlayerTurn={() => handlePlayerTurn(2)} value={board[2]} />
      </div>
      <div className="board-row">
        <Square handlePlayerTurn={() => handlePlayerTurn(3)} value={board[3]} />
        <Square handlePlayerTurn={() => handlePlayerTurn(4)} value={board[4]} />
        <Square handlePlayerTurn={() => handlePlayerTurn(5)} value={board[5]} />
      </div>
      <div className="board-row">
        <Square handlePlayerTurn={() => handlePlayerTurn(6)} value={board[6]} />
        <Square handlePlayerTurn={() => handlePlayerTurn(7)} value={board[7]} />
        <Square handlePlayerTurn={() => handlePlayerTurn(8)} value={board[8]} />
      </div>
      <button className="resetBtn" onClick={() => resetGame()}>
        Reset
      </button>
    </div>
  );
};
