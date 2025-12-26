import React, { useState } from "react";

const arr = [
  {
    id: 1,
    name: "tab 1",
  },
  {
    id: 2,
    name: "tab 2",
  },
  {
    id: 3,
    name: "tab 3",
  },
];

function Tab() {
  const [num, setnum] = useState(1);
  return (
    <>
      <div>
        <button
          className="bg-sky-800 border border-b w-[100px] mx-auto"
          onClick={() => setnum(1)}
        >
          tab 1
        </button>
        <button
          className="bg-sky-800 border border-b w-[100px] mx-auto"
          onClick={() => setnum(2)}
        >
          tab 2
        </button>
        <button
          className="bg-sky-800 border border-b w-[100px] mx-auto"
          onClick={() => setnum(3)}
        >
          tab 3
        </button>
      </div>
      <div className="box-border rounded-xs border-solid size-auto h-auto bg-slate-400 m-[10px] p-[20px] flex flex-col">
        {arr[num - 1].name}
      </div>
    </>
  );
}

export default Tab;
