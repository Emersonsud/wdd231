// Builds the HTML for a destination card with template literals.

export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function factsTemplate(destination) {
  const { region, type, bestTime, dailyBudgetUsd } = destination;

  return `
    <dl class="facts">
      <div><dt>Region</dt><dd>${region}</dd></div>
      <div><dt>Type of trip</dt><dd>${capitalize(type)}</dd></div>
      <div><dt>Best time</dt><dd>${bestTime}</dd></div>
      <div><dt>Budget</dt><dd>About $${dailyBudgetUsd} per day</dd></div>
    </dl>`;
}

export function cardTemplate(destination, options = {}) {
  const { isFavorite = false, showActions = true, headingLevel = 3 } = options;
  const { id, name, image, imageAlt } = destination;
  const heading = `h${headingLevel}`;

  const actions = showActions
    ? `<div class="card-actions">
        <button type="button" class="button" data-action="details" data-id="${id}" aria-label="View details for ${name}">View details</button>
        <button type="button" class="button button-outline" data-action="favorite" data-id="${id}" aria-pressed="${isFavorite}" aria-label="Save ${name} to favorites">${isFavorite ? "Saved" : "Save"}</button>
      </div>`
    : "";

  return `
    <article class="card">
      <img src="${image}" alt="${imageAlt}" width="560" height="420" loading="lazy">
      <div class="card-body">
        <${heading}>${name}</${heading}>
        ${factsTemplate(destination)}
        ${actions}
      </div>
    </article>`;
}
