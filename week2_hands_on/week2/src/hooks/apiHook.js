import { useState, useEffect } from "react";
import axiosInstance from "axios";

export const UseFetch = (url, options) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await axiosInstance(url, options);
      setData(response.data);
    } catch (error) {
      setError(error.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]); // Added url as dependency

  const refetch = () => {
    fetchData();
  };

  return { data, isLoading, error, refetch };
};
