import React from "react";
import { Button } from "./ui/button";

interface TestCaseCardProps {
  title: string;
  description: string;
  isSelected?: boolean;
  onToggle?: () => void;
}

export const TestCaseCard = ({ 
  title, 
  description, 
  isSelected = false,
  onToggle 
}: TestCaseCardProps): JSX.Element => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md dark:hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4 flex-1">
          <div 
            className={`w-5 h-5 rounded border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center cursor-pointer hover:border-gray-400 dark:hover:border-gray-500 transition-colors ${
              isSelected ? 'bg-[#4ade80] border-[#4ade80]' : 'bg-white dark:bg-gray-800'
            }`}
            onClick={onToggle}
          >
            {isSelected && (
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          
          <div className="flex-1">
            <h3 className="text-[#2d3748] dark:text-gray-200 font-medium text-lg mb-2">{title}</h3>
            <p className="text-[#718096] dark:text-gray-400 text-sm leading-relaxed">{description}</p>
          </div>
        </div>
        
        <Button 
          variant="outline" 
          size="sm"
          className="ml-4 bg-[#f7fafc] dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-[#4a5568] dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600"
        >
          Details
        </Button>
      </div>
    </div>
  );
};