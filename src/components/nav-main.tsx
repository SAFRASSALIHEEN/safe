"use client"

import { ChevronRight, type LucideIcon } from "lucide-react"
import Cookies from 'js-cookie';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import React from "react";
import { Product, User } from "@/models/auth_models/userModel";
import { setCurrentProduct, twoFactorlogout, twoFactorSuccess } from "@/store/slices/auth/twoFactor.Slice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store";

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: LucideIcon
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  const dispatch = useDispatch<AppDispatch>();
  React.useEffect(() => {
    const authToken = Cookies.get('authToken');
    const authUserCookie = Cookies.get('authUser');
    const currentProductCookie = Cookies.get('currentProduct');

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



  return (
    <SidebarGroup>
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible
            key={item.title}
            asChild
            defaultOpen={item.isActive}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton tooltip={item.title}>
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                  <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.items?.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton asChild>
                        <a href={subItem.url}>
                          <span>{subItem.title}</span>
                        </a>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
