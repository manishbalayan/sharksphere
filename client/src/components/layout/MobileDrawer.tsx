import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { RippleButton } from "@/components/ui/ripple-button";
import { MATERIAL_ICONS } from "@/lib/constants";

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
}

export function MobileDrawer({ isOpen, onClose, navItems }: MobileDrawerProps) {
  const { isAuthenticated, user } = useAuth();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            data-testid="mobile-drawer-backdrop"
          />

          {/* Drawer */}
          <motion.div
            className="fixed left-0 top-0 h-full w-80 bg-card shadow-xl z-50"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="mobile-drawer"
          >
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Navigation</h2>
                <RippleButton
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  data-testid="button-close-drawer"
                >
                  <span className="material-symbols-outlined">{MATERIAL_ICONS.CLOSE}</span>
                </RippleButton>
              </div>
            </div>

            <nav className="p-6 space-y-4">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <motion.a
                    className="flex items-center space-x-3 text-muted-foreground hover:text-foreground p-2 rounded-lg hover:bg-muted transition-colors"
                    onClick={onClose}
                    whileHover={{ x: 4 }}
                    data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                  >
                    <span className="material-symbols-outlined">{item.icon}</span>
                    <span>{item.label}</span>
                  </motion.a>
                </Link>
              ))}

              <div className="pt-4 border-t border-border">
                {!isAuthenticated ? (
                  <div className="space-y-2">
                    <RippleButton
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => {
                        window.location.href = '/api/login';
                        onClose();
                      }}
                      data-testid="mobile-button-login"
                    >
                      Login
                    </RippleButton>
                    <RippleButton
                      variant="default"
                      className="w-full justify-start"
                      onClick={() => {
                        window.location.href = '/api/login';
                        onClose();
                      }}
                      data-testid="mobile-button-admin"
                    >
                      Admin Panel
                    </RippleButton>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {user?.isAdmin && (
                      <Link href="/admin">
                        <RippleButton
                          variant="default"
                          className="w-full justify-start"
                          onClick={onClose}
                          data-testid="mobile-button-admin-dashboard"
                        >
                          Admin Dashboard
                        </RippleButton>
                      </Link>
                    )}
                    <RippleButton
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => {
                        window.location.href = '/api/logout';
                        onClose();
                      }}
                      data-testid="mobile-button-logout"
                    >
                      Logout
                    </RippleButton>
                  </div>
                )}
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
