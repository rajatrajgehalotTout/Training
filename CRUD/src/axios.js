import axios from "axios";

const axiosinstance = axios.create({
  // baseURL: "https://6954b4c41cd5294d2c7d42b6.mockapi.io/api/v1",
  baseURL: "https://jsonplaceholder.typicode.com",
});

axiosinstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosinstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosinstance;
