import axios from "axios";

const USER_API = "http://localhost:8081/users";

export const getUsers = async () => {
  const response = await axios.get(`${USER_API}/all`);
  return response.data;
};

export const getUserById = async (id) => {
  const response = await axios.get(`${USER_API}/${id}`);
  return response.data;
};