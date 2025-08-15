"use client";
import logoBlue from "@/assets/images/voisek-logo-blue.svg";
import logoB2C from "@/assets/images/B2C Favicon1.svg";
import Image from "next/image";
import Empresas from "@/assets/images/Empresas Favicon.svg";
import Cookies from 'js-cookie';
import * as React from "react";
import { BookOpen, ChartColumn, Loader, SquareTerminal } from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import { usePathname } from "next/navigation";
import { selectCurrentProduct, selectUserProduct,selectUser, twoFactorSuccess, setCurrentProduct, twoFactorlogout } from "@/store/slices/auth/twoFactor.Slice";
import { useDispatch, useSelector } from "react-redux";
import { Product, User } from "@/models/auth_models/userModel";
import { AppDispatch } from "@/store";




// This is sample data.


export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const dispatch = useDispatch<AppDispatch>();
  const currentProduct = useSelector(selectUserProduct);
  const currentUser = useSelector(selectUser);
  

  React.useEffect(() => {
    const authToken = Cookies.get('authToken');
    const authUserCookie = Cookies.get('authUser');
    const currentProductCookie = Cookies.get('currentProduct');
    console.log("Hello Sidebar");
    

    if (authToken && authUserCookie && currentProductCookie) {
      try {
        const user: User = JSON.parse(authUserCookie);
        const currentProduct: Product = JSON.parse(currentProductCookie);
        // Rehydrate the Redux state on initial load
        dispatch(twoFactorSuccess({ token: authToken, user }));
        dispatch(setCurrentProduct(currentProduct));
        
      } catch (error) {
        console.error('Error rehydrating auth state from cookies:', error);
        // Optionally clear cookies if there's an error
        Cookies.remove('authToken');
        Cookies.remove('authUser');
        Cookies.remove('currentProduct');
        // dispatch(twoFactorlogout()); // Or dispatch an action to clear the state
      }
    } else if (authToken && authUserCookie) {
      try {
        const user: User = JSON.parse(authUserCookie);
        dispatch(twoFactorSuccess({ token: authToken, user }));
      } catch (error) {
        console.error('Error rehydrating user from cookie:', error);
        Cookies.remove('authToken');
        Cookies.remove('authUser');
        // dispatch(twoFactorlogout());
      }
    }
  }, [dispatch]);


  

console.log();

  const data = React.useMemo(()=>({
    user: {
      name: "Hello",
      email: "hello@gmail.com",
      avatar: logoBlue,
    },
    teams: currentUser?.products?.map((product) => ({
      name: product.tenant_name =="VoiSek Dev"? "VoiSek B2C": product?.tenant_name?.toString() || '', // Assuming each product has a 'name' property
      logo: () => (
        <Image src={product.tenant_name =="VoiSek Dev"? logoB2C:Empresas} alt="B2C Logo" className="size-8 rounded-lg " />
      ),
      tenant_id:product.tenant_id || '',
      permission:product.permission || []
    })) || [],
      // {
      //   name: "VoiSek B2C",
      //   logo: () => (
      //     <Image src={logoB2C} alt="B2C Logo" className="size-8 rounded-lg " />
      //   ), // Convert to React component
      // },
      // {
      //   name: "VoiSek Empresas",
      //   logo: () => (
      //     <Image
      //       src={Empresas}
      //       alt="Empresas Logo"
      //       className="size-8 rounded-lg"
      //     />
      //   ), // Convert to React component,
      // },
    
    
    projects: [
      {
        name: "Dashboard",
        url: "../dashboard",
        icon: SquareTerminal,
      },
    ],
  }),[currentUser])

 




  // Get the current locale from the pathname (assuming /[locale]/...)
  const pathname = usePathname();
  // Extract the locale from the pathname (e.g., /en/..., /es/...)
  const locale = pathname?.split("/")[1] || "en";
  

  // Helper to prefix URLs with locale
  const withLocale = (url: string) => `/${locale}/${url.replace(/^\//, "")}`;

  // Localized navMain
  const navMain = [
    {
      title: "Service Management",
      url: "#",
      icon: Loader,
      isActive: true,
      items: [
        {
          title: "Blacklist",
          url: withLocale("service-management/blacklist"),
        },
        {
          title: "Whitelist",
          url: withLocale("service-management/whitelist"),
        },
      ],
    },
    {
      title: "Reports",
      url: "#",
      icon: ChartColumn,
      isActive: true,
      items: [
        {
          title: "Blacklist statistic",
          url: withLocale("report/blacklist-statistic"),
        },
      ],
    },
    {
      title: "Billing",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Monthly",
          url: withLocale("billing/monthly"),
        },
      ],
    },
  ];

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <div className="h-6 "></div>
      <SidebarContent>
        <NavProjects projects={data.projects} />
        <NavMain items={navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
