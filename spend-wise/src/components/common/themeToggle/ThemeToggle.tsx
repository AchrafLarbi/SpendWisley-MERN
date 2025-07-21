import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../../features/theme/themeSlice";
import { RootState } from "../../../app/store";
import { FiSun, FiMoon } from "react-icons/fi";
import "./themeToggle.scss";

const ThemeToggle: React.FC = () => {
  const dispatch = useDispatch();
  const { mode } = useSelector((state: RootState) => state.theme);

  const handleToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <button
      className="theme-toggle"
      onClick={handleToggle}
      aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
    >
      <div className={`toggle-track ${mode}`}>
        <div className="toggle-thumb">
          {mode === "light" ? (
            <FiSun className="icon sun" />
          ) : (
            <FiMoon className="icon moon" />
          )}
        </div>
      </div>
    </button>
  );
};

export default ThemeToggle;
