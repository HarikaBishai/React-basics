import { useTheme } from "./ThemeContext";

const ThemeSetting = () => {
  const { theme, toggleTheme } = useTheme();

  return <button onClick={toggleTheme}>{theme}</button>;
};

export default ThemeSetting;
