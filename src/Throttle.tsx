import React, { useMemo, useRef } from "react";

function Throttle() {
  const throttle = (fn: any, delay: number) => {
    let lastTime = 0;
    return function (this: any, ...args: any[]) {
      const now = Date.now();
      if (now - lastTime >= delay) {
        lastTime = now;
        fn.apply(this, args);
      }
    };
  };
  //we can also use useMemo as we did in debounce but prefect solution we can use useRef

  // const demoThrottle = useMemo(
  //   () => throttle(() => console.log("this is demo"), 2000),
  //   [],
  // );
  const demoThrottle = useRef(
    throttle(() => console.log("this is demo"), 2000),
  ).current;
  return (
    <div>
      Throttle
      <button onClick={() => demoThrottle()}>Test</button>
    </div>
  );
}

export default Throttle;
