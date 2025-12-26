import { useState, useEffect } from "react";

function LoadingData() {
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState([]);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const res = await fetch("https://dragonball-api.com/api/characters");
      const data = await res.json();
      setData(data.items);
      setLoading(false);
    }

    load();
  }, [clicked]);

  return (
    <>
      <div className="box-border rounded-xs border-solid size-auto h-auto bg-slate-400 m-[10px] p-[20px] flex flex-col">
        <button
          onClick={() => setClicked(!clicked)}
          className="bg-sky-800 border border-b w-[100px] mx-auto my-5"
        >
          get data
        </button>
        {loading ? (
          <div>loading ......</div>
        ) : (
          <div>
            {data.map((el) => (
              <p>{el.name}</p>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default LoadingData;
