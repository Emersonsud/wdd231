import { getDestinations } from "./data.js";
import { getFavorites } from "./storage.js";

const MAX_NOTES = 300;

async function showSavedDestinations() {
  const note = document.querySelector("#saved-note");
  const list = document.querySelector("#saved-list");
  const field = document.querySelector("#favorites-field");
  const ids = getFavorites();

  if (ids.length === 0) {
    note.textContent =
      "You have no saved destinations yet. Save some on the destinations page and they will appear here.";
    return;
  }

  try {
    const destinations = await getDestinations();
    const names = destinations
      .filter((destination) => ids.includes(destination.id))
      .map((destination) => destination.name);

    list.innerHTML = names.map((name) => `<li>${name}</li>`).join("");
    field.value = names.join(", ");
    note.textContent =
      "These saved destinations will be included in your trip plan.";
  } catch (error) {
    console.error(error);
    note.textContent = "Your saved destinations could not be loaded right now.";
  }
}

function setupNotesCounter() {
  const notes = document.querySelector("#notes");
  const counter = document.querySelector("#notes-count");

  const update = () => {
    counter.textContent = `${notes.value.length} of ${MAX_NOTES} characters used`;
  };

  notes.addEventListener("input", update);
  update();
}
function setupValidationMessages() {
  const fields = document.querySelectorAll(
    "form input, form select, form textarea",
  );

  fields.forEach((field) => {
    field.addEventListener("invalid", () => {
      field.setCustomValidity("");

      if (field.validity.valueMissing) {
        field.setCustomValidity(
          field.type === "radio"
            ? "Please choose one option."
            : "Please fill out this field.",
        );
      } else if (field.validity.typeMismatch) {
        field.setCustomValidity("Please enter a valid email address.");
      } else if (
        field.validity.rangeUnderflow ||
        field.validity.rangeOverflow
      ) {
        field.setCustomValidity("Please enter a number between 1 and 60.");
      }
    });

    field.addEventListener("input", () => field.setCustomValidity(""));
  });
}

showSavedDestinations();
setupNotesCounter();
setupValidationMessages();
