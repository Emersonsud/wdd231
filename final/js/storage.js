// Local storage helpers. Every call is wrapped in try...catch because
// storage can be blocked (private mode) or contain invalid data.

const FAVORITES_KEY = "discover-brazil-favorites";
const FILTERS_KEY = "discover-brazil-filters";

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error(`Could not read "${key}" from local storage.`, error);
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Could not save "${key}" to local storage.`, error);
  }
}

export function getFavorites() {
  const saved = readJson(FAVORITES_KEY, []);
  return Array.isArray(saved) ? saved : [];
}

export function toggleFavorite(id) {
  const favorites = getFavorites();
  const updated = favorites.includes(id)
    ? favorites.filter((favoriteId) => favoriteId !== id)
    : [...favorites, id];

  writeJson(FAVORITES_KEY, updated);
  return updated;
}

export function getFilters() {
  const saved = readJson(FILTERS_KEY, {});
  return saved && typeof saved === "object" ? saved : {};
}

export function saveFilters(filters) {
  writeJson(FILTERS_KEY, filters);
}
