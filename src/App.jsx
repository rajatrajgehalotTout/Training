import Form from "./component/form.jsx";
import { useState } from "react";
import Model from "./component/model.jsx";
import LoadingData from "./component/Loading.jsx";
import "./App.css";
import Tab from "./component/tab.jsx";
import SearchDebounce from "./component/searchDebounce.jsx";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Form />
      <button
        className="bg-sky-800 border border-b w-[100px] mx-auto"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        {isOpen ? "Close model" : "Open model"}
      </button>
      <div>{isOpen && <Model isOpen={isOpen} />}</div>
      <LoadingData />
      <Tab />
      <SearchDebounce />
    </>
  );
}

export default App;
