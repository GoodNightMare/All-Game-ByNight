import React, { useEffect, useState } from "react";
import clsx from "clsx";

function ConnectFour() {
  const player_1 = {
    id: 1,
    color: "red",
  };
  const player_2 = {
    id: 2,
    color: "blue",
  };
  const [field, setField] = useState([]);
  const [colSelected, setColSelected] = useState(null);
  const [playerTurn, setPlayerTurn] = useState(player_1);
  const [winner, setWinner] = useState(null);
  const [player, setPlayer] = useState([]);
  const playerTurnColor =
    playerTurn.color === "red" ? "bg-red-100" : "bg-blue-100";

  useEffect(() => {
    const temp = [];
    for (let i = 0; i < 7; i++) {
      const row = [];
      for (let j = 0; j < 7; j++) {
        row.push({ id: i * 7 + j, color: "" });
      }
      temp.push(row);
    }
    setField(temp);

    setPlayer([
      { id: 1, color: "red" },
      { id: 2, color: "blue" },
    ]);
  }, []);

  const play = (rowIndex, index, player) => {
    if (winner) return;
    const newField = [...field];
    const column = newField[rowIndex];
    let placed = false;

    for (let i = column.length - 1; i >= 0; i--) {
      if (column[i].color === "") {
        column[i].color = player.color;
        placed = true;
        break;
      }
    }

    if (!placed) {
      alert("คอลัมน์นี้เต็มแล้ว!");
      return;
    }
    setField(newField);
    const flatField = newField.flat();
    console.log("test",flatField)
    const isWin = checkWin(flatField, player.color);
    if (isWin) {
      setWinner(player);
      return;
    }
    setPlayerTurn(playerTurn.id === player_1.id ? player_2 : player_1);
  };

function checkWin(cells, color, columns = 7) {
  const targetIndexes = cells
    .map((cell, index) => (cell.color === color ? index : null))
    .filter((index) => index !== null);

  const directions = [
    { step: 1, check: (i, next) => Math.floor(i / columns) === Math.floor(next / columns) }, // แนวนอน →
    { step: columns, check: (i, next) => next < cells.length },                             // แนวตั้ง ↓
    { step: columns - 1, check: (i, next) => i % columns !== 0 },                           // เฉียง ↙
    { step: columns + 1, check: (i, next) => (i + 1) % columns !== 0 }                      // เฉียง ↘
  ];

  for (let index of targetIndexes) {
    for (let { step, check } of directions) {
      let count = 1;
      let current = index;

      while (count < 4) {
        const next = current + step;

        // หยุดถ้า next ไม่ตรงกับตำแหน่งเป้าหมาย หรือทิศผิดพลาด
        if (!targetIndexes.includes(next) || !check(current, next)) break;

        count++;
        current = next;
      }

      if (count === 4) return true;
    }
  }

  return false;
}


  return (
    <div>
      <div className="text-center text-3xl font-bold m-5">Connect Four</div>
      <div className="flex justify-around mb-5">
        {player.map((item) => (
          <div
            key={item.id}
            className={clsx(
              "flex flex-col items-center border-4 p-5 rounded-lg",
              item.color === "red" ? `border-red-400` : "border-blue-400",
              playerTurn.id === item.id ? playerTurnColor : "bg-white"
            )}
          >
            <div className="font-bold text-xl">Player_{item.id}</div>
            <div
              className={clsx(
                "font-bold text-xl",
                item.color === "red" ? `text-red-400` : "text-blue-400"
              )}
            >
              {item.color || "No Color"}
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7  w-fit m-auto">
        {field.map((row, rowIndex) => (
          <div
            key={rowIndex}
            onClick={() => play(rowIndex, colSelected, playerTurn)}
            className={
              `` + (colSelected === rowIndex ? " bg-gray-300 rounded-lg" : "")
            }
            onMouseEnter={() => setColSelected(rowIndex)}
            onMouseLeave={() => setColSelected(null)}
            onTouchStart={() => setColSelected(rowIndex)}
            onTouchEnd={() => setColSelected(null)}
          >
            {row.map((item, index) => (
              <div
                key={index}
                className={
                  `border-2 border-gray-500 p-4 flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20  m-auto rounded-full` +
                  (item?.color === player_1.color ? " bg-red-400" : "") +
                  (item?.color === player_2.color ? " bg-blue-400" : "") +
                  (winner && item.color === "" ? " bg-gray-200" : "")
                }
              ></div>
            ))}
          </div>
        ))}
      </div>
      <div>
        {winner && (
          <div className="text-center text-3xl font-bold m-10 text-green-500">
            Player {winner.id} wins!
          </div>
        )}
      </div>
    </div>
  );
}

export default ConnectFour;
