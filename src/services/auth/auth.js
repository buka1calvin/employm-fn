import customAxios from "../api/customAxios";

const paths = {
  login: "/auth/login",
  register: "/auth/register",
  me: "/auth/me",
};

const readError = (error) => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    "Request failed"
  );
};

export const login = async (email, password) => {
  try {
    const res = await customAxios.post(paths.login, { email, password });
    const payload = res.data?.data;
    const token = payload?.accessToken;

    if (token) {
      localStorage.setItem("token", token);
    }

    return payload?.user || null;
  } catch (error) {
    throw new Error(readError(error), { cause: error });
  }
};

export const register = async (body) => {
  try {
    const res = await customAxios.post(paths.register, body);
    return res.data?.data;
  } catch (error) {
    throw new Error(readError(error), { cause: error });
  }
};

export const getUser = async () => {
  try {
    const res = await customAxios.get(paths.me);
    return res.data?.data?.user || null;
  } catch (error) {
    throw new Error(readError(error), { cause: error });
  }
};

export const clearSession = () => {
  localStorage.removeItem("token");
};