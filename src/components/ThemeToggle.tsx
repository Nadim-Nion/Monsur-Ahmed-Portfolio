import { useLayoutEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import "./theme.css";

// Local storage key
const key = "monsur-portfolio-theme";

// Theme type
type Theme = "light" | "dark";

// Read previously saved theme preference
const readPreference = (): Theme | null => {
  try {
    const value = localStorage.getItem(key);

    return value === "light" || value === "dark"
      ? value
      : null;
  } catch {
    return null;
  }
};

export const ThemeToggle = () => {
  // Saved user preference
  const [preference, setPreference] = useState(readPreference);

  // Detect operating system theme
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  // Determine active theme
  const dark = preference ? preference === "dark" : systemDark;

  // Synchronize system preference and browser tabs
  useLayoutEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");

    const syncSystem = () => {
      setSystemDark(query.matches);
    };

    const syncTabs = (event: StorageEvent) => {
      if (event.key === key || event.key === null) {
        setPreference(readPreference());
      }
    };

    syncSystem();

    query.addEventListener("change", syncSystem);
    window.addEventListener("storage", syncTabs);

    // Cleanup event listeners
    return () => {
      query.removeEventListener("change", syncSystem);
      window.removeEventListener("storage", syncTabs);
    };
  }, []);

  // Apply dark class to the HTML element
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Toggle between light and dark modes
  const toggle = () => {
    const next = dark ? "light" : "dark";

    setPreference(next);

    try {
      localStorage.setItem(key, next);
    } catch {
      // Keep the toggle functional if storage is unavailable.
    }
  };

  // Select icon based on the active theme
  const Icon = dark ? Sun : Moon;

  return (
    <button
      type="button"
      className="monsur-theme"
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
    >
      <Icon
        aria-hidden="true"
        size={22}
        strokeWidth={1.8}
      />
    </button>
  );
};