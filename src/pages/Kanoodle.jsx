import React, { use, useEffect, useState } from "react";
import Timer from "../components/Timer";

const colorMap = {
  red: "bg-red-500",
  "light-red": "bg-red-300",
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  yellow: "bg-yellow-400",
  orange: "bg-orange-500",
  amber: "bg-amber-400",
  mint: "bg-teal-300",
  "light-green": "bg-green-300",
  "dark-green": "bg-green-700",
  sky: "bg-sky-400",
  pink: "bg-pink-400",
};

function Kanoodle() {
  const [board, setBoard] = useState();
  const [pieces, setPieces] = useState([]);
  const [pieceTemplates, setPieceTemplates] = useState([]);
  const [selectedPieceId, setSelectedPieceId] = useState(null);

  const cellSize = window.innerWidth < 640 ? 20 : 28;

  const [movingPieceId, setMovingPieceId] = useState(null);

  const [showRules, setShowRules] = useState(false);

  const boardRef = React.useRef(null);

  const [draggingPiece, setDraggingPiece] = useState(null); // piece ที่กำลังลาก

  useEffect(() => {
    // แต่ละช่องมี type (ชื่อบล็อก) และ locked (ล็อกไว้หรือไม่)
    setBoard(
      Array(5)
        .fill()
        .map(() =>
          Array(11)
            .fill()
            .map(() => ({ type: null, locked: false }))
        )
    );

    setPieces([
      {
        pieceId: "A",
        type: "A",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 0],
          [0, 0, 0, 0],
        ],
        name: "สามเหลื่อมเล็ก",
        color: "sky",
      },
      {
        pieceId: "B",
        type: "B",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 0],
          [0, 0, 1, 1],
        ],
        name: "w หรือ m",
        color: "purple",
      },
      {
        pieceId: "C",
        type: "C",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "ตัว L",
        color: "blue",
      },
      {
        pieceId: "D",
        type: "D",
        shape: [
          [0, 0, 0, 0],
          [1, 0, 0, 0],
          [1, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "ตัว L ยาว",
        color: "light-red",
      },
      {
        pieceId: "E",
        type: "E",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [1, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "ปาท่องโก๋",
        color: "yellow",
      },
      {
        pieceId: "F",
        type: "F",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 0],
          [0, 1, 1, 0],
        ],
        name: "สี่เหลื่อมมีจุด",
        color: "mint",
      },
      {
        pieceId: "G",
        type: "G",
        shape: [
          [0, 0, 0, 0],
          [0, 0, 1, 0],
          [0, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "w a s d",
        color: "dark-green",
      },
      {
        pieceId: "H",
        type: "H",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 0],
          [0, 0, 1, 0],
        ],
        name: "สายฟ้า",
        color: "red",
      },
      {
        pieceId: "I",
        type: "I",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 1],
          [0, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "ตัว U",
        color: "light-green",
      },
      {
        pieceId: "J",
        type: "J",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 1],
        ],
        name: "ตัว V ใหญ่",
        color: "amber",
      },
      {
        pieceId: "K",
        type: "K",
        shape: [
          [0, 0, 0, 0],
          [1, 1, 0, 0],
          [0, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "สายฟ้ายาวขึ้น",
        color: "pink",
      },
      {
        pieceId: "L",
        type: "L",
        shape: [
          [0, 0, 0, 0],
          [0, 0, 0, 1],
          [0, 1, 1, 1],
          [0, 0, 1, 0],
        ],
        name: "ตัวประหลาด",
        color: "orange",
      },
    ]);
    setPieceTemplates([
      {
        pieceId: "A",
        type: "A",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 0],
          [0, 0, 0, 0],
        ],
        name: "สามเหลื่อมเล็ก",
        color: "sky",
      },
      {
        pieceId: "B",
        type: "B",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 0],
          [0, 0, 1, 1],
        ],
        name: "w หรือ m",
        color: "purple",
      },
      {
        pieceId: "C",
        type: "C",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "ตัว L",
        color: "blue",
      },
      {
        pieceId: "D",
        type: "D",
        shape: [
          [0, 0, 0, 0],
          [1, 0, 0, 0],
          [1, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "ตัว L ยาว",
        color: "light-red",
      },
      {
        pieceId: "E",
        type: "E",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [1, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "ปาท่องโก๋",
        color: "yellow",
      },
      {
        pieceId: "F",
        type: "F",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 0],
          [0, 1, 1, 0],
        ],
        name: "สี่เหลื่อมมีจุด",
        color: "mint",
      },
      {
        pieceId: "G",
        type: "G",
        shape: [
          [0, 0, 0, 0],
          [0, 0, 1, 0],
          [0, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "w a s d",
        color: "dark-green",
      },
      {
        pieceId: "H",
        type: "H",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 0],
          [0, 0, 1, 0],
        ],
        name: "สายฟ้า",
        color: "red",
      },
      {
        pieceId: "I",
        type: "I",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 1],
          [0, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "ตัว U",
        color: "light-green",
      },
      {
        pieceId: "J",
        type: "J",
        shape: [
          [0, 0, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 0, 0],
          [0, 1, 1, 1],
        ],
        name: "ตัว V ใหญ่",
        color: "amber",
      },
      {
        pieceId: "K",
        type: "K",
        shape: [
          [0, 0, 0, 0],
          [1, 1, 0, 0],
          [0, 1, 1, 1],
          [0, 0, 0, 0],
        ],
        name: "สายฟ้ายาวขึ้น",
        color: "pink",
      },
      {
        pieceId: "L",
        type: "L",
        shape: [
          [0, 0, 0, 0],
          [0, 0, 0, 1],
          [0, 1, 1, 1],
          [0, 0, 1, 0],
        ],
        name: "ตัวประหลาด",
        color: "orange",
      },
    ]);
  }, []);

  const tryPlacePieceAtCell = (targetRow, targetCol) => {
    if (!board || !draggingPiece) return;

    const shape = draggingPiece.shape;
    const pieceType = draggingPiece.type;

    const boardHeight = board.length;
    const boardWidth = board[0].length;

    // 1️⃣ ตรวจสอบว่าแต่ละบล็อกย่อยใน shape วางได้ไหม
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (shape[r][c]) {
          const row = targetRow + r;
          const col = targetCol + c;

          if (
            row < 0 ||
            col < 0 ||
            row >= boardHeight ||
            col >= boardWidth ||
            board[row][col].locked ||
            (board[row][col].type !== null &&
              board[row][col].pieceId !== draggingPiece.pieceId)
          ) {
            console.warn("❌ Invalid placement at", {
              row,
              col,
              pieceType,
              reason: {
                outOfBounds:
                  row < 0 || col < 0 || row >= boardHeight || col >= boardWidth,
                locked: board[row]?.[col]?.locked,
                filled: board[row]?.[col]?.type !== null,
              },
            });
            return; // หยุดทันทีถ้าวางไม่ได้
          }
        }
      }
    }

    // 2️⃣ ลบตำแหน่งเดิมของชิ้นนี้ (หากกำลังย้าย)
    const newBoard = board.map((row) =>
      row.map((cell) =>
        cell?.pieceId === draggingPiece.pieceId
          ? { type: null, locked: false }
          : { ...cell }
      )
    );

    // 3️⃣ วางชิ้นใหม่ และเก็บ shape ปัจจุบันไว้ด้วย
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (shape[r][c]) {
          const row = targetRow + r;
          const col = targetCol + c;
          newBoard[row][col] = {
            type: pieceType,
            color: draggingPiece.color,
            locked: false,
            pieceId: draggingPiece.pieceId,
            currentShape: shape, // เก็บ shape ปัจจุบันไว้
          };
        }
      }
    }

    // 4️⃣ อัปเดต state
    setBoard(newBoard);

    // ลบออกจาก pieces เฉพาะกรณีลากมาจากถาด (ไม่ใช่การย้าย)
    setPieces((prev) =>
      prev.filter((p) => p.pieceId !== draggingPiece.pieceId)
    );

    // รีเซตสถานะการลาก
    setDraggingPiece(null);
    setMovingPieceId(null); // ถ้ามี state นี้อยู่
  };

  const rotateMatrix = (matrix) => {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const rotated = Array.from({ length: cols }, () => Array(rows).fill(0));

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        rotated[c][rows - 1 - r] = matrix[r][c];
      }
    }

    return rotated;
  };

  const getAnchorPoint = (shape) => {
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (shape[r][c]) return { row: r, col: c };
      }
    }
    return { row: 0, col: 0 }; // fallback
  };

  const flipMatrixHorizontal = (matrix) => {
    return matrix.map((row) => [...row].reverse());
  };

  const flipMatrixVertical = (matrix) => {
    return [...matrix].reverse();
  };

  const lockBoard = () => {
    if (!board) return;
    const shouldLock = board.some((row) =>
      row.some((cell) => cell && cell.pieceId && !cell.locked)
    );

    const newBoard = board.map((row) =>
      row.map((cell) => {
        if (cell && cell.pieceId) {
          return { ...cell, locked: shouldLock };
        }
        return cell;
      })
    );
    setBoard(newBoard);
  };

  return (
    <div>
      <div>
        <div className="text-center text-3xl font-bold m-5">Kanoodle</div>
        {showRules && (
          <div className="bg-white border border-gray-300 m-auto mb-5 p-4 rounded shadow-md text-sm max-w-xl">
            <h2 className="font-bold text-lg mb-2">🧩 วิธีการเล่น</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>กดที่ชิ้นส่วนเพื่อเลือกชิ้นที่จะวางบนกระดาน</li>
              <li>สามารถกดที่ชิ้นส่วนในกระดานเพื่อย้ายช่อง</li>
              <li>กด 🔄 เพื่อหมุนชิ้นส่วน</li>
              <li>กด ↔️ เพื่อพลิกซ้าย-ขวา</li>
              <li>กด ↕️ เพื่อพลิกบน-ล่าง</li>
              <li>กด 1 ครั้งที่ชิ้นส่วนในกระดานเพื่อย้ายช่อง</li>
              <li>กด 2 ครั้งที่ชิ้นส่วนในกระดานเพื่อเอาชิ้นส่วนออกจากกระดาน</li>
              <li>กดปุ่ม "Lock" เพื่อล็อกชิ้นส่วนทั้งหมดในกระดาน</li>
              <li>ทำให้ช่องในกระดานเต็มเพื่อชนะเกม !!!</li>
            </ul>
          </div>
        )}
        <div className="flex justify-around items-center my-5 flex-col">
          <div className="flex-1 flex justify-center flex-wrap gap-2">
            <div className="flex-1 flex justify-center">
              <button
                onClick={() => setShowRules(!showRules)}
                className="w-fit px-10 py-2 bg-green-300 text-white rounded-lg"
              >
                {showRules ? "❌" : "📘"}
              </button>
            </div>
            <div className="flex-1 flex justify-center">
              <button
                className="w-fit px-10 py-2 bg-blue-300 text-white rounded-lg"
                onClick={() => {
                  setBoard(
                    Array(5)
                      .fill()
                      .map(() =>
                        Array(11)
                          .fill()
                          .map(() => ({ type: null, locked: false }))
                      )
                  );
                  setPieces(pieceTemplates);
                  setSelectedPieceId(null);
                  setDraggingPiece(null);
                  setMovingPieceId(null);
                }}
              >
                Reset
              </button>
            </div>
            <div className="flex-1 flex justify-center">
              <button
                className="w-fit px-10 py-2 bg-gray-500 text-white rounded-lg"
                onClick={() => lockBoard()}
              >
                Lock
              </button>
            </div>
            <div className="flex-1 flex justify-center">
              <button
                className="w-fit px-10 py-2 bg-red-500 text-white rounded-lg"
                onClick={() => alert("กำลังพัฒนา")}
              >
                Level
              </button>
            </div>
          </div>
          <div className="flex-1 flex justify-center mt-5">
            <Timer />
          </div>
        </div>
        <div className="flex">
          <div className="m-auto">
            <div
              ref={boardRef}
              className="grid gap-1 bg-gray-400 m-auto p-2 rounded-lg"
              style={{ gridTemplateColumns: `repeat(11, minmax(0, 1fr))` }}
            >
              {board &&
                board.map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <div
                      key={`${rowIndex}-${colIndex}`}
                      className={`w-5 h-5 sm:w-7 sm:h-7 rounded-full border  
          ${
            (cell?.locked
              ? "bg-gray-500"
              : cell?.type
              ? `${colorMap[cell.color] || "bg-blue-300"}`
              : "bg-white") +
            (cell?.pieceId === movingPieceId ? " opacity-30" : "")
          }`}
                      onClick={() => {
                        if (draggingPiece) {
                          const anchor = getAnchorPoint(draggingPiece.shape);
                          tryPlacePieceAtCell(
                            rowIndex - anchor.row,
                            colIndex - anchor.col
                          );
                          setDraggingPiece(null);
                          setMovingPieceId(null);
                        } else if (cell && cell.pieceId && !cell.locked) {
                          // หา shape ปัจจุบันจากบอร์ด
                          let currentShape = null;
                          if (cell.currentShape) {
                            currentShape = cell.currentShape;
                          } else {
                            // fallback: ใช้จาก template
                            const template = pieceTemplates.find(
                              (p) => p.pieceId == cell.pieceId
                            );
                            currentShape = template?.shape;
                          }

                          if (!currentShape) return;

                          const pieceToDrag = {
                            pieceId: cell.pieceId,
                            type: cell.type,
                            shape: currentShape, // ใช้ shape ปัจจุบัน
                            color: cell.color,
                          };

                          setDraggingPiece(pieceToDrag);
                          setMovingPieceId(cell.pieceId);
                        }
                      }}
                      onDoubleClick={() => {
                        const cell = board[rowIndex][colIndex];
                        if (!cell || !cell.pieceId || cell.locked) return;

                        const pieceIdToRemove = cell.pieceId;

                        // หา shape ปัจจุบันจากบอร์ด
                        let currentShape = cell.currentShape;
                        if (!currentShape) {
                          // fallback: ใช้จาก template
                          const template = pieceTemplates.find(
                            (p) => p.pieceId === pieceIdToRemove
                          );
                          currentShape = template?.shape;
                        }

                        // ลบชิ้นส่วนออกจากบอร์ด
                        const newBoard = board.map((row) =>
                          row.map((c) => {
                            if (c?.pieceId === pieceIdToRemove) {
                              return { type: null, locked: false };
                            }
                            return c;
                          })
                        );
                        setBoard(newBoard);

                        const pieceTemplatesMap = pieceTemplates

                        const template = pieceTemplatesMap.find(
                          (p) => p.pieceId === pieceIdToRemove
                        );
                        if (!template) return;

                        // เพิ่มชิ้นส่วนกลับไปที่ถาดด้วย shape ปัจจุบัน
                        setPieces((prevPieces) => {
                          if (
                            prevPieces.some(
                              (p) => p.pieceId === pieceIdToRemove
                            )
                          ) {
                            return prevPieces;
                          }
                          return [
                            ...prevPieces,
                            {
                              pieceId: pieceIdToRemove,
                              type: pieceIdToRemove,
                              shape: currentShape || template.shape, // ใช้ shape ปัจจุบัน
                              name: template.name,
                              color: template.color,
                            },
                          ];
                        });
                        setDraggingPiece(null);
                        setSelectedPieceId(null);
                      }}
                    ></div>
                  ))
                )}
            </div>
          </div>
        </div>
        <div className="mt-8 text-center">
          <h2 className="text-xl font-semibold mb-2">ชิ้นส่วนทั้งหมด</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {pieces.map((piece, index) => {
              const anchor = getAnchorPoint(piece.shape); // คำนวณ anchor ก่อน

              return (
                <div
                  key={index}
                  className={`p-2 border rounded bg-white shadow text-center ${
                    selectedPieceId === piece.pieceId
                      ? "ring-2 ring-blue-500 animate-blink"
                      : ""
                  }`}
                >
                  <div
                    className="grid gap-1 m-auto "
                    onClick={(e) => {
                      setSelectedPieceId(piece.pieceId);
                      setDraggingPiece(piece);
                    }}
                    style={{
                      gridTemplateColumns: `repeat(${
                        piece.shape[0]?.length || 1
                      }, ${cellSize}px)`,
                    }}
                  >
                    {piece.shape.flatMap((row, rowIndex) =>
                      row.map((cell, colIndex) => {
                        const isAnchor =
                          rowIndex === anchor.row &&
                          colIndex === anchor.col &&
                          cell;

                        return (
                          <div
                            key={`${index}-${rowIndex}-${colIndex}`}
                            className={`relative w-5 h-5 sm:w-7 sm:h-7 rounded-full ${
                              cell ? colorMap[piece.color] : "bg-transparent"
                            }`}
                          >
                            {selectedPieceId === piece.pieceId && isAnchor && (
                              <div className="absolute top-1/2 left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 bg-black border-2 border-white rounded-full shadow-md animate-ping"></div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* ปุ่ม Rotate */}
                  <div className="flex justify-around mt-2">
                    <button
                      className="px-2 py-1 text-sm bg-gray-200 rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation(); // ป้องกันคลิกซ้อน
                        const newPieces = [...pieces];
                        newPieces[index] = {
                          ...newPieces[index],
                          shape: rotateMatrix(pieces[index].shape),
                        };
                        setPieces(newPieces);
                        setDraggingPiece(null);
                        setSelectedPieceId(null);
                      }}
                    >
                      🔄
                    </button>

                    <button
                      className="px-2 py-1 text-sm bg-gray-200 rounded-lg"
                      onClick={() => {
                        setPieces((prev) =>
                          prev.map((p) =>
                            p.pieceId === piece.pieceId
                              ? { ...p, shape: flipMatrixHorizontal(p.shape) }
                              : p
                          )
                        );

                        setDraggingPiece(null);
                        setSelectedPieceId(null);
                      }}
                    >
                      ↔️
                    </button>

                    <button
                      className="px-2 py-1 text-sm bg-gray-200 rounded-lg"
                      onClick={() => {
                        setPieces((prev) =>
                          prev.map((p) =>
                            p.pieceId === piece.pieceId
                              ? { ...p, shape: flipMatrixVertical(p.shape) }
                              : p
                          )
                        );

                        setDraggingPiece(null);
                        setSelectedPieceId(null);
                      }}
                    >
                      ↕️
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Kanoodle;