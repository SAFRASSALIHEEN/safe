import { ReactNode } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function TestLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-gray-50">
      <header className="flex items-center justify-between bg-white p-4 shadow-md">
        <h1 className="text-lg font-semibold text-blue-950 ">Test Layout</h1>
        <LanguageSwitcher />
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}
