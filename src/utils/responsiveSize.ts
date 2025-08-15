export const getResponsiveSize = (
    desktopSize: number,
    tabletSize: number,
    mobileSize: number
  ): number => {
    if (typeof window !== "undefined") {
      const screenWidth = window.innerWidth;
  
      if (screenWidth <= 640) return mobileSize; // Mobile (<= 640px)
      if (screenWidth <= 1024) return tabletSize; // Tablet (641px - 1024px)
  
      return desktopSize; // Desktop (> 1024px)
    }
  
    return desktopSize; // Default fallback for SSR
  };
  