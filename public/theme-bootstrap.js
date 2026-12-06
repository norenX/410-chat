(function () {
  "use strict";

  var STORAGE_KEY = "410:theme";
  var EVENT_NAME = "410-theme-change";
  var DARK_COLOR = "#141414";
  var LIGHT_COLOR = "#ffffff";
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function isTheme(value) {
    return value === "light" || value === "dark";
  }

  function readStoredTheme() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return isTheme(value) ? value : null;
    } catch (_error) {
      return null;
    }
  }

  function systemTheme() {
    return media.matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    var resolved = isTheme(theme) ? theme : systemTheme();
    document.documentElement.dataset.theme = resolved;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", resolved === "dark" ? DARK_COLOR : LIGHT_COLOR);
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { theme: resolved } }));
    return resolved;
  }

  function setTheme(theme) {
    if (!isTheme(theme)) return applyTheme(readStoredTheme() || systemTheme());
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (_error) {
      // The visual preference still applies for this document when storage is unavailable.
    }
    return applyTheme(theme);
  }

  window.__410Theme = {
    getTheme: function () {
      var current = document.documentElement.dataset.theme;
      return isTheme(current) ? current : systemTheme();
    },
    setTheme: setTheme
  };

  applyTheme(readStoredTheme() || systemTheme());

  window.addEventListener("storage", function (event) {
    if (event.key !== STORAGE_KEY) return;
    applyTheme(isTheme(event.newValue) ? event.newValue : systemTheme());
  });

  function handleSystemChange() {
    if (!readStoredTheme()) applyTheme(systemTheme());
  }

  if (typeof media.addEventListener === "function") media.addEventListener("change", handleSystemChange);
  else if (typeof media.addListener === "function") media.addListener(handleSystemChange);
}());
