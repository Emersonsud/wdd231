import "./common.js";
import { discoverItems } from "../data/discover.mjs";

/* ---------- Last visit message (localStorage) ---------- */
function showVisitMessage() {
  const text = document.querySelector("#visit-text");
  const msPerDay = 1000 * 60 * 60 * 24;
  const now = Date.now();
  let last = null;

  try {
    last = Number(localStorage.getItem("lastVisit")) || null;
    localStorage.setItem("lastVisit", now);
  } catch (error) {
    console.error("localStorage is not available:", error);
  }

  if (!last) {
    text.textContent = "Welcome! Let us know if you have any questions.";
    return;
  }

  const days = Math.floor((now - last) / msPerDay);
  if (days < 1) {
    text.textContent = "Back so soon! Awesome!";
  } else {
    text.textContent = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
  }
}

document.querySelector("#visit-close").addEventListener("click", () => {
  document.querySelector("#visit-message").hidden = true;
});

/* ---------- Cards ---------- */
function displayItems(items) {
  const container = document.querySelector("#discover-grid");
  items.forEach((item) => {
    const card = document.createElement("article");
    card.classList.add("discover-card", `d${item.id}`);

    const title = document.createElement("h2");
    title.textContent = item.name;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = `images/${item.image}`;
    img.alt = item.alt;
    img.width = 300;
    img.height = 200;
    img.loading = "lazy";
    figure.appendChild(img);

    const address = document.createElement("address");
    address.textContent = item.address;

    const description = document.createElement("p");
    description.textContent = item.description;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Learn More";
    button.setAttribute("aria-label", `Learn more about ${item.name}`);
    button.addEventListener("click", () => {
      window.open(item.url, "_blank", "noopener");
    });

    card.append(title, figure, address, description, button);
    container.appendChild(card);
  });
}

showVisitMessage();
displayItems(discoverItems);
