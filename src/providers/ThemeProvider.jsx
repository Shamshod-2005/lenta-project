import { useEffect } from "react";
import { useThemeStore } from "../store/useThemeStore";

export const ThemeProvider = ({ children }) => {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return <>{children}</>;
};
