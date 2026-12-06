import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

declare global {
  interface Window {
    __410Theme?: {
      getTheme(): Theme;
      setTheme(theme: Theme): Theme;
    };
  }
}

const THEME_EVENT = "410-theme-change";

function currentTheme(): Theme {
  const theme = window.__410Theme?.getTheme() || document.documentElement.dataset.theme;
  return theme === "dark" ? "dark" : "light";
}

function applyFallback(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content",
    theme === "dark" ? "#141414" : "#ffffff"
  );
  try {
    localStorage.setItem("410:theme", theme);
  } catch {
    // Theme changes remain available for the current page without local storage.
  }
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: { theme } }));
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(currentTheme);

  useEffect(() => {
    function handleThemeChange(event: Event): void {
      const next = (event as CustomEvent<{ theme?: unknown }>).detail?.theme;
      if (next === "light" || next === "dark") setTheme(next);
    }
    window.addEventListener(THEME_EVENT, handleThemeChange);
    return () => window.removeEventListener(THEME_EVENT, handleThemeChange);
  }, []);

  const nextTheme: Theme = theme === "dark" ? "light" : "dark";
  const label = nextTheme === "dark" ? "Use dark theme" : "Use light theme";

  return (
    <button
      className={`theme-toggle ${className}`.trim()}
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        if (window.__410Theme) window.__410Theme.setTheme(nextTheme);
        else applyFallback(nextTheme);
      }}
    >
      {nextTheme === "dark" ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56" />
        </svg>
      )}
    </button>
  );
}
