import React, { Suspense } from "react";
import { useState } from "react";
//const Lazy = React.lazy(() => import("./component/Lazy.jsx"));
import Lazy from "./component/Lazy.jsx";

function App() {
  const [check, setCheck] = useState(false);
  return (
    <div>
      <input
        type="checkbox"
        onChange={() => setCheck(!check)}
        checked={check}
      ></input>
      <label>check</label>
      {check && (
        <Suspense fallback={<div>loading</div>}>
          <Lazy />
        </Suspense>
      )}
    </div>
  );
}

export default App;
