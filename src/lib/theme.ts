/** Theme choice in localStorage; `initializeTheme` runs before paint to avoid a flash. */
export const themeStorageKey = "help-english:theme";

export const initializeTheme = `
  try {
    if (localStorage.getItem("${themeStorageKey}") === "light") {
      document.documentElement.dataset.theme = "light";
    }
  } catch {}
`;
