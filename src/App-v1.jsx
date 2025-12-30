import { useState, useEffect } from "react";
import ApiCallOnStateChange from "./component/apiCallOnStateChange.jsx";
import ApiCallOnClick from "./component/apiCallOnClick.jsx";
import Movies from "./component/movies.jsx";
import Wizard from "./component/wizard.jsx";

import "./App.css";

function App1() {
  return (
    <div>
      <ApiCallOnStateChange />
      <hr />
      <hr />
      <ApiCallOnClick />
      <hr />
      <hr />
      <Movies />
      <hr />
      <hr />
      <Wizard>
        <img
          src="https://m.media-amazon.com/images/M/MV5BMzA2NDQzZDEtNDU5Ni00YTlkLTg2OWEtYmQwM2Y1YTBjMjFjXkEyXkFqcGc@._V1_SX300.jpg"
          alt=""
        />
        <img
          src="https://m.media-amazon.com/images/M/MV5BMmU5NGJlMzAtMGNmOC00YjJjLTgyMzUtNjAyYmE4Njg5YWMyXkEyXkFqcGc@._V1_SX300.jpg"
          alt=""
        />
        <img
          src="https://m.media-amazon.com/images/M/MV5BZTJkYjdmYjYtOGMyNC00ZGU1LThkY2ItYTc1OTVlMmE2YWY1XkEyXkFqcGc@._V1_SX300.jpg"
          alt=""
        />
      </Wizard>
    </div>
  );
}

export default App1;
