import { Link } from "wouter";
import { motion } from "framer-motion";
import { MATERIAL_ICONS } from "@/lib/constants";

export function Footer() {
  const quickLinks = [
    { href: "/about", label: "About Us" },
    { href: "/events", label: "Events" },
    { href: "/blog", label: "Blog" },
    { href: "/resources", label: "Resources" },
    { href: "/community", label: "Community" },
  ];

  const programs = [
    { href: "#", label: "Startup Incubation" },
    { href: "#", label: "Mentorship" },
    { href: "#", label: "Competitions" },
    { href: "#", label: "Workshops" },
    { href: "#", label: "Networking" },
  ];

  return (
    <footer className="bg-card border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-primary-foreground text-sm">
                  {MATERIAL_ICONS.ROCKET_LAUNCH}
                </span>
              </div>
              <h3 className="font-bold text-lg">E-Cell Platform</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Empowering the next generation of entrepreneurs with resources, community, and opportunities.
            </p>
            <div className="flex space-x-3">
              {[MATERIAL_ICONS.SHARE, MATERIAL_ICONS.SHARE, MATERIAL_ICONS.SHARE].map((icon, index) => (
                <motion.button
                  key={index}
                  className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  data-testid={`social-link-${index}`}
                >
                  <span className="material-symbols-outlined text-sm">{icon}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a className="block text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </a>
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Programs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold mb-4">Programs</h4>
            <nav className="space-y-2 text-sm">
              {programs.map((program) => (
                <a
                  key={program.href}
                  href={program.href}
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  {program.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start space-x-2">
                <span className="material-symbols-outlined text-base mt-0.5">
                  {MATERIAL_ICONS.LOCATION_ON}
                </span>
                <span>
                  Innovation Center<br />
                  University Campus<br />
                  City, State 12345
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="material-symbols-outlined text-base">{MATERIAL_ICONS.MAIL}</span>
                <span>contact@ecell.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="material-symbols-outlined text-base">{MATERIAL_ICONS.PHONE}</span>
                <span>(555) 123-4567</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="border-t border-border pt-8 mt-12 text-center text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p>&copy; 2024 E-Cell Platform. All rights reserved. Built with React and Material 3 Design.</p>
          <p className="mt-2">Default Admin: admin@ecell.com / password123</p>
        </motion.div>
      </div>
    </footer>
  );
}
