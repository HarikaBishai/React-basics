import { createContext, useContext } from "react";
export type ThemeT = "light" | "dark";

export type ThemeContextT = {
  theme: ThemeT;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextT | null>(null);

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeContext");
  return ctx;
};
