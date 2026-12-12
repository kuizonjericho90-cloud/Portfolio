(() => {
  const storageKey = "jericho-portfolio-theme";
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(storageKey); } catch {}
  const initialTheme = savedTheme === "dark" || savedTheme === "light"
    ? savedTheme
    : (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  const applyTheme = theme => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === "dark" ? "#0e1722" : "#f2f7fa";
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      const dark = theme === "dark";
      button.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
      button.setAttribute("aria-pressed", String(dark));
      const icon = button.querySelector(".theme-icon");
      const label = button.querySelector(".theme-label");
      const iconText = dark ? "☀" : "☾";
      const labelText = dark ? "Light mode" : "Dark mode";
      if (icon && icon.textContent !== iconText) icon.textContent = iconText;
      if (label && label.textContent !== labelText) label.textContent = labelText;
    });
  };

  applyTheme(initialTheme);
  const themeObserver = new MutationObserver(() => applyTheme(document.documentElement.dataset.theme || initialTheme));
  themeObserver.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("click", event => {
    if (!event.target.closest("[data-theme-toggle]")) return;
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(storageKey, nextTheme); } catch {}
    applyTheme(nextTheme);
  });
})();
