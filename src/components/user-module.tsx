"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { LogOut, Settings, User2, ChevronDown, ChevronUp } from "lucide-react";

interface UserModuleProps {
  name?: string;
  email?: string;
  role?: string;
}

export default function UserModule({
  name = "Admin User",
  email = "admin@undergraduation.com",
  role = "Admin",
}: UserModuleProps) {
  const [open, setOpen] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setVisible(y > 120); // reveal after scrolling a bit
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={
        "hidden lg:block fixed right-6 bottom-6 z-40 transition-transform duration-300" +
        (visible ? " translate-y-0 opacity-100" : " translate-y-6 opacity-0 pointer-events-none")
      }
    >
      <Card className="shadow-xl border-0 overflow-hidden min-w-[260px]">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm">User Panel</CardTitle>
            <Button variant="ghost" size="iconSm" pill elevated aria-label={open ? "Collapse user panel" : "Expand user panel"} onClick={() => setOpen(!open)}>
              {open ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="h-9 w-9">
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <span className="absolute -bottom-0 -right-0 block size-2.5 rounded-full bg-emerald-500 ring-2 ring-background" aria-label="Online" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium truncate">{name}</p>
                <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">{role}</Badge>
              </div>
              <p className="text-xs text-muted-foreground truncate">{email}</p>
            </div>
          </div>
          {open && (
            <>
              <Separator className="my-3" />
              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" pill elevated size="sm" aria-label="View profile">
                  <User2 className="h-4 w-4" />
                </Button>
                <Button variant="outline" pill elevated size="sm" aria-label="Settings">
                  <Settings className="h-4 w-4" />
                </Button>
                <Button variant="destructive" pill elevated size="sm" aria-label="Sign out">
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
