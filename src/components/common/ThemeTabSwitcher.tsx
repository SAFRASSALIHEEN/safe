// src/components/common/ThemeToggle.tsx

'use client'

import { useState, useEffect } from 'react';
import { useTheme } from "next-themes";
import { Sun, Moon, Laptop } from "lucide-react";
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

// Define props for ThemeToggle
interface ThemeToggleProps {
  isCollapsed: boolean; // Add this prop
}

export default function ThemeTabSwitcher({ isCollapsed }: ThemeToggleProps) {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      // Improved skeleton for unmounted state
      <div className="flex items-center justify-center h-10 w-full animate-pulse bg-gray-200 dark:bg-gray-700 rounded-md">
        {/* Placeholder for when not mounted to prevent layout shift */}
      </div>
    );
  }

  return (
    <Tabs defaultValue={theme} onValueChange={setTheme}
          // Dynamically set width based on collapsed state
          className={isCollapsed ? "w-[50px]" : "w-[200px]"}>
      <TabsList
        className={`
          flex p-1 rounded-md dark:bg-[#1E293B] text-muted-foreground cursor-pointer

          ${isCollapsed
            ? 'flex-col h-[150px] w-full justify-start' // Vertical layout when collapsed
            : 'grid grid-cols-3 h-10 w-full justify-center' // Horizontal layout when expanded
          }
        `}
      >
        {/* Light Theme Tab */}
        <TabsTrigger
          value="light"
          title="Light Theme"
          aria-label="Switch to Light Theme"
          className={isCollapsed ? "w-full justify-center flex-1" : "w-auto justify-center"}
        >
          <Sun className="h-[1.2rem] w-[1.2rem]" />
          {/* Show label only when not collapsed */}
          
        </TabsTrigger>

        {/* Dark Theme Tab */}
        <TabsTrigger
          value="dark"
          title="Dark Theme"
          aria-label="Switch to Dark Theme"
          className={isCollapsed ? "w-full justify-center flex-1" : "w-auto justify-center"}
        >
          <Moon className="h-[1.2rem] w-[1.2rem]" />
          {/* Show label only when not collapsed */}
         
        </TabsTrigger>

        {/* System Theme Tab */}
        <TabsTrigger
          value="system"
          title="System Theme"
          aria-label="Switch to System Theme"
          className={isCollapsed ? "w-full justify-center flex-1" : "w-auto justify-center"}
        >
          <Laptop className="h-[1.2rem] w-[1.2rem]" />
          {/* Show label only when not collapsed */}
          
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}