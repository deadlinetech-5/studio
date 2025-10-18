"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Landmark,
  Target,
  ShieldCheck,
  FileText,
  Settings,
  LifeBuoy,
  LogOut,
} from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";


const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/deposit", label: "Deposit / Invest", icon: Landmark },
  { href: "/goals", label: "Retirement Goals", icon: Target },
  { href: "/verification", label: "Verification", icon: ShieldCheck },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <SidebarMenu className="flex-1">
        {menuItems.map(({ href, label, icon: Icon }) => (
          <SidebarMenuItem key={href}>
            <Link href={href} passHref>
              <SidebarMenuButton
                isActive={pathname === href}
                tooltip={label}
                className="justify-start"
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>

      <SidebarMenu className="mt-auto">
         <SidebarMenuItem>
            <Link href="#" passHref>
              <SidebarMenuButton
                tooltip="Support"
                className="justify-start"
              >
                <LifeBuoy className="h-5 w-5" />
                <span>Support</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/" passHref>
              <SidebarMenuButton
                tooltip="Log Out"
                className="justify-start"
              >
                <LogOut className="h-5 w-5" />
                <span>Log Out</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
      </SidebarMenu>
    </div>
  );
}
