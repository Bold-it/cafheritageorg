import { useState } from "react";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, FileText, Newspaper, Image, Users, Handshake,
  DollarSign, MessageSquare, Mail, Settings, ChevronLeft, Menu, LogOut, UserPlus
} from "lucide-react";
import logo from "@/assets/heritage-africa-logo.jpg";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

const sidebarItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/admin" },
  { label: "Programs", icon: FileText, href: "/admin/programs" },
  { label: "News & Blog", icon: Newspaper, href: "/admin/news" },
  { label: "Hero Slides", icon: Image, href: "/admin/slides" },
  { label: "Team", icon: Users, href: "/admin/team" },
  { label: "Partners", icon: Handshake, href: "/admin/partners" },
  { label: "Donations", icon: DollarSign, href: "/admin/donations" },
  { label: "Messages", icon: MessageSquare, href: "/admin/messages" },
  { label: "Subscribers", icon: Mail, href: "/admin/subscribers" },
  { label: "Volunteers", icon: UserPlus, href: "/admin/volunteers" },
  { label: "Settings", icon: Settings, href: "/admin/settings" },
];

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Logged out successfully");
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen flex bg-muted/30">
      {/* Sidebar */}
      <aside
        className={`bg-sidebar text-sidebar-foreground flex flex-col transition-all duration-300 ${
          collapsed ? "w-16" : "w-64"
        }`}
      >
        <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border">
          <img src={logo} alt="Heritage Africa" className="h-8 w-8 rounded shrink-0" />
          {!collapsed && <span className="font-display font-bold text-sm truncate">Heritage Africa</span>}
        </div>

        <nav className="flex-1 py-4 space-y-1 px-2">
          {sidebarItems.map((item) => {
            const active = location.pathname === item.href || (item.href !== "/admin" && location.pathname.startsWith(item.href));
            return (
              <Link
                key={item.label}
                to={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}
                title={collapsed ? item.label : undefined}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-2 border-t border-sidebar-border space-y-1">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm w-full text-sidebar-foreground/70 hover:bg-sidebar-accent/50 transition-colors"
          >
            {collapsed ? <Menu className="w-5 h-5" /> : <><ChevronLeft className="w-5 h-5" /><span>Collapse</span></>}
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm w-full text-sidebar-foreground/70 hover:bg-sidebar-accent/50 transition-colors text-left"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-card border-b border-border flex items-center px-6">
          <h2 className="text-lg font-display font-semibold text-foreground">
            {sidebarItems.find((i) => location.pathname === i.href || (i.href !== "/admin" && location.pathname.startsWith(i.href)))?.label || "Admin"}
          </h2>
        </header>
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
