import { useState, useEffect } from "react";
import axiosInstance from "../axios.js";

function ApiCallOnStateChange() {
  const [data, setData] = useState([{ articles: [] }]);
  const [get, setGet] = useState(false);
  const [loading, setLoading] = useState(false);

  async function apicall() {
    setLoading(true);
    const res = await axiosInstance.get("/top-headlines?country=us");
    setData(res.data);
    console.log(res.data);
    setLoading(false);
  }
  useEffect(() => {
    apicall();
  }, [get]);
  return (
    <div>
      <button onClick={() => setGet(!get)}>get</button>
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

export default ApiCallOnStateChange;
