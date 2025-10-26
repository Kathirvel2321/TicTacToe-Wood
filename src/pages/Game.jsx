import React from 'react'
import { useState } from 'react'
import Home from './Home';
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const Game = () => {
const [board, setBoard] = useState(Array(9).fill(null));
const [isXturn, setIsXturn] = useState(true)
const [winner, setWinner] = useState(null)
const [isDraw, setIsDraw] = useState(false);

const location = useLocation();
const mode = location.state?.mode || "2player"
const isComputer = mode === "computer";
const checkWinner = (newBoard) =>{
  const lines=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [1,4,7],
    [0,3,6],
    [2,5,8],
    [0,4,8],
    [2,4,6],
  ];
  for(let [a,b,c] of lines){
    if(newBoard[a]&&
      newBoard[a] === newBoard[b] &&
      newBoard[a] == newBoard[c]
    ){
      return newBoard[a];
    }
  }
  return null;
};

const makeMove = (index, boardState) => {
  const newBoard = [...boardState];
  newBoard[index] = 'O';
  const result = checkWinner(newBoard);
  if(result) setWinner(result);
  else if(!newBoard.includes(null)) setIsDraw(true);
  setBoard(newBoard);
  setIsXturn(true);
}

const aiMove = (boardState) => {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  // 1. Win if possible
  for(let pattern of winPatterns){
    const [a,b,c] = pattern;
    const values = [boardState[a], boardState[b], boardState[c]];
    if(values.filter(v => v === 'O').length === 2 && values.includes(null)){
      const move = pattern[values.indexOf(null)];
      makeMove(move, boardState);
      return;
    }
  }

  // 2. Block player
  for(let pattern of winPatterns){
    const [a,b,c] = pattern;
    const values = [boardState[a], boardState[b], boardState[c]];
    if(values.filter(v => v === 'X').length === 2 && values.includes(null)){
      const move = pattern[values.indexOf(null)];
      makeMove(move, boardState);
      return;
    }
  }

  // 3. Take center
  if(boardState[4] === null){
    makeMove(4, boardState);
    return;
  }

  // 4. Take corners
  const corners = [0,2,6,8].filter(i => boardState[i] === null);
  if(corners.length > 0){
    makeMove(corners[Math.floor(Math.random()*corners.length)], boardState);
    return;
  }

  // 5. Take sides
  const sides = [1,3,5,7].filter(i => boardState[i] === null);
  if(sides.length > 0){
    makeMove(sides[Math.floor(Math.random()*sides.length)], boardState);
    return;
  }
}






const handleClick = (index) => {
  if (board[index] || winner) return;

  const newBoard = [...board];
  newBoard[index] = isXturn ? 'X' : 'O';

  const result = checkWinner(newBoard);
  if(result){
    setWinner(result);
  } else if(!newBoard.includes(null)){
    setIsDraw(true);
  }

  setBoard(newBoard);

  // Only toggle turn if 2 players
  if(!isComputer) setIsXturn(!isXturn);

  // AI move if vs computer and player just played X
  if(isComputer && isXturn && !result){
    setTimeout(() => aiMove(newBoard), 500);
  }
};


const handleReset= ()=>{
  setBoard(Array(9).fill(null));
  setIsXturn(true);
  setWinner(null);
  setIsDraw(false)
}




return (
    
      <div className='board'>
      
      <div className='flex flex-col  items-center h-screen w-screen'>
        
        <h1 className='Maintitle md:text-6xl text-5xl text-white font-extrabold  leading-tight mt-10 md:mt-5'>Wooden Tic-Tac-Toe</h1>
        <p className='text-3xl text-white/60'>
        {winner 
        ? ``
        :isDraw
        ? "" 
        : isXturn 
        ? "player X's Turn"
        : "player Y'x Turn"}
        </p>
        <div className="box-container border-8 rounded-3xl  border-amber-950/90 md:h-[70%] md:w-[35%] w-[90%]  mt-10 md:mt-5 grid grid-cols-3  bg-amber-800/10 p-4 gap-3">
            {board.map((value, index)=>(
              <div className='box relative flex border-4 justify-center rounded-3xl items-center border-amber-100/30 '><div
              key={index}
              onClick={()=>handleClick(index)}
              className={`boxes w-32 md:h-32 h-24 flex items-center justify-center text-5xl font-extrabold cursor-pointer rounded-2xl shadow-lg transition-all duration-300 
              ${value === 'X' ? 'bg-amber-700/80 text-white md:text-6xl' : 
               value === 'O' ? 'bg-amber-100 text-amber-800 md:text-6xl' : 
               'bg-amber-950/20 hover:bg-amber-800/30 '}`}
              >
                {value}
              </div>
            </div>
            ))}
            
        </div>
        {(winner || isDraw) && (
              <div className='absolute h-full w-full  inst-0 flex flex-col items-center justify-center ng-amber-950/80 backdrop-blur-xl text-amber-950 md:text-8xl text-6xl -mt-20 md:-mt-0 font-extrabold z-10'>
               
                {winner ? `🏆 ${winner} Wins!`: "🤝 It's a Draw!"} </div>
            )}
        <div className='flex gap-5 mt-2 ' > 
        <button onClick={handleReset}
          className='md:text-4xl text-xl bg-amber-950 mt-2 px-12 py-2 rounded-2xl font-extrabold text-amber-400/40 hover:scale-105 z-20'>Reset Game</button>
        <Link to="/">
        <button className=' relative md:text-4xl text-xl bg-amber-950 mt-2 px-12 py-2 rounded-2xl font-extrabold text-amber-400/40 hover:scale-105 z-20'> Home </button>
        </Link>
      </div>
      </div>
      </div>
    
  )
}

export default Game
