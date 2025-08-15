// components/Header.tsx
import { useTranslation } from 'react-i18next';

const Header = () => {
  const { t } = useTranslation();

  return (
    <header className="bg-gray-800 text-white p-4">
      <h1 className="text-xl">{t('greeting')}</h1>
      <p>{t('welcome')}</p>
    </header>
  );
};

export default Header;

// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import LanguageSwitcher from "./LanguageSwitcher";


// const Header = () => {
//   const pathname = usePathname();

//   return (
//     <header className="flex justify-between items-center p-4 bg-gray-800 text-white">
//       <h1 className="text-xl font-bold">My Website</h1>
//       <LanguageSwitcher />
//     </header>
//   );
// };

// export default Header;

