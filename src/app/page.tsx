"use client";

import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/store";
import {
  twoFactorSuccess,
  selectUser,
  setCurrentProduct,
  twoFactorlogout,
} from "@/store/slices/auth/twoFactor.Slice";
import { Product, User } from "@/models/auth_models/userModel";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import {
  getCookie,
  getCookies,
  setCookie,
  deleteCookie,
  hasCookie,
} from "cookies-next";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import voisekLogoBlue from "@/assets/images/B2C Favicon1.svg";
import EmpresasLogo from "@/assets/images/Empresas Favicon.svg";
import {
  ChevronsUpDown,
  PanelLeftClose,
  PanelRightClose,
  Menu,
  LogOut,
  MoreVertical,
  Settings,
} from "lucide-react";

// Import page components (ensure these paths are correct relative to Home.tsx)

import Billing from "@/app/billing/monthly/page";
import VoiSekB2CblacklistStatistics from "@/app/report/blacklist-statistic/page";
import VoiSekB2CBlacklist from "@/app/service-management/blacklist/page";
import VoiSekB2CWhitelist from "@/app/service-management/whitelist/page";
import EmpresasBlacklist from "@/app/service-management/empresas-blacklist/page";
import EmpresasSignedCallReport from "@/app/report/signed-call-report/page";
import EmpresasDashboard from "@/app/dashboard/empresas-dashboard/page";
import EmpresasBlockedCallReport from "@/app/report/empresas-blocked-call-report/page";
import EmpresasSignedCallStatistics from "@/app/statistics/empresas-signed-call-statistics/page";
import UserCallStatistic from "@/app/statistics/user-call-statistics/page";

