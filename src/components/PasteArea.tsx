import React from "react";
import { Clipboard } from "lucide-react";

interface PasteAreaProps {
  value: string;
  onChange: (value: string) => void;
}
export const PasteArea = ({ value, onChange }: PasteAreaProps): JSX.Element => {
  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-6 hover:border-gray-400 dark:hover:border-gray-500 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#3a4a5c] dark:bg-gray-600 rounded-full flex items-center justify-center">
            <Clipboard className="w-5 h-5 text-white" />
          </div>
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste Here..."
            className="flex-1 bg-transparent text-gray-700 dark:text-gray-300 text-lg placeholder-gray-500 dark:placeholder-gray-400 outline-none"
          />
        </div>
      </div>
    </div>
  );
};