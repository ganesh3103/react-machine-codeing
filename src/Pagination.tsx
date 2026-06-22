import React, { useEffect, useState } from "react";

function Pagination() {
  const data = [
    "Item 1",
    "Item 2",
    "Item 3",
    "Item 4",
    "Item 5",
    "Item 6",
    "Item 7",
    "Item 8",
    "Item 9",
    "Item 10",
    "Item 11",
    "Item 12",
    "Item 13",
    "Item 14",
    "Item 15",
    "Item 16",
    "Item 17",
    "Item 18",
    "Item 19",
    "Item 20",
    "Item 21",
    "Item 22",
    "Item 23",
    "Item 24",
    "Item 25",
    "Item 26",
    "Item 27",
    "Item 28",
    "Item 29",
    "Item 30",
    "Item 31",
    "Item 32",
    "Item 33",
    "Item 34",
    "Item 35",
    "Item 36",
    "Item 37",
    "Item 38",
    "Item 39",
    "Item 40",
    "Item 41",
    "Item 42",
    "Item 43",
    "Item 44",
    "Item 45",
    "Item 46",
    "Item 47",
    "Item 48",
    "Item 49",
    "Item 50",
  ];

  const [page, setpage] = useState(1);
  const pageLimit = 10;
  const startIndex = (page - 1) * pageLimit;
  const result = data.slice(startIndex, startIndex + pageLimit);
  const totalpageNo = Math.ceil(data.length / pageLimit);
  const onNextClick = () => {
    if (page < totalpageNo) setpage((prev) => prev + 1);
  };
  const onPrevClick = () => {
    if (page > 1) {
      setpage((prev) => prev - 1);
    }
  };
  return (
    <div>
      <button onClick={onPrevClick}>prev</button>
      <button onClick={onNextClick}>next</button>
      Pagination
      {result.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
}

export default Pagination;