// Import sidebar configuration and types (ensure this path is correct)
import {
  allSidebarItems,
  SidebarLinkItem,
  SidebarHeadingItem,
  SidebarDividerItem,
  SidebarFolderItem,
} from "@/config/sidebarConfig";
import { Products } from "@/constants/products"; // Ensure this path is correct
import { useRouter } from "next/navigation";
import { AuthService } from "@/services/authService";
import DeleteAlertDialog from "@/components/alerts/CustomAlertDialog"; // Ensure this path is correct
import ThemeTabSwitcher from "@/components/common/ThemeTabSwitcher";
import { LocalCookies, LocalStorage } from "@/constants/localService";
import VoisekDashboard from "./dashboard/voisek-dashboard/page";
import VoisekSignedCallReport from "./report/voisek-signed-call-report/page";
import VoisekBlockedCallReport from "./report/voisek-blocked-call-report/page";
import VoisekSignedCallStatistics from "./statistics/signed-call-statistics/page";
import VoisekJohnDoeCallStatistics from "./statistics/john-call-statistics/page";
import VoisekJohnDoeAuditTrail from "./audit-trail/voisek-john-doe-audit-trail/page";
import VoisekBlockCallStatistics from "./statistics/voisek-blocked-call-statistics/page";
import EmpresasAuditTrail from "./audit-trail/empresas-audit-trail/page";
import EmpresasBlockedCallStatistics from "./statistics/empresas-blockcall-statistic/page";
import { toast } from "sonner";
import {
  DialogHeader,
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChangePasswordForm } from "@/components/ui/change-password-form";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const currentUser = useSelector(selectUser); // Current user from Redux store

  const [isInitialHydrating, setIsInitialHydrating] = useState(true); // Tracks if initial state is being loaded
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false); // Sidebar collapse state
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false); // Mobile sidebar open state
  const [activeContent, setActiveContent] =
    useState<SidebarLinkItem["key"]>("voisek-dashboard"); // Key of the currently active content/page

  const [isLoadingContent, setIsLoadingContent] = useState(true); // Tracks if main content is loading
  const [currentProductName, setcurrentProductName] = useState<string>(
    Products.voisekB2C
  ); // Currently selected product (e.g., VoiSek B2C, Empresas)
  const [openFolderKey, setOpenFolderKey] = useState<string | null>(null); // Key of the folder explicitly opened by the user

  const router = useRouter();

  // Dynamic brand color based on the selected product
  const brandColor =
    currentProductName === Products.empresas ? "#28b868" : "#3128B7";

  // Memoized value to find the parent folder key of the currently active content
  // This will re-calculate only when `activeContent` changes.
  const activeFolderKey = useMemo(() => {
    // Find if activeContent is a child of any folder in allSidebarItems
    const parentFolder = allSidebarItems.find(
      (item) =>
        item.type === "folder" &&
        item.children.some((child) => child.key === activeContent)
    ) as SidebarFolderItem | undefined;
    return parentFolder ? parentFolder.key : null;
  }, [activeContent]); // Dependency array: recalculate if activeContent changes

  // Effect hook to load initial state from cookies (for Redux auth/product)
  // and from localStorage (for UI state like sidebar, active content, product)
  useEffect(() => {
    const authToken = getCookie(LocalCookies.authToken);
    const authUserCookie = getCookie(LocalCookies.authUser);
    const currentProductCookie = getCookie(LocalCookies.currentProduct);
    const storedActiveContent = localStorage.getItem(
      LocalStorage.activeContent
    );
    const storedProductName = localStorage.getItem(
      LocalStorage.currentProductName
    );
    const storedSidebarCollapsed = localStorage.getItem(
      LocalStorage.isSidebarCollapsed
    );
    let initialActiveContent: SidebarLinkItem["key"] = "dashboard";
    let initialProductName: string = Products.voisekB2C;
    let initialSidebarCollapsed: boolean = false;
    let initialOpenFolderForKey: string | null = null;

    if (authToken && authUserCookie) {
      try {
        const user: User = JSON.parse(authUserCookie.toString());
        dispatch(twoFactorSuccess({ token: authToken.toString(), user }));

        if (currentProductCookie) {
          const product: Product = JSON.parse(currentProductCookie.toString());
          dispatch(setCurrentProduct(product));
          // Set initialProductName based on the rehydrated product
          if (product.tenant_name === "VoiSek Dev") {
            initialProductName = Products.voisekB2C;
          } else if (product.tenant_name === "VoiSek Empresas") {
            initialProductName = Products.empresas;
          }
        } else if (user.products && user.products.length > 0) {
          // If no specific product cookie, default to the first product from the user's list
          dispatch(setCurrentProduct(user.products[0]));
          if (user.products[0].tenant_name === "VoiSek Dev") {
            initialProductName = Products.voisekB2C;
          } else if (user.products[0].tenant_name === "VoiSek Empresas") {
            initialProductName = Products.empresas;
          }
        }
      } catch (error) {
        console.error("Error rehydrating auth state from cookies:", error);
        // Clear invalid cookies and reset auth state

        deleteCookie(LocalCookies.authToken);
        deleteCookie(LocalCookies.authUser);
        deleteCookie(LocalCookies.currentProduct);

        dispatch(twoFactorlogout(router));
        // Reset all initial values to defaults if rehydration fails
        initialActiveContent = "dashboard";
        initialProductName = Products.voisekB2C;
        initialSidebarCollapsed = false;
        initialOpenFolderForKey = null;
      }
    } else {
      // If no auth token, ensure Redux state is logged out and set defaults
      dispatch(twoFactorlogout(router));
      initialActiveContent = "dashboard";
      initialProductName = Products.voisekB2C;
      initialSidebarCollapsed = false;
      initialOpenFolderForKey = null;
    }

    // 2. Load UI state from localStorage, overriding Redux defaults if present
    // This ensures UI state (like active content and sidebar collapse) persists
    if (storedActiveContent) {
      // Validate storedActiveContent against your sidebar items to prevent invalid states
      const isValidActiveContent = allSidebarItems.some(
        (item) =>
          (item.type === "link" && item.key === storedActiveContent) ||
          (item.type === "folder" &&
            item.children.some((child) => child.key === storedActiveContent))
      );
      if (isValidActiveContent) {
        initialActiveContent = storedActiveContent as SidebarLinkItem["key"];
        // Determine the initial folder to open based on the stored active content
        const parentFolder = allSidebarItems.find(
          (item) =>
            item.type === "folder" &&
            item.children.some((child) => child.key === initialActiveContent)
        ) as SidebarFolderItem | undefined;
        initialOpenFolderForKey = parentFolder ? parentFolder.key : null;
      }
    }

    if (
      storedProductName &&
      Object.values(Products).includes(storedProductName as Products)
    ) {
      initialProductName = storedProductName;
    }

    if (storedSidebarCollapsed !== null) {
      initialSidebarCollapsed = JSON.parse(storedSidebarCollapsed);
    }

    // Set all state variables with their determined initial values
    setActiveContent(initialActiveContent);
    setcurrentProductName(initialProductName);
    setIsSidebarCollapsed(initialSidebarCollapsed);
    setOpenFolderKey(initialOpenFolderForKey); // Set the folder that should be open initially

    setIsLoadingContent(false); // Mark content as loaded after initial state is set
    setIsInitialHydrating(false); // Mark initial hydration as complete
  }, [dispatch]); // `dispatch` is a stable reference, so this effect runs once on mount.

  // Effect hook to save UI state to localStorage whenever state variables change
  useEffect(() => {
    localStorage.setItem("activeContent", activeContent);
    localStorage.setItem("currentProductName", currentProductName);
    localStorage.setItem(
      "isSidebarCollapsed",
      JSON.stringify(isSidebarCollapsed)
    );
    // `openFolderKey` is not saved to localStorage directly because its open state
    // is now primarily derived from `activeFolderKey` or explicitly set by user interaction.
    // This prevents conflicting states on refresh.
  }, [activeContent, currentProductName, isSidebarCollapsed]); // Dependencies: run when these states change

  // Effect to manage body overflow when mobile sidebar is open
  useEffect(() => {
    if (isMobileSidebarOpen) {
      document.body.style.overflow = "hidden"; // Disable scrolling on body
    } else {
      document.body.style.overflow = "unset"; // Re-enable scrolling
    }
    return () => {
      document.body.style.overflow = "unset"; // Cleanup function to re-enable scrolling on unmount
    };
  }, [isMobileSidebarOpen]); // Dependency: run when mobile sidebar open state changes

  // Handler for product selection from the dropdown
  const handleSelectCurrentProducts = (value: string) => {
    setcurrentProductName(value);

    // Update Redux state with the newly selected product
    if (currentUser?.products) {
      const selectedProductData = currentUser.products.find(
        (p) =>
          (value === Products.voisekB2C && p.tenant_name === "VoiSek Dev") ||
          (value === Products.empresas && p.tenant_name === "VoiSek Empresas")
      );

      if (selectedProductData) {
        dispatch(setCurrentProduct(selectedProductData));
      } else {
        console.warn(`Product data not found for selected product: ${value}`);
      }
    }

    // Check if the current active content is allowed for the newly selected product
    const isCurrentActiveContentAllowed = allSidebarItems.some(
      (item) =>
        (item.type === "link" &&
          item.key === activeContent &&
          item.allowedProducts.includes(value as Products)) ||
        (item.type === "folder" &&
          item.children.some(
            (child) =>
              child.key === activeContent &&
              child.allowedProducts.includes(value as Products)
          ))
    );

    // If the current active content is not allowed, find a new default for the selected product
    if (!isCurrentActiveContentAllowed) {
      let newDefaultKey: SidebarLinkItem["key"] = "dashboard"; // Fallback to dashboard
      // Iterate through sidebar items to find a suitable default link for the new product
      for (const item of allSidebarItems) {
        if (
          item.type === "link" &&
          item.allowedProducts.includes(value as Products)
        ) {
          newDefaultKey = item.key;
          break; // Found a valid top-level link, use it
        } else if (
          item.type === "folder" &&
          item.allowedProducts.includes(value as Products)
        ) {
          // If a folder is allowed, try to find an allowed child link within it
          const firstChildLink = item.children.find((child) =>
            child.allowedProducts.includes(value as Products)
          );
          if (firstChildLink) {
            newDefaultKey = firstChildLink.key;
            break; // Found a valid child link, use it
          }
        }
      }
      setActiveContent(newDefaultKey); // Set the new default active content
    }
  };

  // Handler for user logout
  const handleLogout = async () => {
    await AuthService.logout(dispatch, router);
  };

  // Handler for sidebar link navigation
  const handleNavigation = (contentKey: SidebarLinkItem["key"]) => {
    setActiveContent(contentKey); // Set the new active content
    setIsMobileSidebarOpen(false); // Close mobile sidebar after navigation

    // Automatically open the parent folder if the navigated item is a child link
    const parentFolder = allSidebarItems.find(
      (item) =>
        item.type === "folder" &&
        item.children.some((child) => child.key === contentKey)
    ) as SidebarFolderItem | undefined;
    setOpenFolderKey(parentFolder ? parentFolder.key : null);
  };

  // Handler to toggle sidebar collapse state
  const toggleSidebar = () => {
    setIsSidebarCollapsed((prevState) => !prevState);
    // When collapsing the sidebar, close any explicitly open folders to declutter
    if (!isSidebarCollapsed) {
      setOpenFolderKey(null);
    }
  };

  // Handler to receive status message from ChangePasswordForm

  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false); // User dropdown open state

  // 2. Update the password dialog handler
  const handleOpenPasswordDialog = () => {
    setShowUserDropdown(false); // Close dropdown first
    // Add a small delay to prevent UI conflicts
    setTimeout(() => {
      setShowPasswordDialog(true);
    }, 100);
  };
  const handlePasswordChangeResult = (statusMessage: string) => {
    if (
      statusMessage === "Password changed successfully" ||
      statusMessage === "success"
    ) {
      toast.success(statusMessage);
      setShowPasswordDialog(false);
    } else {
      toast.error(statusMessage);
    }
  };

  // Function to render the main content area based on `activeContent`
  const renderContent = () => {
    if (isLoadingContent) {
      // Show skeleton loading animation while content is loading
      return (
        <div className="p-4">
          <Skeleton count={3} className="mb-2" />
          <Skeleton height={200} className="mb-2" />
          <Skeleton count={2} className="mb-2" />
        </div>
      );
    }
    // Render the specific component based on the active content key
    switch (activeContent) {
      case "voisek-dashboard":
        return <VoisekDashboard />;
      case "empresas-dashboard":
        return <EmpresasDashboard />;
      case "billing":
        return <Billing />;
      case "blacklist":
        return <VoiSekB2CBlacklist />;
      case "whitelist":
        return <VoiSekB2CWhitelist />;
      case "blacklist-statistic":
        return <VoiSekB2CblacklistStatistics />;
      case "empresas-blacklist":
        return <EmpresasBlacklist />;
      case "empresas-signed-call-report":
        return <EmpresasSignedCallReport />;
      case "voisek-signed-call-report":
        return <VoisekSignedCallReport />;
      case "empresas-blocked-call-report":
        return <EmpresasBlockedCallReport />;
      case "voisek-blocked-call-report":
        return <VoisekBlockedCallReport />;
      case "empresas-signed-call-statistics":
        return <EmpresasSignedCallStatistics />;
      case "voisek-signed-call-statistics":
        return <VoisekSignedCallStatistics />;
      case "user-call-statistics":
        return <UserCallStatistic />;
      case "john-call-statistics":
        return <VoisekJohnDoeCallStatistics />;
      case "voisek-john-doe-audit-trail":
        return <VoisekJohnDoeAuditTrail />;
      case "block-call-statistics":
        return <VoisekBlockCallStatistics />;
      case "empresas-audit-trail":
        return <EmpresasAuditTrail />;
      case "empresas-blockcall-statistic":
        return <EmpresasBlockedCallStatistics />;

      default:
        // Fallback to Dashboard if `activeContent` is an unrecognized key
        console.warn(
          `No component found for activeContent: ${activeContent}. Displaying Dashboard.`
        );
        return <VoisekDashboard />;
    }
  };

  // --- Conditional Render for Initial Hydration ---
  // Display a full-screen loading skeleton during initial data fetching and state hydration
  if (isInitialHydrating) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-gray-200 dark:bg-gray-900">
        <Skeleton count={10} className="h-full w-full" />
      </div>
    );
  }

  // Calculate the left position for the fixed sidebar toggle button
  const buttonLeftPosition = isSidebarCollapsed ? 80 - 15 : 300 - 17;

  return (
    <div className="flex h-screen bg-gray-200 dark:bg-[#1E293B] overflow-x-hidden">
      {/* MOBILE SIDEBAR OVERLAY (BACKDROP) */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)} // Close sidebar when clicking outside
        ></div>
      )}

      {/* DESKTOP SIDEBAR TOGGLE BUTTON - Fixed to viewport */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 p-2 rounded-full shadow-lg text-white z-50
                             transition-all duration-300 ease-in-out hidden lg:block"
        style={{ left: `${buttonLeftPosition}px`, backgroundColor: brandColor }}
        aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isSidebarCollapsed ? (
          <PanelRightClose size={20} />
        ) : (
          <PanelLeftClose size={20} />
        )}
      </button>

      {/* SIDEBAR AREA */}
      <div
        className={`flex flex-col items-start gap-2 bg-white dark:bg-slate-900 shadow-xl
                  ${isSidebarCollapsed ? "w-[80px]" : "w-[300px]"}
                  transition-all duration-300 ease-in-out
                  lg:static lg:flex lg:flex-col lg:h-full lg:overflow-y-auto ${
                    isSidebarCollapsed ? "lg:w-[80px]" : "lg:w-[300px]"
                  }
                  ${
                    isMobileSidebarOpen
                      ? "fixed inset-y-0 left-0 w-[280px] z-50"
                      : "fixed -translate-x-full lg:translate-x-0 w-0"
                  }
                  `}
      >
        {/* Inner sidebar content container with padding */}
        <div className="w-full relative flex justify-between h-full flex-col p-4">
          <div className="mb-4">
            {/* Product Dropdown Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={`text-lg px-2 py-2 w-[97%] border-2 rounded-sm flex flex-row items-center justify-between gap-2 text-black dark:text-white font-bold mt-2
                                      ${
                                        isSidebarCollapsed &&
                                        !isMobileSidebarOpen
                                          ? "justify-center"
                                          : "justify-between"
                                      }
                                      border-gray-200 dark:border-gray-700`}
                >
                  <>
                    <div className="flex flex-row gap-3 items-center">
                      <Image
                        className="h-8 w-8"
                        src={
                          currentProductName === Products.voisekB2C
                            ? voisekLogoBlue
                            : EmpresasLogo
                        }
                        alt="Product Logo"
                        width={32} // Add explicit width for Image component
                        height={32} // Add explicit height for Image component
                      />
                      {(!isSidebarCollapsed || isMobileSidebarOpen) && (
                        <div className="flex text-start text-sm font-normal whitespace-nowrap overflow-hidden text-ellipsis">
                          {currentProductName}
                        </div>
                      )}
                    </div>
                    {(!isSidebarCollapsed || isMobileSidebarOpen) && (
                      <ChevronsUpDown className="text-gray-500 dark:text-gray-400" />
                    )}
                  </>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="bg-gray-100 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700"
              >
                <DropdownMenuLabel className="text-gray-700 dark:text-gray-300">
                  Your Products
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />
                {currentUser?.products &&
                  currentUser.products.map((productData, index) => (
                    <DropdownMenuItem
                      key={productData.tenant_id || index}
                      onClick={() =>
                        handleSelectCurrentProducts(
                          productData.tenant_name === "VoiSek Dev"
                            ? Products.voisekB2C
                            : Products.empresas
                        )
                      }
                      className="transition-colors duration-200 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
                    >
                      <div className="text-lg flex mt-1 flex-row items-start cursor-pointer gap-3 justify-start mr-8">
                        <Image
                          className="h-8 w-8"
                          src={
                            productData.tenant_name === "VoiSek Dev"
                              ? voisekLogoBlue
                              : EmpresasLogo
                          }
                          alt={`${productData.tenant_name} Logo`}
                          width={32} // Add explicit width for Image component
                          height={32} // Add explicit height for Image component
                        />
                        {productData.tenant_name === "VoiSek Dev"
                          ? Products.voisekB2C
                          : Products.empresas}
                      </div>
                    </DropdownMenuItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Dynamic Sidebar Items (Links, Headings, Dividers, Folders) */}
            <div className="flex flex-col mt-4 gap-2">
              {allSidebarItems.map((item, index) => {
                // Generate a unique key for each sidebar item
                const key = `sidebar-item-${item.type}-${
                  "key" in item ? item.key : index
                }`;

                // Skip rendering if the item is not allowed for the current product
                if (
                  !item.allowedProducts.includes(currentProductName as Products)
                ) {
                  return null;
                }

                // Render a Link item
                if (item.type === "link") {
                  const linkItem = item as SidebarLinkItem;
                  return (
                    <button
                      key={key}
                      onClick={() => handleNavigation(linkItem.key)}
                      className={`flex cursor-pointer flex-row gap-3 mt-3 items-center transition-colors duration-300 w-full justify-start
                                          ${
                                            activeContent === linkItem.key // Apply active styles if this is the currently selected link
                                              ? `font-bold p-2 rounded-lg text-white`
                                              : "text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                          }
                                          ${
                                            isSidebarCollapsed &&
                                            !isMobileSidebarOpen
                                              ? "justify-center"
                                              : ""
                                          }`}
                      style={
                        activeContent === linkItem.key
                          ? { backgroundColor: brandColor }
                          : {}
                      } // Apply brand color background if active
                    >
                      <linkItem.icon /> {/* Render the icon component */}
                      {(!isSidebarCollapsed || isMobileSidebarOpen) && ( // Show label only if not collapsed or on mobile
                        <div className="text-1xl whitespace-nowrap overflow-hidden text-ellipsis">
                          {linkItem.label}
                        </div>
                      )}
                    </button>
                  );
                } else if (item.type === "heading") {
                  // Render a Heading item
                  const headingItem = item as SidebarHeadingItem;
                  return (
                    (!isSidebarCollapsed || isMobileSidebarOpen) && ( // Show heading only if not collapsed or on mobile
                      <div
                        key={key}
                        className="text-sm font-semibold text-gray-500 dark:text-gray-400 mt-4 mb-2 ml-2 uppercase whitespace-nowrap overflow-hidden text-ellipsis"
                      >
                        {headingItem.label}
                      </div>
                    )
                  );
                } else if (item.type === "divider") {
                  // Render a Divider item
                  return (
                    <hr
                      key={key}
                      className="border-t border-gray-300 dark:border-gray-600 my-2"
                    />
                  );
                } else if (item.type === "folder") {
                  // Render a Folder item
                  const folderItem = item as SidebarFolderItem;
                  // A folder is considered 'open' if it's explicitly opened by the user OR it contains the active link
                  const isOpen =
                    openFolderKey === folderItem.key ||
                    activeFolderKey === folderItem.key;
                  // A folder is 'active' if it contains the currently selected link
                  const isActive = activeFolderKey === folderItem.key;

                  return (
                    <div key={key} className="flex flex-col w-full">
                      {/* Render folder button for expanded/mobile sidebar */}
                      {!isSidebarCollapsed || isMobileSidebarOpen ? (
                        <button
                          onClick={() => {
                            // Logic for opening/closing folders:
                            // If the clicked folder is the one containing the active item AND it's currently open (due to user click), allow closing it.
                            if (
                              folderItem.key === activeFolderKey &&
                              openFolderKey === folderItem.key
                            ) {
                              setOpenFolderKey(null);
                            } else if (folderItem.key === activeFolderKey) {
                              // If the clicked folder contains the active item, but it's not currently open (e.g., due to user clicking another folder and then back), open it.
                              setOpenFolderKey(folderItem.key);
                            } else {
                              // For any other folder, simply toggle its open state.
                              setOpenFolderKey(isOpen ? null : folderItem.key);
                            }
                          }}
                          className={`flex cursor-pointer flex-row gap-3 mt-3 items-center transition-colors duration-300 w-full justify-start
                                              ${
                                                isActive // If this folder contains the active item, apply brand color and bold text
                                                  ? `font-bold p-2 rounded-lg text-white`
                                                  : isOpen // If open (but not containing the active item), use a lighter background
                                                  ? "bg-gray-100 dark:bg-gray-700 font-bold p-2 rounded-lg text-black dark:text-white"
                                                  : "text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                              }
                                              ${
                                                isSidebarCollapsed &&
                                                !isMobileSidebarOpen
                                                  ? "justify-center"
                                                  : ""
                                              }`}
                          style={
                            isActive ? { backgroundColor: brandColor } : {}
                          } // Apply brand color background if this folder is active
                        >
                          <folderItem.icon />
                          {(!isSidebarCollapsed || isMobileSidebarOpen) && (
                            <div className="text-1xl whitespace-nowrap overflow-hidden text-ellipsis">
                              {folderItem.label}
                            </div>
                          )}
                          {(!isSidebarCollapsed || isMobileSidebarOpen) && (
                            <ChevronsUpDown
                              className={`ml-auto transition-transform duration-200 ${
                                isOpen ? "rotate-180" : ""
                              } text-gray-500 dark:text-gray-400`}
                              size={16}
                            />
                          )}
                        </button>
                      ) : (
                        // Render dropdown menu for collapsed sidebar (desktop)
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button
                              className={`flex cursor-pointer flex-row gap-3 mt-3 items-center transition-colors duration-300 w-full justify-center p-2 rounded-lg
                                          ${
                                            isActive // If this folder contains the active item, apply specific text color for collapsed state
                                              ? `text-white` // Text color white if active (overridden by inline style below)
                                              : "text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                                          }`}
                              style={
                                isActive ? { backgroundColor: brandColor } : {}
                              } // Apply brand color background if this folder is active
                              aria-label={`Open ${folderItem.label} menu`}
                            >
                              <folderItem.icon />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            side="right"
                            align="center"
                            className="bg-gray-100 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 z-[60]"
                          >
                            <DropdownMenuLabel className="text-gray-700 dark:text-gray-300">
                              {folderItem.label}
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />
                            {folderItem.children.map(
                              (childItem, childIndex) => {
                                if (
                                  !childItem.allowedProducts.includes(
                                    currentProductName as Products
                                  )
                                ) {
                                  return null;
                                }
                                return (
                                  <DropdownMenuItem
                                    key={`dropdown-child-${childItem.key}-${childIndex}`}
                                    onClick={() =>
                                      handleNavigation(childItem.key)
                                    }
                                    className="transition-colors duration-200 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
                                  >
                                    <div className="flex flex-row items-center gap-2">
                                      <childItem.icon size={16} />
                                      {childItem.label}
                                    </div>
                                  </DropdownMenuItem>
                                );
                              }
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}

                      {/* Render children links only if the folder is open AND sidebar is not collapsed (or on mobile) */}
                      {isOpen &&
                        (!isSidebarCollapsed || isMobileSidebarOpen) && (
                          <div className="flex flex-col ml-4 border-l border-gray-300 dark:border-gray-600 pl-2">
                            {folderItem.children.map(
                              (childItem, childIndex) => {
                                const childKey = `sidebar-child-${childItem.key}-${childIndex}`;
                                if (
                                  !childItem.allowedProducts.includes(
                                    currentProductName as Products
                                  )
                                ) {
                                  return null;
                                }
                                return (
                                  <button
                                    key={childKey}
                                    onClick={() =>
                                      handleNavigation(childItem.key)
                                    }
                                    className={`flex cursor-pointer flex-row gap-3 mt-2 items-center transition-colors duration-300 w-full justify-start
                                                    ${
                                                      activeContent ===
                                                      childItem.key // Apply active styles if this child link is selected
                                                        ? `font-bold p-2 rounded-lg text-white`
                                                        : "text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                                    }`}
                                    style={
                                      activeContent === childItem.key
                                        ? { backgroundColor: brandColor }
                                        : {}
                                    } // Apply brand color background if active
                                  >
                                    <childItem.icon />
                                    <div className="text-sm whitespace-nowrap overflow-hidden text-ellipsis">
                                      {childItem.label}
                                    </div>
                                  </button>
                                );
                              }
                            )}
                          </div>
                        )}
                    </div>
                  );
                }
                return null; // Return null for any unhandled item types
              })}
            </div>
          </div>

          {/* User Profile / Logout Section at the bottom of the sidebar */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-row items-center w-full justify-center">
              <ThemeTabSwitcher isCollapsed={isSidebarCollapsed} />
            </div>

            {/* User profile details and dropdown menu */}
            <div className="flex flex-row gap-2 items-center justify-between">
              {/* User initial circle */}
              <div className="h-10 w-10 bg-[#eaeaf8] dark:bg-gray-700 text-xl font-bold flex flex-row items-center justify-center rounded-sm text-gray-700 dark:text-gray-300">
                {currentUser?.name?.substring(0, 1) || "U"}
              </div>

              {/* Show user details only if sidebar is not collapsed OR if mobile sidebar is open */}
              {(!isSidebarCollapsed || isMobileSidebarOpen) && (
                <div className="flex-col items-start justify-center overflow-hidden flex-1">
                  <div className="text-sm font-bold whitespace-nowrap overflow-hidden text-ellipsis text-black dark:text-white">
                    {currentUser?.name}
                  </div>
                  <div className="text-sm whitespace-nowrap overflow-hidden text-ellipsis text-gray-700 dark:text-gray-300">
                    {currentUser?.email}
                  </div>
                </div>
              )}

              {/* Dropdown Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-150 ease-in-out group"
                    aria-label="User menu"
                  >
                    {isSidebarCollapsed && !isMobileSidebarOpen ? (
                      <MoreVertical className="h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300" />
                    ) : (
                      <ChevronsUpDown className="h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300" />
                    )}
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  side={isSidebarCollapsed ? "right" : "top"}
                  className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 min-w-[180px]"
                >
                  <DropdownMenuLabel className="text-gray-700 dark:text-gray-300">
                    Account
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />

                  {/* Change Password Option */}
                  <DropdownMenuItem
                    //onClick={() => setShowPasswordDialog(true)}
                    onClick={() => handleOpenPasswordDialog()}
                    className="transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 cursor-pointer"
                  >
                    <div className="flex flex-row items-center gap-2">
                      <Settings className="h-4 w-4" />
                      Change Password
                    </div>
                  </DropdownMenuItem>

                  {/* Logout Option */}
                  <DropdownMenuItem
                    onSelect={(event) => {
                      event.preventDefault(); // Prevent the dropdown from closing
                    }}
                    className="transition-colors duration-200 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 cursor-pointer"
                  >
                    <DeleteAlertDialog
                      triggerButton={
                        <button className="w-full flex flex-row items-center gap-2 px-2 py-1.5 text-left">
                          <LogOut className="h-4 w-4" />
                          Logout
                        </button>
                      }
                      actionButtonText="Confirm Logout"
                      title="Are you sure you want to log out?"
                      description="You will be signed out from your account and redirected to the login page."
                      onConfirm={() => handleLogout()}
                    />
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
        <DialogContent
          className="sm:max-w-[500px]"
          onEscapeKeyDown={() => setShowPasswordDialog(false)}
          onPointerDownOutside={() => setShowPasswordDialog(false)}
        >
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
          </DialogHeader>
          <ChangePasswordForm
            onResult={handlePasswordChangeResult}
            //onCancel={() => setShowPasswordDialog(false)}
          />
        </DialogContent>
      </Dialog>

      {/* MAIN CONTENT AREA */}
      <div className="text-black dark:text-white flex-1 bg-gray-50 dark:bg-[#1E293B] flex flex-col relative overflow-y-auto min-w-0">
        {/* Mobile Hamburger Menu Button (visible only on small screens) */}
        <button
          onClick={() => setIsMobileSidebarOpen(true)}
          className="absolute top-4 left-4 p-2 rounded-full shadow-lg text-white z-20 lg:hidden"
          style={{ backgroundColor: brandColor }}
          aria-label="Open sidebar menu"
        >
          <Menu size={20} />
        </button>
        <div className="mt-0 lg:mt-0">
          {" "}
          {/* Add this wrapper for margin */}
          {renderContent()}{" "}
          {/* Render the dynamic content based on activeContent */}
        </div>
      </div>
    </div>
  );
}
