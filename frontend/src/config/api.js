export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  GET_CITY-GRID: () => API_BASE_URL + "/api/city-grid",
  GET_SIMULATION_STATE: () => API_BASE_URL + "/api/simulation/state",
  POST_SIMULATION_CONTROL: () => API_BASE_URL + "/api/simulation/control",
  GET_AGENT_COMMUNICATION: () => API_BASE_URL + "/api/agent/communication"
};
