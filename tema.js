(() => {
  const root = document.documentElement;
  const systemTheme = matchMedia("(prefers-color-scheme: light)");
  const storageKey = "francescozeta90-linktree-theme";
  let savedTheme;
  let button;

  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {
    // Theme switching is still available when browser storage is blocked.
  }

  function applyTheme() {
    const light = savedTheme === "light" || (savedTheme !== "dark" && systemTheme.matches);
    root.dataset.theme = light ? "light" : "dark";
    document.querySelector('meta[name="theme-color"]').content = light ? "#080e1f" : "#000000";

    if (button) {
      button.querySelector(".theme-icon").textContent = light ? "☀︎" : "☾"; 
      button.querySelector(".theme-label").textContent = light ? "Giorno" : "Notte";
      button.setAttribute("aria-label", light ? "Passa alla modalità notte" : "Passa alla modalità giorno");
    }
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    button = document.querySelector(".theme-toggle");
    button.addEventListener("click", () => {
      savedTheme = root.dataset.theme === "light" ? "dark" : "light";
      try {
        localStorage.setItem(storageKey, savedTheme);
      } catch {
        // Keep the choice in memory for the current page.
      }
      applyTheme();
    });
    applyTheme();
    button.hidden = false;
  });
})();
