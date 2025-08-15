// src/config/sidebarConfig.ts

import { Products } from "@/constants/products";
import {
  Home,
  ReceiptText,
  List,
  CheckCircle,
  LibraryBig,
  ChartColumnBig,
  Grip,
  ShieldEllipsis,
  PhoneCall,
  PhoneMissed,
  ShieldX,
  ChartNoAxesCombinedIcon,
  FileChartColumnIncreasing,
  Smartphone,
  UserSearch,
  FileSearch2,
  FileChartColumn,
  PhoneOff,
} from "lucide-react";

// Assuming your Products enum is defined like this:


export type SidebarLinkItem = {
  type: 'link';
  key: string;
  label: string;
  icon: React.ElementType;
  allowedProducts: Products[];
};

export type SidebarHeadingItem = {
  type: 'heading';
  label: string;
  allowedProducts: Products[];
};

export type SidebarDividerItem = {
  type: 'divider';
  allowedProducts: Products[];
};

export type SidebarFolderItem = {
  type: 'folder';
  key: string;
  label: string;
  icon: React.ElementType;
  allowedProducts: Products[];
  children: SidebarLinkItem[];
};

export type SidebarItem = SidebarLinkItem | SidebarHeadingItem | SidebarDividerItem | SidebarFolderItem;

export const allSidebarItems: SidebarItem[] = [
  // 1. Dashboard (Link)
  { type: 'link', key: 'empresas-dashboard', label: 'Dashboard', icon: Home, allowedProducts: [ Products.empresas] },
  { type: 'link', key: 'voisek-dashboard', label: 'Dashboard', icon: Home, allowedProducts: [Products.voisekB2C,] },
  { type: 'divider', allowedProducts: [Products.voisekB2C, Products.empresas] }, // Optional: Add a divider after Dashboard

  // 2. Service Management (Folder)
  {
    type: 'folder',
    key: 'service-management',
    label: 'Service Management',
    icon: ShieldEllipsis,
    allowedProducts: [Products.voisekB2C, Products.empresas],
    children: [
      { type: 'link', key: 'blacklist', label: 'Blacklist', icon: List, allowedProducts: [Products.voisekB2C] },
      { type: 'link', key: 'empresas-blacklist', label: 'Blacklist', icon: List, allowedProducts: [Products.empresas] },
      { type: 'link', key: 'whitelist', label: 'Whitelist', icon: CheckCircle, allowedProducts: [Products.voisekB2C] },
    ],
  },
  

  // 3. Reports (Folder)
  {
    type: 'folder',
    key: 'reports',
    label: 'Reports',
    icon: LibraryBig,
    allowedProducts: [Products.voisekB2C, Products.empresas],
    children: [
      
      { type: 'link', key: 'empresas-signed-call-report', label: 'Signed calls', icon: ChartColumnBig, allowedProducts: [Products.empresas] },
      { type: 'link', key: 'voisek-signed-call-report', label: 'Signed calls', icon: PhoneCall, allowedProducts: [Products.voisekB2C] },
      { type: 'link', key: 'empresas-blocked-call-report', label: 'Blocked calls', icon: PhoneMissed, allowedProducts: [Products.empresas] },
      { type: 'link', key: 'voisek-blocked-call-report', label: 'Blocked Calls', icon: ShieldX, allowedProducts: [Products.voisekB2C] },

     ],
  },

  // 4. Statistics (Link)
  {
    type: 'folder',
    key: 'statistics',
    label: 'Statistics',
    icon: ChartNoAxesCombinedIcon,
    allowedProducts: [Products.voisekB2C, Products.empresas],
    children: [
      { type: 'link', key: 'empresas-signed-call-statistics', label: 'Signed calls', icon: FileChartColumnIncreasing, allowedProducts: [Products.empresas] },
      { type: 'link', key: 'voisek-signed-call-statistics', label: 'Signed calls', icon: FileChartColumnIncreasing, allowedProducts: [Products.voisekB2C] },
      { type: 'link', key: 'user-call-statistics', label: 'Truster users', icon: Smartphone, allowedProducts: [Products.empresas] },
      { type: 'link', key: 'john-call-statistics', label: 'John Does', icon: Smartphone, allowedProducts: [Products.voisekB2C] },
      { type: 'link', key: 'block-call-statistics', label: 'Blocked calls', icon: PhoneOff, allowedProducts: [Products.voisekB2C] },
      { type: 'link', key: 'empresas-blockcall-statistic', label: 'Blocked calls', icon: PhoneMissed, allowedProducts: [Products.empresas] },
     ],
  },
  
  {
    type: 'folder',
    key: 'audit-trail',
    label: 'Audit Trail',
    icon: UserSearch,
    allowedProducts: [Products.voisekB2C, Products.empresas],
    children: [
      { type: 'link', key: 'voisek-john-doe-audit-trail', label: 'John Doe Audit Trail', icon: FileSearch2, allowedProducts: [Products.voisekB2C] },
      { type: 'link', key: 'empresas-audit-trail', label: 'Empresas Audit Trail', icon: FileChartColumn, allowedProducts: [Products.empresas] },

     
     ],
  },
   
   // Add a divider after reports too

  // 4. Billing & Finance (Folder)
  {
    type: 'folder',
    key: 'billing-finance',
    label: 'Billing & Finance',
    icon: Grip,
    allowedProducts: [Products.voisekB2C, Products.empresas],
    children: [
      { type: 'link', key: 'billing', label: 'Monthly Billing', icon: ReceiptText, allowedProducts: [Products.voisekB2C, Products.empresas] },
    ],
  },
  // No divider after the last section unless you explicitly want one at the very bottom
];
