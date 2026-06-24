export const Theme = {
  Light: {
    primary: "#c07528",
    secondary: "#f2e6d7",
    background: "#ffffff",
    text: "#333333",
    border: "#c07528",
  } as ThemeColors,
  Dark: {
    primary: "#c07528",
    secondary: "#333333",
    background: "#1a1a1a",
    text: "#f2e6d7",
    border: "#c07528",
  } as ThemeColors,
  themeSwitch: (currentTheme: "Light" | "Dark") => {
    return currentTheme === "Dark" ? Theme.Dark : Theme.Light;
  },
};

type ThemeColors = {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  border: string;
};
