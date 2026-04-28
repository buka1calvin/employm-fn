import customAxios from "../api/customAxios";

const readError = (error) => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    "Request failed"
  );
};

export const getEmployees = async () => {
  try {
    const res = await customAxios.get("/employees");
    return res.data?.data || [];
  } catch (error) {
    throw new Error(readError(error), { cause: error });
  }
};

export const updateEmployee = async (id, body) => {
  try {
    const res = await customAxios.patch(`/employees/${id}`, body);
    return res.data?.data;
  } catch (error) {
    throw new Error(readError(error), { cause: error });
  }
};
