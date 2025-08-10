import React, { useState } from "react";
import mockData from "../../data/mockData.json";
import { Header } from "../../components/Header";
import { PasteArea } from "../../components/PasteArea";
import { Dropdown } from "../../components/Dropdown";
import { TestCaseCard } from "../../components/TestCaseCard";
import { Button } from "../../components/ui/button";

export const Box = (): JSX.Element => {
  const [pasteValue, setPasteValue] = useState("");
  const [selectedGovPolicy, setSelectedGovPolicy] = useState("");
  const [selectedTestSuite, setSelectedTestSuite] = useState("");
  const [selectedTests, setSelectedTests] = useState<number[]>([]);

  // Get available test cases based on selected test suite
  const availableTestCases = selectedTestSuite 
    ? mockData.testCases[selectedTestSuite as keyof typeof mockData.testCases] || []
    : [];

  const handleTestToggle = (testId: number) => {
    setSelectedTests(prev => 
      prev.includes(testId) 
        ? prev.filter(id => id !== testId)
        : [...prev, testId]
    );
  };

  const handleSelectAll = () => {
    if (selectedTests.length === availableTestCases.length) {
      setSelectedTests([]);
    } else {
      setSelectedTests(availableTestCases.map(test => test.id));
    }
  };

  const handleTestSuiteChange = (value: string) => {
    setSelectedTestSuite(value);
    setSelectedTests([]); // Reset selected tests when policy changes
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        <PasteArea value={pasteValue} onChange={setPasteValue} />
        
        <div className="flex gap-6 mb-8 max-w-4xl mx-auto">
          <Dropdown 
            placeholder="Choose Gov Policy" 
            options={mockData.govPolicies}
            value={selectedGovPolicy}
            onChange={setSelectedGovPolicy}
            className="flex-1" 
          />
          <Dropdown 
            placeholder="Choose Test Suite" 
            options={mockData.testSuites}
            value={selectedTestSuite}
            onChange={handleTestSuiteChange}
            className="flex-1" 
          />
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Select cases</h2>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleSelectAll}
              className="bg-[#6366f1] text-white border-[#6366f1] hover:bg-[#5855eb] dark:bg-[#5855eb] dark:hover:bg-[#4f46e5]"
              disabled={availableTestCases.length === 0}
            >
              {selectedTests.length === availableTestCases.length ? 'Deselect all' : 'Select all'}
            </Button>
          </div>
          
          {availableTestCases.length > 0 ? (
            <div className="space-y-4 mb-8">
              {availableTestCases.map((test) => (
                <TestCaseCard
                  key={test.id}
                  title={test.title}
                  description={test.description}
                  isSelected={selectedTests.includes(test.id)}
                  onToggle={() => handleTestToggle(test.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                {selectedTestSuite ? 'No test cases available for the selected test suite' : 'Please select a test suite to view available test cases'}
              </p>
            </div>
          )}
          
          <div className="flex justify-center">
            <Button 
              className="bg-[#10b981] hover:bg-[#059669] dark:bg-[#059669] dark:hover:bg-[#047857] text-white px-8 py-3 text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={selectedTests.length === 0}
            >
              Run Selected Tests ({selectedTests.length})
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};