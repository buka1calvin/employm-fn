import axios from "axios";

const customAxios = axios.create({
  baseURL: "http://localhost:4000/api",
  timeout: 50000,
  headers: {},
});

const requestHandler = (request) => {
  const token = localStorage.getItem("token") || "";
  if (token) {
    request.headers.Authorization = `Bearer ${token}`;
  }
  return request;
};

const errorHandler = (error) => {
  if (!error.response) {
    console.log("Network error", error.message);
    return Promise.reject(error);
  }
  if (error.response.status === 401) {
    localStorage.removeItem("token");
    if (window.location.pathname !== "/login") {
      window.location.href = "/login";
    }
  }
  return Promise.reject(error);
};

customAxios.interceptors.request.use(
  (request) => requestHandler(request),
  (err) => Promise.reject(err)
);

customAxios.interceptors.response.use(
  (response) => response,
  (error) => errorHandler(error)
);

export default customAxios;