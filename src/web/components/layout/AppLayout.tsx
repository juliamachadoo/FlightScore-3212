import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import {
  LayoutDashboard, Plane, Upload, Bell, User, Settings,
  LogOut, Menu, X, ChevronDown, Zap, BarChart2
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { ALERTS } from "@/lib/mock-data";

interface NavItem {
  icon: ReactNode;
  label: string;
  path: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { icon: <LayoutDashboard size={20} />, label: "Dashboard", path: "/app" },
  { icon: <Plane size={20} />, label: "Voos", path: "/app/flights" },
  { icon: <Upload size={20} />, label: "Importar", path: "/app/import" },
  { icon: <Bell size={20} />, label: "Alertas", path: "/app/alerts", badge: ALERTS.filter(a => !a.read).length },
  { icon: <BarChart2 size={20} />, label: "Relatórios", path: "/app/reports" },
  { icon: <User size={20} />, label: "Perfil", path: "/app/profile" },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const unread = ALERTS.filter(a => !a.read).length;

  const initials = user?.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() || "U";

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar — desktop */}
      <aside className="hidden md:flex flex-col w-60 border-r border-border bg-card fixed inset-y-0 left-0 z-30">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-6 py-5 border-b border-border">
          <div className="w-8 h-8 rounded-lg bg-[#1E63F6] flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <span className="text-[15px] font-bold text-foreground tracking-tight">FlightScore</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(item => {
            const active = location === item.path || (item.path !== "/app" && location.startsWith(item.path));
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-150 group relative
                  ${active
                    ? "bg-[rgba(30,99,246,0.1)] text-[#1E63F6]"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
              >
                <span className={active ? "text-[#1E63F6]" : ""}>{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <span className="ml-auto bg-[#FF3B30] text-white text-[11px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="px-3 py-4 border-t border-border">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-accent transition-colors">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-[#1E63F6] text-white text-[12px] font-bold">{initials}</AvatarFallback>
                </Avatar>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-[13px] font-semibold text-foreground truncate">{user?.name}</p>
                  <p className="text-[11px] text-muted-foreground truncate">{user?.email}</p>
                </div>
                <ChevronDown size={14} className="text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem asChild>
                <Link href="/app/profile" className="cursor-pointer flex items-center">
                  <User size={14} className="mr-2" />Perfil
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/app/settings" className="cursor-pointer flex items-center">
                  <Settings size={14} className="mr-2" />Configurações
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-[#FF3B30] cursor-pointer">
                <LogOut size={14} className="mr-2" />Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Mobile topbar */}
      <div className="md:hidden fixed top-0 inset-x-0 z-40 bg-card border-b border-border flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#1E63F6] flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <span className="text-[15px] font-bold tracking-tight">FlightScore</span>
        </div>
        <div className="flex items-center gap-2">
          {unread > 0 && (
            <Link href="/app/alerts" className="relative">
              <Bell size={20} className="text-muted-foreground" />
              <span className="absolute -top-1 -right-1 bg-[#FF3B30] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {unread}
              </span>
            </Link>
          )}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-1">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile nav overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-black/50" onClick={() => setMobileOpen(false)}>
          <div className="absolute top-14 left-0 right-0 bg-card border-b border-border p-3" onClick={e => e.stopPropagation()}>
            {navItems.map(item => {
              const active = location === item.path || (item.path !== "/app" && location.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl text-[14px] font-medium transition-all
                    ${active ? "bg-[rgba(30,99,246,0.1)] text-[#1E63F6]" : "text-muted-foreground"}`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge && item.badge > 0 && (
                    <span className="ml-auto bg-[#FF3B30] text-white text-[11px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="border-t border-border mt-2 pt-2">
              <button onClick={logout} className="flex items-center gap-3 px-3 py-3 text-[#FF3B30] text-[14px] font-medium w-full">
                <LogOut size={20} /><span>Sair</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 md:ml-60 pt-14 md:pt-0 min-h-screen">
        <div className="p-4 md:p-6 lg:p-8 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
