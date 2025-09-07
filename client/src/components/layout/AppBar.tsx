import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { RippleButton } from "@/components/ui/ripple-button";
import { MobileDrawer } from "./MobileDrawer";
import { MATERIAL_ICONS } from "@/lib/constants";
import { motion } from "framer-motion";

export function AppBar() {
  const [location] = useLocation();
  const { isAuthenticated, user } = useAuth();
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home", icon: MATERIAL_ICONS.HOME },
    { path: "/about", label: "About", icon: MATERIAL_ICONS.INFO },
    { path: "/events", label: "Events", icon: MATERIAL_ICONS.EVENT },
    { path: "/blog", label: "Blog", icon: MATERIAL_ICONS.ARTICLE },
    { path: "/resources", label: "Resources", icon: MATERIAL_ICONS.FOLDER },
    { path: "/community", label: "Community", icon: MATERIAL_ICONS.GROUPS },
  ];

  return (
    <>
      <motion.header 
        className="sticky top-0 z-50 bg-card border-b border-border shadow-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <Link href="/">
              <motion.div 
                className="flex items-center space-x-3 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary-foreground">
                    {MATERIAL_ICONS.ROCKET_LAUNCH}
                  </span>
                </div>
                <div>
                  <h1 className="text-lg font-medium text-foreground">E-Cell Platform</h1>
                  <p className="text-xs text-muted-foreground">University Innovation Hub</p>
                </div>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <motion.a
                    className={`text-sm font-medium transition-colors hover:text-foreground ${
                      location === item.path
                        ? "text-primary border-b-2 border-primary pb-1"
                        : "text-muted-foreground"
                    }`}
                    whileHover={{ y: -2 }}
                    data-testid={`nav-link-${item.label.toLowerCase()}`}
                  >
                    {item.label}
                  </motion.a>
                </Link>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              {!isAuthenticated ? (
                <>
                  <RippleButton
                    variant="ghost"
                    size="sm"
                    onClick={() => window.location.href = '/api/login'}
                    data-testid="button-login"
                  >
                    Login
                  </RippleButton>
                  <RippleButton
                    variant="default"
                    size="sm"
                    onClick={() => window.location.href = '/api/login'}
                    data-testid="button-admin-panel"
                  >
                    Admin Panel
                  </RippleButton>
                </>
              ) : (
                <>
                  {user?.isAdmin && (
                    <Link href="/admin">
                      <RippleButton variant="default" size="sm" data-testid="button-admin-dashboard">
                        Admin Dashboard
                      </RippleButton>
                    </Link>
                  )}
                  <RippleButton
                    variant="ghost"
                    size="sm"
                    onClick={() => window.location.href = '/api/logout'}
                    data-testid="button-logout"
                  >
                    Logout
                  </RippleButton>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <RippleButton
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileDrawerOpen(true)}
              data-testid="button-mobile-menu"
            >
              <span className="material-symbols-outlined">{MATERIAL_ICONS.MENU}</span>
            </RippleButton>
          </div>
        </div>
      </motion.header>

      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        navItems={navItems}
      />
    </>
  );
}
