import React, { useEffect, useState } from "react";
import useDebounce from "./hooks/debounce";
function CustomDebounce() {
  const [search, setSearch] = useState("");
  const deBounce = useDebounce(search, 5000);
  useEffect(() => {
    if (deBounce) {
      console.log("Api call");
    }
  }, [deBounce]);
  return (
    <div>
      CustomDebounce
      <input
        type="text"
        placeholder="debounce hook.."
        onChange={(e) => {
          setSearch(e.target.value);
        }}
      />
    </div>
  );
}

export default CustomDebounce;
