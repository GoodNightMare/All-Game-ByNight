import React, { useEffect, useState } from "react";
import Timer from "../components/Timer";

export default function SlidingPuzzle() {
  const [gridSize, setGridSize] = useState(3);
  const numberOfFields = gridSize * gridSize;
  const squareRoot = Math.sqrt(numberOfFields);
  const [field, setField] = useState();
  const [rightField, setRightField] = useState([]);
  const [leftField, setLeftField] = useState([]);
  const [directions, setDirections] = useState();
  const [winner, setWinner] = useState(false);
  const [moveCount, setMoveCount] = useState(0);
  const [isStart, setIsStart] = useState(false);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    let arr;
    do {
      arr = Array.from({ length: numberOfFields }, (_, i) => i + 1);
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    } while (!isSolvable(arr)); // 🔁 สุ่มซ้ำจนกว่าจะได้ที่ solvable

    setField(arr);
  }, [gridSize]);

  //chat gen
  const isSolvable = (field) => {
    const size = Math.sqrt(field.length);
    const flat = [...field];
    const empty = field.indexOf(field.length); // ช่องว่าง
    const rowFromBottom = size - Math.floor(empty / size);

    let inversions = 0;
    for (let i = 0; i < flat.length - 1; i++) {
      for (let j = i + 1; j < flat.length; j++) {
        if (
          flat[i] !== field.length &&
          flat[j] !== field.length &&
          flat[i] > flat[j]
        ) {
          inversions++;
        }
      }
    }

    if (size % 2 === 0) {
      return (rowFromBottom % 2 === 0) !== (inversions % 2 === 0);
    } else {
      return inversions % 2 === 0;
    }
  };

  useEffect(() => {
    const right = [];
    const left = [];

    for (let i = 1; i <= squareRoot - 1; i++) {
      right.push(i * squareRoot);
      left.push(i * squareRoot + 1);
    }

    setRightField(right);
    setLeftField(left);
  }, [gridSize]);

  const slide = (item, index) => {
    const holeIndex = field.indexOf(numberOfFields); // ช่องว่างอยู่ตรงไหน

    // ตรวจสอบว่า index กับ holeIndex อยู่ในแนวเดียวกันไหม
    const sameRow =
      Math.floor(index / squareRoot) === Math.floor(holeIndex / squareRoot);
    const sameCol = index % squareRoot === holeIndex % squareRoot;

    if (!sameRow && !sameCol) {
      return;
    }

    setIsStart(true); // ตั้งค่าสถานะเริ่มเกมเป็น true

    // ถ้าอยู่แถวเดียวกัน
    if (sameRow) {
      const direction = holeIndex > index ? 1 : -1; // ไปทางขวาหรือซ้าย
      const tilesToMove = [];

      for (let i = index; i !== holeIndex; i += direction) {
        tilesToMove.push(i);
      }

      setField((prev) => {
        const newField = [...prev];
        for (let i = tilesToMove.length - 1; i >= 0; i--) {
          newField[tilesToMove[i] + direction] = newField[tilesToMove[i]];
        }
        newField[index] = numberOfFields;
        return newField;
      });

      setMoveCount((prev) => prev + 1); // เพิ่มจำนวนการเลื่อน

      return;
    }

    // ถ้าอยู่คอลัมน์เดียวกัน
    if (sameCol) {
      const direction = holeIndex > index ? squareRoot : -squareRoot;
      const tilesToMove = [];

      for (let i = index; i !== holeIndex; i += direction) {
        tilesToMove.push(i);
      }

      setField((prev) => {
        const newField = [...prev];
        for (let i = tilesToMove.length - 1; i >= 0; i--) {
          newField[tilesToMove[i] + direction] = newField[tilesToMove[i]];
        }
        newField[index] = numberOfFields;
        return newField;
      });

      setMoveCount((prev) => prev + 1); // เพิ่มจำนวนการเลื่อน

      return;
    }

    // ไม่สามารถเลื่อนได้
    console.log("Not in same row or column with hole.");
  };

  const checkWin = () => {
    if (!Array.isArray(field)) return; // ป้องกัน error
    const isWin = field.every((item, index) => item === index + 1);
    if (isWin) {
      setWinner(true);
      setIsEnd(true); // ตั้งค่าสถานะจบเกม
      setIsStart(false); // ตั้งค่าสถานะเริ่มเกมเป็น false
      console.log("You win!");
    }
  };

  useEffect(() => {
    checkWin();
  }, [field]);

  return (
    <div>
      <div>
        <h1 className="text-center text-3xl font-bold m-10 text-green-600">
          Sliding Puzzle
        </h1>
        <div className="text-center mb-6">
          <label
            htmlFor="gridSize"
            className="mr-2 text-lg font-semibold text-gray-700"
          >
            เลือกขนาดตาราง :
          </label>
          <select
            id="gridSize"
            value={gridSize}
            onChange={(e) => {
              setGridSize(Number(e.target.value));
              setWinner(false); // รีเซ็ตสถานะชนะ
            }}
            className="border rounded px-3 py-1 text-lg"
          >
            <option value={3}>3 x 3</option>
            <option value={4}>4 x 4</option>
            <option value={5}>5 x 5</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center mb-6">
        <div>
          <Timer isStart={isStart} isEnd={isEnd} />
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-4 max-w-xs mx-auto mt-4 border border-gray-200">
          <p className="text-xl font-bold text-center text-indigo-600 flex items-center justify-center space-x-2">
            <span>🕹</span>
            <span>Moves: {moveCount}</span>
          </p>
        </div>
      </div>
      {numberOfFields && (
        <div
          className={`grid gap-2 w-fit m-auto p-4 bg-gray-100 rounded-xl shadow-lg ${
            gridSize === 3
              ? "grid-cols-3"
              : gridSize === 4
              ? "grid-cols-4"
              : "grid-cols-5"
          }`}
        >
          {field &&
            field.map((item, index) => {
              const isHidden = item === numberOfFields;

              return (
                <div
                  onClick={() => (!winner ? slide(item, index) : null)}
                  key={index}
                  className={`flex justify-center items-center 
                    w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 
                    rounded-xl transition-all duration-200
                    border-2 border-gray-300 cursor-pointer 
                    ${
                      isHidden
                        ? "bg-transparent border-none"
                        : "bg-white hover:bg-green-100 active:scale-95"
                    }`}
                >
                  {!isHidden && (
                    <h1 className="text-3xl font-bold text-green-600">
                      {item}
                    </h1>
                  )}
                </div>
              );
            })}
        </div>
      )}
      {winner && (
        <div>
          <h1 className="text-center text-3xl font-bold mt-10 text-green-600">
            You win!
          </h1>
        </div>
      )}
    </div>
  );
}
