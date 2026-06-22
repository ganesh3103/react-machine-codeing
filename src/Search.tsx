import React, { useMemo, useState } from "react";
const Search = () => {
  const user = ["ganesh", "vishesh", "rupesh", "akash"];
  const [text, setText] = useState("");
  const filterRes = useMemo(() => {
    return user.filter((item) =>
      item.toLowerCase().includes(text.toLowerCase()),
    );
  }, [text]);
  return (
    <div>
      <input
        type="text"
        placeholder="Search name"
        onChange={(e) => setText(e.target.value)}
      />
      {filterRes.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
};
export default Search;
