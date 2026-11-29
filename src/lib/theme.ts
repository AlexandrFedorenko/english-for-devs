export const themeStorageKey = "help-english:theme";

export const initializeTheme = `
  try {
    if (localStorage.getItem("${themeStorageKey}") === "light") {
      document.documentElement.dataset.theme = "light";
    }
  } catch {}
`;
