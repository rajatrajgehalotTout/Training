import { useState, useEffect } from "react";

function Wizard({ children }) {
  const [index, setIndex] = useState(0);
  const child = children[index];

  useEffect(() => {
    if (index > children.length - 1) {
      setIndex(0);
    }
    const interval = setInterval(() => {
      setIndex((i) => i + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, [index]);
  return (
    <div>
      <div>{child}</div>
      <button onClick={() => setIndex(index - 1)}>previous</button>
      <button onClick={() => setIndex(index + 1)}>next</button>
    </div>
  );
}

export default Wizard;
