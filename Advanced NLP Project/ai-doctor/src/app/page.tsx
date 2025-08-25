'use client';

import { useState, useEffect } from 'react';
import {
  ChevronDown,
  Menu,
  Mic,
  Image,
  Lightbulb,
  FileText,
  BarChart3,
} from 'lucide-react';
import { Button } from '@/component/ui/Button';
import { ScrollArea } from '@/component/ui/ScrollArea';
import { Input } from '@/component/ui/Input';

export default function Component() {
  const [isDark, setIsDark] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState('General Doctor');

  useEffect(() => {
    setIsDark(true); // This could be updated based on a stored user preference, if available
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setIsDropdownOpen(false); // Close the dropdown after selection
  };

  return (
    <div className={`h-screen flex ${isDark ? 'dark' : ''}`}>
      {/* Sidebar */}
      <div className={`w-64 bg-background border-r border-border ${isSidebarOpen ? 'flex' : 'hidden'} md:flex flex-col`}>
        <div className="p-4 flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleSidebar}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        <ScrollArea className="flex-1 px-2">
          <div className="space-y-2 p-2">
            {/* Previous Sections */}
            <div className="pt-4">
              <h3 className="mb-2 px-4 text-sm font-semibold">Previous 7 Days</h3>
              <div className="space-y-1">
                <Button variant="ghost" className="w-full justify-start text-sm">
                  AB Test 
                </Button>
                <Button variant="ghost" className="w-full justify-start text-sm">
                  App Encryption 
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-background">
        {/* Header */}
        <header className="border-b border-border p-4 flex items-center justify-center">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Button variant="ghost" onClick={toggleDropdown}>
                <div className="flex justify-center font-bold">{selectedOption} <ChevronDown className="h-4 w-4 ml-1 mt-1" /></div>
              </Button>
              {isDropdownOpen && (
                <div className="absolute z-10 bg-gray-700 border border-border rounded shadow-lg mt-1 w-48">
                  <button className="block w-full text-left px-4 py-2 hover:bg-gray-200" onClick={() => handleOptionSelect('General Doctor')}>
                    General Doctor
                  </button>
                  <button className="block w-full text-left px-4 py-2 hover:bg-gray-200" onClick={() => handleOptionSelect('Psychotherapist')}>
                    Psychotherapist
                  </button>
                  <button className="block w-full text-left px-4 py-2 hover:bg-gray-200" onClick={() => handleOptionSelect('Physiotherapist')}>
                    Physiotherapist
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Chat Area */}
        <main className="flex-1 flex flex-col items-center justify-center p-4">
          <h1 className="text-4xl font-bold mb-8">What can I help with?</h1>

          {/* Message Input */}
          <div className="w-full max-w-2xl relative">
            <Input
              className="w-full pr-10 bg-background border-border"
              placeholder="Ask me anything"
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-2 top-1/2 -translate-y-1/2"
            >
              <Mic className="h-5 w-5" />
            </Button>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Button  className="flex items-center gap-2 bg-gray-800 p-2 rounded-full">
              <Image className="h-5 w-5" />
              <span className="text-sm font-medium">Upload Reports</span>
            </Button>
            <Button className="flex items-center gap-2 bg-gray-800 p-2 rounded-full" onClick={toggleDropdown}>
              <Lightbulb className="h-5 w-5" />
              <span className="text-sm font-medium">Change Doctor</span>
            </Button>
            <Button className="flex items-center gap-2 bg-gray-800 p-2 rounded-full">
              <FileText className="h-5 w-5" />
              <span className="text-sm font-medium">Summarize text</span>
            </Button>
            <Button className="flex items-center gap-2 bg-gray-800 p-2 rounded-full">
              <BarChart3 className="h-5 w-5" />
              <span className="text-sm font-medium">Analyze data</span>
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
