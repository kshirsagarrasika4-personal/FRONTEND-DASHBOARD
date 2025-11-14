import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://api.coingecko.com/api/v3", 
  timeout: 8000,
})

export async function get(url: string, params?: any) {
  const response = await apiClient.get(url, { params });
  return response.data;
}