import React, { useCallback, useMemo, useState } from "react";

function Debounce() {
  const [search, setSearch] = useState("");

  function demoDebounce(fnCall: any, time: number) {
    let timer: ReturnType<typeof setTimeout>;
    return function (this: any, ...args: any) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        fnCall.apply(this, args);
      }, time);
    };
  }
  const simpleApiDemo = (value: string) => {
    console.log("API called:", value);
  };

  const debounce = useMemo(() => demoDebounce(simpleApiDemo, 5000), []);

  return (
    <div>
      Debounce
      <input
        type="text"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          // debounceresult(e.target.value);
          debounce(e.target.value);
        }}
      />
    </div>
  );
}

export default Debounce;
