import { useState, useEffect } from "react";
import axiosInstance from "../axios.js";

function ApiCallOnClick() {
  const [data, setData] = useState([{ articles: [] }]);

  const [loading, setLoading] = useState(false);

  async function apicall() {
    setLoading(true);
    const res = await axiosInstance.get("/top-headlines?country=us");
    setData(res.data);
    console.log(res.data);
    setLoading(false);
  }

  return (
    <div>
      <button onClick={() => apicall()}>get</button>
      <div>
        {loading ? (
          <p>loading...</p>
        ) : (
          data.articles?.map((item) => (
            <div key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ApiCallOnClick;
