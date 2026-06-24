import React, { useState } from "react";

export const Undo = () => {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const add = () => {
    setHistory((prev) => [...prev, count]);
    setCount((c) => c + 1);
  };
  const remove = () => {
    setHistory((prev) => [...prev, count]);
    setCount((c) => c - 1);
  };
  const undo = () => {
    const prev = history[history.length - 1];
    setCount(prev);
    setHistory((prev) => prev.slice(0, -1));
    console.log(prev);
  };
  return (
    <div>
      {count}
      <button onClick={add}>increment</button>
      <button onClick={remove}>decrement</button>
      <button onClick={undo}>undo</button>
    </div>
  );
};
