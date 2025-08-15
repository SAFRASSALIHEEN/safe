'use client'
import { usePathname } from "next/navigation";
import Link from "next/link";

const LanguageSwitcher = () => {
  const pathname = usePathname() || "/"; // Fallback to "/"
  const locales = ["en", "es"];

  // Extract the current path without the locale
  const cleanPathname = pathname.replace(/^\/(en|es)/, "") || "/";

  return (
    <div className="flex space-x-2">
      {locales.map((lng) => (
        <Link
          key={lng}
          href={`/${lng}${cleanPathname}`}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
            pathname.startsWith(`/${lng}`)
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          {lng.toUpperCase()}
        </Link>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
