// Loads the destinations from the local JSON file.

const DATA_URL = "data/destinations.json";

export async function getDestinations() {
  const response = await fetch(DATA_URL);

  if (!response.ok) {
    throw new Error(`Could not load destinations (status ${response.status}).`);
  }

  return response.json();
}
