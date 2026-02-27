const BASE_URL = "https://www.swapi.tech/api/";

const fetchCollection = async (endpoint) => {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) throw new Error("Error fetching " + endpoint);
  const data = await response.json();
  return data.results;
};

const fetchItem = async (endpoint, uid) => {
  const response = await fetch(`${BASE_URL}${endpoint}/${uid}`);
  if (!response.ok) throw new Error("Error fetching " + endpoint);
  const data = await response.json();
  return data.result;
};

export const getPeople = () => fetchCollection("people");
export const getPlanets = () => fetchCollection("planets");
export const getVehicles = () => fetchCollection("vehicles");

export const getPerson = (uid) => fetchItem("people", uid);
export const getPlanet = (uid) => fetchItem("planets", uid);
export const getVehicle = (uid) => fetchItem("vehicles", uid);
