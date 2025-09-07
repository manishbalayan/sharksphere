import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { RippleButton } from "@/components/ui/ripple-button";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { MATERIAL_ICONS } from "@/lib/constants";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [location] = useLocation();
  const { isAdmin, isLoading, logout } = useAdminAuth();

  const navItems = [
    { path: "/admin", label: "Dashboard", icon: MATERIAL_ICONS.DASHBOARD },
    { path: "/admin/events", label: "Events", icon: MATERIAL_ICONS.EVENT },
    { path: "/admin/blog", label: "Blog", icon: MATERIAL_ICONS.ARTICLE },
    { path: "/admin/resources", label: "Resources", icon: MATERIAL_ICONS.FOLDER },
    { path: "/admin/members", label: "Members", icon: MATERIAL_ICONS.GROUPS },
    { path: "/admin/newsletter", label: "Newsletter", icon: MATERIAL_ICONS.MAIL },
    { path: "/admin/content", label: "Page Content", icon: MATERIAL_ICONS.EDIT },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/admin">
              <motion.div 
                className="flex items-center space-x-3 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary-foreground text-sm">
                    {MATERIAL_ICONS.ADMIN_PANEL_SETTINGS}
                  </span>
                </div>
                <div>
                  <h1 className="text-lg font-medium text-foreground">Admin Panel</h1>
                  <p className="text-xs text-muted-foreground">E-Cell Management</p>
                </div>
              </motion.div>
            </Link>

            <div className="flex items-center space-x-4">
              <Link href="/">
                <RippleButton variant="ghost" size="sm" data-testid="button-view-site">
                  <span className="material-symbols-outlined mr-2">{MATERIAL_ICONS.HOME}</span>
                  View Site
                </RippleButton>
              </Link>
              <RippleButton
                variant="ghost"
                size="sm"
                onClick={() => logout()}
                data-testid="button-admin-logout"
              >
                <span className="material-symbols-outlined mr-2">{MATERIAL_ICONS.LOGOUT}</span>
                Logout
              </RippleButton>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <motion.aside 
          className="w-64 bg-card border-r border-border min-h-[calc(100vh-4rem)] p-6"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <motion.a
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    location === item.path
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                  whileHover={{ x: 4 }}
                  data-testid={`admin-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <span className="material-symbols-outlined text-sm">{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.a>
              </Link>
            ))}
          </nav>

          {/* Admin Info */}
          <motion.div 
            className="mt-8 pt-6 border-t border-border"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <ElevatedCard className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-sm">
                    {MATERIAL_ICONS.SHIELD}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium">Admin User</p>
                  <p className="text-xs text-muted-foreground">E-Cell Administrator</p>
                </div>
              </div>
            </ElevatedCard>
          </motion.div>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
