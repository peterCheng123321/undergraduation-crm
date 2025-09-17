"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  BarChart3,
  Settings,
  Search,
  Bell,
  Plus,
  ChevronRight,
  LogOut,
  Menu,
} from "lucide-react";

const notifications = [
  {
    title: "New student assigned",
    description: "Alex Johnson has been added to your student list.",
    time: "5m ago",
  },
  {
    title: "Essay draft submitted",
    description: "Maria Garcia submitted her personal statement for review.",
    time: "1h ago",
  },
  {
    title: "Application deadline approaching",
    description: "Sarah Chen's application for Stanford is due in 3 days.",
    time: "3h ago",
  },
];

const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard, description: "Dashboard overview" },
  { name: "Student Directory", href: "/dashboard/students", icon: Users, description: "Manage students" },
  { name: "Engagement Trend", href: "/dashboard/analytics", icon: BarChart3, description: "View engagement trends" },
  { name: "Communications", href: "/dashboard/communications", icon: MessageSquare, description: "Handle communications" },
  { name: "Settings", href: "/dashboard/settings", icon: Settings, description: "Configure settings" },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  // Add mobile state for sidebar
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background flex">

        {/* Mobile Sidebar Overlay */}
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        )}

        {/* Sidebar with responsive positioning */}
        <Sidebar
          className={cn(
            "border-r transition-all duration-300 flex flex-col",
            "fixed left-0 top-0 bottom-0 z-50",
            // On desktop, keep sidebar visible and following on scroll
            "lg:sticky lg:top-0 lg:h-screen lg:self-start lg:translate-x-0",
            isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <SidebarHeader className="border-b p-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/20 text-white">
                <LayoutDashboard className="h-4 w-4" />
              </div>
              <h1 className="text-base font-semibold">UnderGraduation</h1>
            </div>
          </SidebarHeader>

          <SidebarContent className="flex-grow px-3 py-4 lg:overflow-y-auto">
            <nav className="space-y-1" aria-label="Main navigation">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <SidebarMenuItem key={item.name} className={cn(
                    isActive && "bg-primary/10 text-primary",
                    "rounded-md"
                  )}>
                    <Link href={item.href} className="flex items-center gap-2 p-2 rounded-md" onClick={() => setIsMobileSidebarOpen(false)}>
                      <Icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuItem>
                );
              })}
            </nav>
          </SidebarContent>

          <SidebarFooter className="border-t p-3">
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarImage src="/placeholder-user.jpg" alt="User avatar" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <div className="flex-grow overflow-hidden">
                <p className="text-sm font-medium truncate">User Name</p>
                <p className="text-xs text-muted-foreground truncate">user@example.com</p>
              </div>
              <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground hover:text-foreground" onClick={() => router.push("/")}> 
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>

        <div className="flex flex-1 flex-col w-full lg:pl-0 overflow-y-auto">
          {/* Header with mobile toggle */}
          <header className="flex h-16 items-center gap-4 border-b bg-background px-6" role="banner">
            <Button
              variant="ghost"
              className="lg:hidden"
              onClick={() => setIsMobileSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu className="h-6 w-6" />
            </Button>
            <div className="flex flex-1 items-center justify-end gap-4">
              <nav className="flex gap-3" aria-label="Header actions">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" pill elevated aria-label="Open quick actions">
                      <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
                      Quick Actions
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/students/new">
                        Add Student
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/analytics#communications">
                        Compose Message
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/analytics">
                        View Analytics
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" pill elevated className="relative" aria-label="View notifications (3 unread)">
                      <Bell className="h-4 w-4" aria-hidden="true" />
                      <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs" aria-hidden="true">
                        {notifications.length}
                      </Badge>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {notifications.map((notification, index) => (
                      <DropdownMenuItem key={index} className="flex flex-col items-start gap-1">
                        <div className="font-medium">{notification.title}</div>
                        <p className="text-xs text-muted-foreground">{notification.description}</p>
                        <p className="text-xs text-muted-foreground/80">{notification.time}</p>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </nav>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 lg:pl-0">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
