import axios from "axios";

const axiosInstance = axios.create({
  //baseURL: "https://newsapi.org/v2",
});

//request interceptors
axiosInstance.interceptors.request.use(
  (config) => {
    config.headers.Authorization = `945a448dd9334f88b7e70b1ab1bd9414`;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

//response interceptors
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
