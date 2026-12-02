import { getDestinations } from "./data.js";
import { cardTemplate } from "./cards.js";
import { getFavorites } from "./storage.js";

async function showFeatured() {
  const container = document.querySelector("#featured-grid");

  try {
    const destinations = await getDestinations();
    const featured = destinations.filter((destination) => destination.featured);

    container.innerHTML = featured
      .map((destination) => cardTemplate(destination, { showActions: false, headingLevel: 3 }))
      .join("");
  } catch (error) {
    console.error(error);
    container.innerHTML = `<p class="notice">The featured destinations could not be loaded right now. Visit the <a href="destinations.html">destinations page</a> to try again.</p>`;
  }
}

function showSavedCount() {
  const output = document.querySelector("#saved-count");
  const count = getFavorites().length;

  output.textContent = count === 0
    ? "You have not saved any destinations yet."
    : `You have saved ${count} destination${count === 1 ? "" : "s"}.`;
}

showFeatured();
showSavedCount();
