import { useState, useEffect } from "react";
import axiosInstance from "../axios.js";

function Movies() {
  const [data, setData] = useState([{ articles: [] }]);

  const [loading, setLoading] = useState(false);

  async function apicall() {
    setLoading(true);
    const res = await axiosInstance.get(
      "https://omdbapi.com/?apikey=b4a72f49&s=batman&type=movie&page=%222%22"
    );
    setData(res.data);
    console.log(res.data);
    setLoading(false);
  }

  return (
    <div>
      <button onClick={() => apicall()}>get</button>
      <div></div>
    </div>
  );
}

export default Movies;
