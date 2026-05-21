import React, { useEffect, useState } from "react";

function Nonogram() {
  const sqrField = 15;
  const fieldPower = sqrField * sqrField;
  const [field, setField] = useState([]);
  const [colHints, setColHints] = useState([]);
  const [rowHints, setRowHints] = useState([]);
  const [win, setWin] = useState(false);
  const [selected, setSelected] = useState(Array(fieldPower).fill(0));

  useEffect(() => {
    const newField = Array.from({ length: fieldPower }, () =>
      Math.floor(Math.random() * 10)
    );
    const binaryField = newField.map((v) => (v >= 5 ? 0 : 1));
    setField(binaryField);
  }, []);

  useEffect(() => {
    const allColHints = [];
    for (let col = 0; col < sqrField; col++) {
      const colGroup = [];
      let count = 0;
      for (let row = 0; row < sqrField; row++) {
        const index = row * sqrField + col;
        if (field[index] === 1) count++;
        else if (count > 0) {
          colGroup.push(count);
          count = 0;
        }
      }
      if (count > 0) colGroup.push(count);
      allColHints.push(colGroup.length > 0 ? colGroup : [0]);
    }
    setColHints(allColHints);
  }, [field]);

  useEffect(() => {
    const allRowHints = [];
    for (let row = 0; row < sqrField; row++) {
      const rowGroup = [];
      let count = 0;
      for (let col = 0; col < sqrField; col++) {
        const index = row * sqrField + col;
        if (field[index] === 1) count++;
        else if (count > 0) {
          rowGroup.push(count);
          count = 0;
        }
      }
      if (count > 0) rowGroup.push(count);
      allRowHints.push(rowGroup.length > 0 ? rowGroup : [0]);
    }
    setRowHints(allRowHints);
  }, [field]);

  useEffect(() => {
    if (field.length > 0) {
      const isWin = field.every(
        (v, i) => (v === 1 && selected[i]) || (v === 0 && !selected[i])
      );
      if (isWin) setWin(true);
    }
  }, [selected]);

  // ✅ ขนาด cell responsive
  const cellSize = "min(6vw, 40px)";

  return (
    <div className="flex flex-col items-center px-2">
      <div className="mb-30 w-full">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center">
          Nonogram
        </h1>
      </div>

      <div className="mb-2">
        <div className="flex flex-row">
          {colHints.map((hint, i) => (
            <div
              key={i}
              style={{
                minWidth: "40px",
                height: "40px",
              }}
              className="flex flex-col justify-end items-center text-sm"
            >
              {hint.map((h, j) => (
                <div key={j}>{h}</div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-auto max-w-full whitespace-nowrap">
        <div>
          <div style={{ display: "inline-block", verticalAlign: "top" }}>
            {rowHints.map((hint, i) => (
              <div
                key={i}
                style={{
                  height: cellSize,
                  minWidth: `calc(${cellSize} * 1.5)`,
                  display: "flex",
                  alignItems: "center", // ✅ จัดกลางแนวตั้ง
                  justifyContent: "flex-end", // ✅ ชิดขวา
                  paddingRight: "4px",
                }}
              >
                {hint.join(" ")}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "inline-grid",
              gridTemplateColumns: `repeat(${sqrField}, ${cellSize})`,
              verticalAlign: "top",
              margin: "auto",
            }}
          >
            {field.map((_, index) => (
              <div
                key={index}
                style={{
                  width: cellSize,
                  height: cellSize,
                  border: "1px solid gray",
                  backgroundColor: selected[index] === 1 ? "black" : "white",
                  boxSizing: "border-box",
                  color: "red",
                  fontSize: "30px",
                  textAlign: "center",
                  lineHeight: cellSize, // จัดให้อยู่กลางช่อง
                  userSelect: "none",
                }}
                onClick={() => {
                  if (win) return;
                  setSelected((prev) => {
                    const newSelected = [...prev];
                    newSelected[index] = (newSelected[index] + 1) % 3;
                    return newSelected;
                  });
                }}
              >
                {selected[index] === 2 ? "✕" : ""}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "inline-block",
              verticalAlign: "top",
              opacity: 0,
            }}
          >
            {rowHints.map((hint, i) => (
              <div
                key={i}
                style={{
                  height: cellSize,
                  minWidth: `calc(${cellSize} * 1.5)`,
                  textAlign: "right",
                }}
              >
                {hint.join(" ")}
              </div>
            ))}
          </div>
        </div>
      </div>

      {win && (
        <div className="text-green-500 text-xl sm:text-2xl mt-4">You win!</div>
      )}
    </div>
  );
}

export default Nonogram;
