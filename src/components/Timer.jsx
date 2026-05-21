import { useEffect, useRef, useState } from "react";

export default function Timer({ isStart, isEnd }) {
  const [elapsedTime, setElapsedTime] = useState(0); // หน่วย: ms
  const [running, setRunning] = useState(false);
  const startTimeRef = useRef(null);
  const intervalRef = useRef(null);

  // เริ่ม/หยุดตาม prop
  useEffect(() => {
    if (isStart) {
      setRunning(true);
    }
    if (isEnd) {
      setRunning(false);
    }
  }, [isStart, isEnd]);

  // ทำงานจริงของนาฬิกา
  useEffect(() => {
    if (running) {
      startTimeRef.current = Date.now() - elapsedTime;
      intervalRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 30);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [running]);

  const formatTime = (ms) => {
    const totalSeconds = ms / 1000;
    const minutes = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, "0");
    const seconds = Math.floor(totalSeconds % 60)
      .toString()
      .padStart(2, "0");
    const milliseconds = Math.floor((totalSeconds % 1) * 100)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}.${milliseconds}`;
  };

  return (
    <div className="text-center space-y-2">
      <h2 className="text-xl font-bold">⏱ เวลา: {formatTime(elapsedTime)}</h2>
      <div className="space-x-2">
        <button
          onClick={() => setRunning(true)}
          className="bg-green-500 text-white px-4 py-1 rounded"
        >
          เริ่ม
        </button>
        <button
          onClick={() => setRunning(false)}
          className="bg-yellow-500 text-white px-4 py-1 rounded"
        >
          หยุด
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setElapsedTime(0);
          }}
          className="bg-red-500 text-white px-4 py-1 rounded"
        >
          รีเซ็ต
        </button>
      </div>
    </div>
  );
}
