import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const fetchDashboard = async (country, uc) => {
  const res = await axios.get(`${BASE_URL}/dashboard`, {
    params: { country, uc }
  });
  return res.data;
};

export const fetchFilters = async () => {
  const res = await axios.get(`${BASE_URL}/filters`);
  return res.data;
};

export const fetchCountrySummary = async (country) => {
  const res = await axios.get(`${BASE_URL}/country-summary`, {
    params: { country }
  });
  return res.data;
};
