import React from "react";
import { Moon, Sun, User } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

export const Header = (): JSX.Element => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="w-full h-[80px] bg-[#3a4a5c] dark:bg-gray-800 flex items-center justify-between px-6">
      <div className="flex items-center">
        <div className="w-12 h-12 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center">
          <span className="text-[#3a4a5c] dark:text-white font-bold text-lg">RCE</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="w-10 h-10 bg-[#4a5a6c] dark:bg-gray-600 rounded-full flex items-center justify-center hover:bg-[#5a6a7c] dark:hover:bg-gray-500 transition-colors"
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-white" />
          ) : (
            <Moon className="w-5 h-5 text-white" />
          )}
        </button>
        <button className="w-10 h-10 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
          <User className="w-5 h-5 text-[#3a4a5c] dark:text-white" />
        </button>
      </div>
    </header>
  );
};