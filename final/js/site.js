// Shared behavior for every page: responsive navigation and the demo video link.

// Paste the public link to your demo video here (YouTube, Loom, etc.).
// The footer link stays hidden until this value is set.
export const VIDEO_URL = "";

function setupNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");

  if (!toggle || !nav) {
    return;
  }

  const setOpen = (isOpen) => {
    nav.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  };

  toggle.addEventListener("click", () => {
    setOpen(!nav.classList.contains("open"));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function setupVideoLink() {
  if (!VIDEO_URL) {
    return;
  }

  document.querySelectorAll(".video-item").forEach((item) => {
    item.querySelector(".video-link").href = VIDEO_URL;
    item.hidden = false;
  });
}

document.documentElement.classList.add("js");
setupNavigation();
setupVideoLink();
