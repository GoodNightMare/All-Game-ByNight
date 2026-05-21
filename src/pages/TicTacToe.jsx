import { use, useEffect, useState } from "react";

const TicTacToe = () => {
  let p1 = "X";
  let p2 = "O";
  let field = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  
  const [p1Block, setP1Block] = useState([]);
  const [p2Block, setP2Block] = useState([]);
  const [turn, setTurn] = useState(p1);
  const [winner, setWinner] = useState(null);

  const playGame = (block) => {
    if (winner) return;
  
    const totalPlayed = p1Block.length + p2Block.length;
    const maxBlocks = 9;
  
    const isP1Turn = turn === p1;
    const isP1Owns = p1Block.includes(block);
    const isP2Owns = p2Block.includes(block);
  
    // กรณีที่ยังเล่นไม่ครบ 9 ช่อง ➤ ห้ามแย่ง
    if (totalPlayed < maxBlocks) {
      if (isP1Owns || isP2Owns) {
        console.log("Block already taken");
        return;
      }
  
      if (isP1Turn) {
        setP1Block((prev) => [...prev, block]);
      } else {
        setP2Block((prev) => [...prev, block]);
      }
  
    } else {
      // ถ้าเล่นครบ 9 ช่องแล้ว ➤ ให้แย่งช่องของอีกฝ่ายได้
      if (isP1Turn) {
        // ถ้าของตัวเองไม่ต้องทำอะไร
        if (isP1Owns) return;
        setP2Block(prev => prev.filter(b => b !== block)); // เอาออกจากอีกฝ่าย
        setP1Block(prev => [...prev, block]); // ใส่เข้าไป
      } else {
        if (isP2Owns) return;
        setP1Block(prev => prev.filter(b => b !== block));
        setP2Block(prev => [...prev, block]);
      }
    }
  
    setTurn(isP1Turn ? p2 : p1);
  };
  

  useEffect(() => {
    checkWin(p1Block,p2Block)
  }, [p1Block,p2Block])

  const checkWin = (p1Block,p2Block) => {
    const HowWin = [
      [1,2,3],
      [1,4,7],
      [1,5,9],
      [2,5,8],
      [3,5,7],
      [3,6,9],
      [4,5,6],
      [7,8,9],
    ]

    for (let i = 0; i < HowWin.length; i++) {
      const [a, b, c] = HowWin[i];
      if (p1Block.includes(a) && p1Block.includes(b) && p1Block.includes(c)) {
        setWinner("Player 1 wins!");
        return;
      } else if (p2Block.includes(a) && p2Block.includes(b) && p2Block.includes(c)) {
        setWinner("Player 2 wins!");
        return;
      }
    }

  }

  return (
    <div>
      <h2 className="text-xl font-bold text-center">Game TicTacToe</h2>
      <div className="flex justify-center items-center gap-20 my-4">
        <h3 className={"text-lg font-bold text-center" + (turn === p1 ? " text-red-600" : "")}>Player 1: {p1}</h3>
        <h3 className={"text-lg font-bold text-center" + (turn === p2 ? " text-red-600" : "")}>Player 2: {p2}</h3>
      </div>
      <div className="grid grid-cols-3 border w-fit m-auto">
        {field.map((block,index)=>{
          return(
            <div onClick={()=>{playGame(block)}} key={index} className="flex justify-center items-center w-20 h-20 border">
              {p1Block.includes(block) && <h1 className="text-4xl font-bold text-red-600">{p1}</h1>}
              {p2Block.includes(block) && <h1 className="text-4xl font-bold text-blue-600">{p2}</h1>}
            </div>
          )
        })}
      </div>
      <div className="text-2xl font-bold text-center">{winner}</div>
    </div>
  );
};

export default TicTacToe
