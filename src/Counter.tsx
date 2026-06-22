import React, { useState } from "react";

function Counter() {
  const [counter, setCounter] = useState(0);
  const handleCounter = (type: string) => {
    if (type == "Incerement") {
      setCounter((prev) => prev + 1);
    } else if (type == "decrement") {
      setCounter((prev) => prev - 1);
    } else if (type == "reset") {
      setCounter(0);
    }
  };
  return (
    <div>
      <p>{counter}</p>
      <div className="button">
        <p onClick={() => handleCounter("Incerement")}>Incerement</p>
        <p onClick={() => handleCounter("decrement")}>Decrement</p>
        <button onClick={() => handleCounter("reset")}>reset</button>
      </div>
    </div>
  );
}

export default Counter;
