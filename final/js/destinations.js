import { getDestinations } from "./data.js";
import { cardTemplate, factsTemplate, capitalize } from "./cards.js";
import { getFavorites, toggleFavorite, getFilters, saveFilters } from "./storage.js";

const grid = document.querySelector("#destination-grid");
const status = document.querySelector("#results-status");
const errorMessage = document.querySelector("#load-error");
const emptyMessage = document.querySelector("#empty-message");
const typeSelect = document.querySelector("#filter-type");
const regionSelect = document.querySelector("#filter-region");
const sortSelect = document.querySelector("#filter-sort");
const favoritesOnly = document.querySelector("#filter-favorites");
const resetButton = document.querySelector("#reset-filters");
const modal = document.querySelector("#destination-modal");
const modalContent = document.querySelector("#modal-content");
const modalFavorite = document.querySelector("#modal-favorite");

const sorters = {
  name: (a, b) => a.name.localeCompare(b.name),
  "budget-low": (a, b) => a.dailyBudgetUsd - b.dailyBudgetUsd,
  "budget-high": (a, b) => b.dailyBudgetUsd - a.dailyBudgetUsd
};

let destinations = [];
let openDestinationId = null;

function readFilters() {
  return {
    type: typeSelect.value,
    region: regionSelect.value,
    sort: sortSelect.value,
    favoritesOnly: favoritesOnly.checked
  };
}

function applyFilters(list, filters, favorites) {
  return list
    .filter((destination) => filters.type === "all" || destination.type === filters.type)
    .filter((destination) => filters.region === "all" || destination.region === filters.region)
    .filter((destination) => !filters.favoritesOnly || favorites.includes(destination.id))
    .sort(sorters[filters.sort]);
}

function describeResults(results) {
  if (results.length === 0) {
    return "No destinations match your filters.";
  }

  const total = results.reduce((sum, destination) => sum + destination.dailyBudgetUsd, 0);
  const average = Math.round(total / results.length);

  return `Showing ${results.length} destination${results.length === 1 ? "" : "s"}. Average budget: about $${average} per day.`;
}

function render(focusId) {
  const favorites = getFavorites();
  const results = applyFilters(destinations, readFilters(), favorites);

  grid.innerHTML = results
    .map((destination) => cardTemplate(destination, {
      isFavorite: favorites.includes(destination.id),
      headingLevel: 2
    }))
    .join("");

  status.textContent = describeResults(results);
  emptyMessage.hidden = results.length > 0;

  if (focusId) {
    const button = grid.querySelector(`[data-action="favorite"][data-id="${focusId}"]`);
    if (button) {
      button.focus();
    }
  }
}

function populateRegions() {
  const regions = [...new Set(destinations.map((destination) => destination.region))].sort();

  regionSelect.insertAdjacentHTML(
    "beforeend",
    regions.map((region) => `<option value="${region}">${region}</option>`).join("")
  );
}

function restoreFilters() {
  const saved = getFilters();
  const hasOption = (select, value) => [...select.options].some((option) => option.value === value);

  if (hasOption(typeSelect, saved.type)) {
    typeSelect.value = saved.type;
  }
  if (hasOption(regionSelect, saved.region)) {
    regionSelect.value = saved.region;
  }
  if (hasOption(sortSelect, saved.sort)) {
    sortSelect.value = saved.sort;
  }
  favoritesOnly.checked = saved.favoritesOnly === true;
}

function updateModalFavorite() {
  const isFavorite = getFavorites().includes(openDestinationId);

  modalFavorite.textContent = isFavorite ? "Saved to favorites" : "Save to favorites";
  modalFavorite.setAttribute("aria-pressed", String(isFavorite));
}

function openModal(id) {
  const destination = destinations.find((item) => item.id === id);

  if (!destination) {
    return;
  }

  openDestinationId = id;

  modalContent.innerHTML = `
    <img class="modal-image" src="${destination.image}" alt="${destination.imageAlt}" width="560" height="420">
    <h2 id="modal-title">${destination.name}</h2>
    <p class="modal-place">${destination.state}, ${destination.region} region</p>
    <p>${destination.description}</p>
    <h3>Highlights</h3>
    <ul>
      ${destination.highlights.map((highlight) => `<li>${highlight}</li>`).join("")}
    </ul>
    <h3>Trip details</h3>
    ${factsTemplate(destination)}
    <p class="tip"><strong>Local tip:</strong> ${destination.tip}</p>`;

  updateModalFavorite();
  modal.showModal();
}

function handleGridClick(event) {
  const button = event.target.closest("button[data-action]");

  if (!button) {
    return;
  }

  const { action, id } = button.dataset;

  if (action === "details") {
    openModal(id);
  }

  if (action === "favorite") {
    toggleFavorite(id);
    render(id);
  }
}

function handleFilterChange() {
  saveFilters(readFilters());
  render();
}

function resetFilters() {
  typeSelect.value = "all";
  regionSelect.value = "all";
  sortSelect.value = "name";
  favoritesOnly.checked = false;
  handleFilterChange();
}

function setupEvents() {
  [typeSelect, regionSelect, sortSelect, favoritesOnly].forEach((control) => {
    control.addEventListener("change", handleFilterChange);
  });

  resetButton.addEventListener("click", resetFilters);
  grid.addEventListener("click", handleGridClick);

  modalFavorite.addEventListener("click", () => {
    toggleFavorite(openDestinationId);
    updateModalFavorite();
    render();
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest("[data-close]")) {
      modal.close();
    }
  });
}

async function init() {
  try {
    destinations = await getDestinations();
    populateRegions();
    restoreFilters();
    setupEvents();
    render();
  } catch (error) {
    console.error(error);
    status.textContent = "";
    errorMessage.hidden = false;
  }
}

init();
