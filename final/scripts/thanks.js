// Displays the data sent by the trip planner form (form action page).

const LABELS = {
  name: "Name",
  email: "Email",
  month: "Month of travel",
  days: "Trip length (days)",
  budget: "Daily budget",
  interests: "Interests",
  favorites: "Saved destinations",
  notes: "Notes"
};

function showSubmission() {
  const params = new URLSearchParams(window.location.search);
  const container = document.querySelector("#submission");
  const greeting = document.querySelector("#greeting");

  const entries = Object.entries(LABELS)
    .map(([key, label]) => ({
      label,
      values: params.getAll(key).filter((value) => value.trim() !== "")
    }))
    .filter((entry) => entry.values.length > 0);

  if (entries.length === 0) {
    container.innerHTML = `<p>No form data was found. Fill out the <a href="plan.html#trip-planner">trip planner</a> to see your plan here.</p>`;
    return;
  }

  const name = params.get("name");
  if (name) {
    greeting.textContent = `Thank you, ${name}!`;
  }

  const list = document.createElement("dl");
  list.className = "summary";

  entries.forEach((entry) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const detail = document.createElement("dd");

    term.textContent = entry.label;
    detail.textContent = entry.values.join(", ");
    row.append(term, detail);
    list.append(row);
  });

  container.replaceChildren(list);
}

showSubmission();
