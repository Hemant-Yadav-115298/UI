import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface DropdownProps {
  placeholder: string;
  options: Array<{ id: string; name: string; description?: string }>;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export const Dropdown = ({ placeholder, options, value, onChange, className = "" }: DropdownProps): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = options.find(option => option.id === value);

  return (
    <div className={`relative ${className}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md px-4 py-3 text-left text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-gray-500 transition-colors flex items-center justify-between"
      >
        <span>{selectedOption ? selectedOption.name : placeholder}</span>
        <ChevronDown className={`w-4 h-4 text-gray-500 dark:text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg z-10 max-h-60 overflow-y-auto">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => {
                onChange(option.id);
                setIsOpen(false);
              }}
              className="w-full px-4 py-3 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700 last:border-b-0"
            >
              <div className="font-medium">{option.name}</div>
              {option.description && (
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{option.description}</div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};