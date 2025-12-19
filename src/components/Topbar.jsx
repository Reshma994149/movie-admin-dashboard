import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Sun, Moon } from "lucide-react";

export default function Topbar() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div className="w-full flex justify-between p-4 bg-slate-800 text-white">
      <h2 className="font-bold text-xl">Dashboard</h2>

      <button
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="p-2 bg-slate-600 rounded"
      >
        {theme === "light" ? <Moon /> : <Sun />}
      </button>
    </div>
  );
}
