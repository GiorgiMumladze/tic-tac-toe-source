import './TicTacToe.css';
import { FaRegCircle } from "react-icons/fa";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { GrClose } from "react-icons/gr";
import { FaStar } from "react-icons/fa";
import { useState } from 'react';
import playerVsComputerLogo from '/images/tic-tac-toe/tic-tac-toe-computer.png';
import playerVsPlayerLogo from '/images/tic-tac-toe/tic-tac-toe-player.png';
import rulesBook from '/images/tic-tac-toe/tic-tac-toe-rules-book.png';

function TicTacToe() {

  const [ticTacToeRulesOpen, setTicTacToeRulesOpen] = useState(false);
  const [ticTacToeGameStarted, setTicTacToeGameStarted] = useState(false);
  const [ticTacToeGameMode, setTicTacToeGameMode] = useState('');
  const [ticTacToeYouStartWith, setTicTacToeYouStartWith] = useState('O');
  const [ticTacToeDifficulty, setTicTacToeDifficulty] = useState('medium');
  const [ticTacToePlayStarted, setTicTacToePlayStarted] = useState(false);

  const [playerOneScore, setPlayerOneScore] = useState(0);
  const [playerTwoScore, setPlayerTwoScore] = useState(0);
  const [drawScore, setDrawScore] = useState(0);

  const [currentPlayer, setCurrentPlayer] = useState('O');

  const [ticTacToeGameBoard, setTicTacToeGameBoard] = useState([
    ['', '', ''],
    ['', '', ''],
    ['', '', '']
  ]);

  const handleCellClick = (row: number, col: number) => {
    if (!ticTacToePlayStarted) return;

    const newBoard = ticTacToeGameBoard.map(row => [...row]);

    if (newBoard[row][col] !== '') return;

    newBoard[row][col] = currentPlayer;
    setTicTacToeGameBoard(newBoard);

    const winner = checkWinner(newBoard);
    if (winner) {
      if (ticTacToeGameMode === 'player') {
        if (winner === ticTacToeYouStartWith) {
          setPlayerOneScore(prev => prev + 1);
        } else {
          setPlayerTwoScore(prev => prev + 1);
        }
      } else {
        if (winner === ticTacToeYouStartWith) {
          setPlayerOneScore(prev => prev + 1);
        } else {
          setPlayerTwoScore(prev => prev + 1);
        }
      }

      setTicTacToePlayStarted(false);
      return;
    }

    const isDraw = newBoard.flat().every(cell => cell !== '');

    if (isDraw) {
      setDrawScore(prev => prev + 1);
      setTicTacToePlayStarted(false);
      return;
    }

    setCurrentPlayer(prev => (prev === 'O' ? 'X' : 'O'));

    if (ticTacToeGameMode === 'computer') {
      setTimeout(() => {
        makeComputerMove(newBoard);
      }, 400);
    }
  };

  const makeComputerMove = (board: string[][]) => {
    let move: { row: number; col: number } | null = null;

    if (ticTacToeDifficulty === 'easy') {
      move = getRandomMove(board);
    } else if (ticTacToeDifficulty === 'medium') {
      move = Math.random() < 0.5
        ? getBestMove(board)
        : getRandomMove(board);
    } else {
      move = getBestMove(board);
    }

    if (!move) return;

    const newBoard = board.map(row => [...row]);
    newBoard[move.row][move.col] = currentPlayer === 'O' ? 'X' : 'O';

    setTicTacToeGameBoard(newBoard);

    const winner = checkWinner(newBoard);
    if (winner) {
      if (winner === ticTacToeYouStartWith) {
        setPlayerOneScore(prev => prev + 1);
      } else {
        setPlayerTwoScore(prev => prev + 1);
      }
      setTicTacToePlayStarted(false);
      return;
    }

    const isDraw = newBoard.flat().every(cell => cell !== '');
    if (isDraw) {
      setDrawScore(prev => prev + 1);
      setTicTacToePlayStarted(false);
      return;
    }

    setCurrentPlayer(ticTacToeYouStartWith);
  };

  const getRandomMove = (board: string[][]) => {
    const empty: { row: number; col: number }[] = [];

    board.forEach((row, r) => {
      row.forEach((cell, c) => {
        if (cell === '') empty.push({ row: r, col: c });
      });
    });

    if (empty.length === 0) return null;

    return empty[Math.floor(Math.random() * empty.length)];
  };

  const getBestMove = (board: string[][]) => {
    let bestScore = -Infinity;
    let move = null;

    const ai = ticTacToeYouStartWith === 'O' ? 'X' : 'O';
    const human = ticTacToeYouStartWith;

    const minimax = (board: string[][], isMaximizing: boolean) => {
      const winner = checkWinner(board);
      if (winner === ai) return 1;
      if (winner === human) return -1;
      if (board.flat().every(cell => cell !== '')) return 0;

      if (isMaximizing) {
        let best = -Infinity;
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            if (board[r][c] === '') {
              board[r][c] = ai;
              let score = minimax(board, false);
              board[r][c] = '';
              best = Math.max(score, best);
            }
          }
        }
        return best;
      } else {
        let best = Infinity;
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            if (board[r][c] === '') {
              board[r][c] = human;
              let score = minimax(board, true);
              board[r][c] = '';
              best = Math.min(score, best);
            }
          }
        }
        return best;
      }
    };

    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (board[r][c] === '') {
          board[r][c] = ai;
          let score = minimax(board, false);
          board[r][c] = '';

          if (score > bestScore) {
            bestScore = score;
            move = { row: r, col: c };
          }
        }
      }
    }

    return move;
  };

  const checkWinner = (board: string[][]) => {
    const lines = [
      [board[0][0], board[0][1], board[0][2]],
      [board[1][0], board[1][1], board[1][2]],
      [board[2][0], board[2][1], board[2][2]],

      [board[0][0], board[1][0], board[2][0]],
      [board[0][1], board[1][1], board[2][1]],
      [board[0][2], board[1][2], board[2][2]],

      [board[0][0], board[1][1], board[2][2]],
      [board[0][2], board[1][1], board[2][0]],
    ];

    for (let line of lines) {
      if (line[0] && line.every(cell => cell === line[0])) {
        return line[0];
      }
    }

    return null;
  };



  return (
    <div className="tic-tac-toe-container">
      {!ticTacToeGameStarted && !ticTacToeRulesOpen &&
        <div className='tic-tac-toe-wrapper'>
          <div className='tic-tac-toe-header-wrapper'>
            <div className="tic-tac-toe-header">Tic Tac Toe</div>
            <div className="tic-tac-toe-game-mode-header">Choose a game mode to start</div>
          </div>

          <div className="tic-tac-toe-mode-boxes-wrapper">
            <div className="tic-tac-toe-mode-box" onClick={
              () => {
                setTicTacToeGameMode('computer');
                setTicTacToeGameStarted(true);
              }
            }>
              <img className='tic-tac-toe-image' src={playerVsComputerLogo} />
              <div className='tic-tac-toe-mode-description'>
                <div className="tic-tac-toe-mode-name">Play vs Computer</div>
                <div className="tic-tac-toe-mode-name-desctiption">Play against the computer</div>
              </div>
              <MdOutlineKeyboardArrowRight className="tic-tac-toe-start-mode-button-blue" />
            </div>

            <div className="tic-tac-toe-mode-box" onClick={
              () => {
                setTicTacToeGameMode('player');
                setTicTacToeGameStarted(true);
              }
            }>
              <img className='tic-tac-toe-image' src={playerVsPlayerLogo} />
              <div className='tic-tac-toe-mode-description'>
                <div className="tic-tac-toe-mode-name">Play vs Player</div>
                <div className="tic-tac-toe-mode-name-desctiption">Play on the same device</div>
              </div>
              <MdOutlineKeyboardArrowRight className="tic-tac-toe-start-mode-button-red" />
            </div>
          </div>

          <div className="tic-tac-toe-how-to-play-button" onClick={
            () => {
              setTicTacToeRulesOpen(!ticTacToeRulesOpen);
            }
          }><IoMdInformationCircleOutline />How to Play</div>
        </div>}

      {ticTacToeRulesOpen &&
        <div className="tic-tac-toe-rules-book-container-shadow">
          <div className="tic-tac-toe-rules-book-container">
            <img className='tic-tac-toe-rules-book-image' src={rulesBook} />
            <div className="tic-tac-toe-rules-book-play-button" onClick={
              () => {
                setTicTacToeRulesOpen(false);
              }
            }>GOT IT, LET'S PLAY! <MdOutlineKeyboardArrowRight className="tic-tac-toe-lets-play-button-arrow" /></div>
          </div>
        </div>
      }

      {ticTacToeGameStarted &&
        <div className="tic-tac-toe-game-container">
          <div className='tic-tac-toe-header-wrapper'>
            <div className="tic-tac-toe-game-header">Tic Tac Toe</div>
            <div className="tic-tac-toe-game-mode-header">{ticTacToeGameMode === 'computer' ? 'Play vs Computer' : 'Play vs Player'}</div>
            <div className="tic-tac-toe-scoring-container">
              <div className="tic-tac-toe-you-start-with-container">
                <div className="tic-tac-toe-you-start-with-header">{
                  ticTacToeGameMode === 'computer' ? 'You Start With' : 'Player 1 Starts With'
                }</div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <div
                    className={`tic-tac-toe-icon-box-O ${ticTacToeYouStartWith === 'O' ? 'selected-O' : ''
                      }`}
                    onClick={() => {
                      if (!ticTacToePlayStarted) {
                        setTicTacToeYouStartWith('O');
                      }
                    }}
                  >
                    <FaRegCircle className='tic-tac-toe-scoring-O' />
                  </div>
                  <div
                    className={`tic-tac-toe-icon-box-X ${ticTacToeYouStartWith === 'X' ? 'selected-X' : ''
                      }`}
                    onClick={() => {
                      if (!ticTacToePlayStarted) {
                        setTicTacToeYouStartWith('X');
                      }
                    }}
                  >
                    < GrClose className='tic-tac-toe-scoring-X' />
                  </div>

                </div>
              </div>

              {ticTacToeGameMode === 'computer' &&
                <div className="tic-tac-toe-difficulty-container">
                  <div className="tic-tac-toe-difficulty-header">Difficulty Level</div>
                  <div className="tic-tac-toe-difficulty-selection-container">
                    <div className={`tic-tac-toe-difficulty-option ${ticTacToeDifficulty === 'easy' ? 'selected-difficulty' : ''}`}
                      onClick={() => {
                        if (!ticTacToePlayStarted) {
                          setTicTacToeDifficulty('easy');
                        }
                      }}>
                      Easy
                      {ticTacToeDifficulty === 'easy' && (
                        <div className='tic-tac-toe-difficulty-star-circle'>
                          <FaStar className='tic-tac-toe-difficulty-star' />
                        </div>
                      )}
                    </div>
                    <div className={`tic-tac-toe-difficulty-option ${ticTacToeDifficulty === 'medium' ? 'selected-difficulty' : ''}`}
                      onClick={() => {
                        if (!ticTacToePlayStarted) {
                          setTicTacToeDifficulty('medium');
                        }
                      }}>
                      Medium
                      {ticTacToeDifficulty === 'medium' && (
                        <div className='tic-tac-toe-difficulty-star-circle'>
                          <FaStar className='tic-tac-toe-difficulty-star' />
                        </div>
                      )}
                    </div>
                    <div className={`tic-tac-toe-difficulty-option ${ticTacToeDifficulty === 'hard' ? 'selected-difficulty' : ''}`}
                      onClick={() => {
                        if (!ticTacToePlayStarted) {
                          setTicTacToeDifficulty('hard');
                        }
                      }}>
                      Hard
                      {ticTacToeDifficulty === 'hard' && (
                        <div className='tic-tac-toe-difficulty-star-circle'>
                          <FaStar className='tic-tac-toe-difficulty-star' />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="tic-tac-toe-difficulty-description">
                    {
                      ticTacToeDifficulty === 'easy' ? 'Easy: Relaxed gameplay with simple decisions.' :
                        ticTacToeDifficulty === 'medium' ? 'Medium: A balanced challenge for most players.' :
                          'Hard: Smart moves and near-perfect strategy.'
                    }
                  </div>
                </div>
              }

              <div style={{
                display: 'flex',
                flexDirection: 'row',
                gap: 'clamp(5px, 1vw, 10px)',
              }}>
                <div className="tic-tac-toe-score" style={{
                  borderBottomColor: ticTacToeYouStartWith === 'O' ? '#4A90E2' : '#FE3939',
                  borderBottomWidth: '3px'
                }}>
                  <div className="tic-tac-toe-score-header" style={{
                    color: ticTacToeYouStartWith === 'O' ? '#4A90E2' : '#FE3939'
                  }}>{
                      ticTacToeGameMode === 'computer' ? 'Your Score' : 'Player 1'
                    }</div>
                  <div className="tic-tac-toe-score-number">{playerOneScore}</div>
                </div>
                <div className="tic-tac-toe-score">
                  <div className="tic-tac-toe-score-header" style={{
                    fontWeight: 'normal'
                  }}>DRAW</div>
                  <div className="tic-tac-toe-score-number">{drawScore}</div>
                </div>
                <div className="tic-tac-toe-score" style={{
                  borderBottomColor: ticTacToeYouStartWith === 'X' ? '#4A90E2' : '#FE3939',
                  borderBottomWidth: '3px'
                }}>
                  <div className="tic-tac-toe-score-header" style={{
                    color: ticTacToeYouStartWith === 'X' ? '#4A90E2' : '#FE3939'
                  }}>{
                      ticTacToeGameMode === 'computer' ? 'Computer' : 'Player 2'
                    }</div>
                  <div className="tic-tac-toe-score-number">{playerTwoScore}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="tic-tac-toe-game-board">
            {ticTacToeGameBoard.map((row, rowIndex) => (
              <div className="tic-tac-toe-game-row" key={rowIndex}>
                {row.map((cell, colIndex) => (
                  <div
                    className="tic-tac-toe-game-cell"
                    key={colIndex}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                  >
                    {cell === 'O' && <FaRegCircle className='tic-tac-toe-O' />}
                    {cell === 'X' && <GrClose className='tic-tac-toe-X' />}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="tic-tac-toe-game-buttons">

            <button className={
              ticTacToePlayStarted ? 'tic-tac-toe-restart-game-button' : 'tic-tac-toe-start-game-button'
            } onClick={() => {
              setTicTacToeGameBoard([
                ['', '', ''],
                ['', '', ''],
                ['', '', '']
              ]);
              setCurrentPlayer(ticTacToeYouStartWith);
              setTicTacToePlayStarted(true);
            }}>{
                ticTacToePlayStarted ? 'Restart' : 'Start'
              }</button>




            <button className='tic-tac-toe-back-button' onClick={() => {
              setTicTacToeGameStarted(false);
              setTicTacToeGameMode('');
              setPlayerOneScore(0);
              setPlayerTwoScore(0);
              setDrawScore(0);
              setTicTacToeGameBoard([
                ['', '', ''],
                ['', '', ''],
                ['', '', '']
              ]);
              setTicTacToePlayStarted(false);
            }}><GrClose /> Back to Menu</button>
          </div>
        </div>
      }
    </div>
  )
}

export default TicTacToe;