import axios from "axios";

const BASE_URL = "http://localhost:8080";

// ==========================
// DONORS
// ==========================
export const getDonors = () => axios.get(`${BASE_URL}/donors`);

export const addDonor = (data) =>
  axios.post(`${BASE_URL}/donors`, data);

// ==========================
// EMERGENCY
// ==========================
export const emergencyRequest = (data) =>
  axios.post(`${BASE_URL}/emergency`, data);

// ==========================
// PRIORITY DONORS (DSA)
// ==========================
export const getPriorityDonors = (location) =>
  axios.get(`${BASE_URL}/priorityDonors?location=${location}`);

// ==========================
// BEST DONOR (GREEDY)
// ==========================
export const getBestDonor = (location) =>
  axios.get(`${BASE_URL}/bestDonor?location=${location}`);

// ==========================
// SHORTEST PATH (DIJKSTRA)
// ==========================
export const getShortestPath = (source, destination) =>
  axios.get(
    `${BASE_URL}/shortestPath?source=${source}&destination=${destination}`
  );

// ==========================
// HOSPITALS
// ==========================
export const getHospitals = () =>
  axios.get(`${BASE_URL}/hospitals`);