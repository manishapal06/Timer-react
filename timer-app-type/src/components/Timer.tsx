import React, { useState, useRef } from "react";

// ✅ Defining Type for Timer State
interface TimerState {
  time: number; // elapsed time in seconds
  isRunning: boolean;
}

const Timer: React.FC = () => {
  const [state, setState] = useState<TimerState>({ time: 0, isRunning: false });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Start Timer
  const startTimer = () => {
    if (!state.isRunning) {
      setState({ ...state, isRunning: true });
      intervalRef.current = setInterval(() => {
        setState((prev) => ({ ...prev, time: prev.time + 1 }));
      }, 1000);
    }
  };

  // Stop Timer
  const stopTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setState({ ...state, isRunning: false });
  };

  // Reset Timer
  const resetTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setState({ time: 0, isRunning: false });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>⏱ Timer: {state.time} seconds</h2>
      <button onClick={startTimer} disabled={state.isRunning}>
        Start
      </button>
      <button onClick={stopTimer} disabled={!state.isRunning}>
        Stop
      </button>
      <button onClick={resetTimer}>Reset</button>
    </div>
  );
};

export default Timer;
