import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { MATERIAL_ICONS } from "@/lib/constants";
import type { SiteStats } from "@shared/schema";

export default function Dashboard() {
  const { data: stats } = useQuery<SiteStats>({
    queryKey: ["/api/stats"],
  });

  const quickActions = [
    {
      title: "Create Event",
      description: "Add a new event or workshop",
      icon: MATERIAL_ICONS.EVENT,
      href: "/admin/events",
      color: "text-blue-500 bg-blue-50",
    },
    {
      title: "Write Blog Post",
      description: "Publish new content",
      icon: MATERIAL_ICONS.ARTICLE,
      href: "/admin/blog",
      color: "text-green-500 bg-green-50",
    },
    {
      title: "Add Resource",
      description: "Upload new resources",
      icon: MATERIAL_ICONS.FOLDER,
      href: "/admin/resources",
      color: "text-purple-500 bg-purple-50",
    },
    {
      title: "Manage Members",
      description: "Review member applications",
      icon: MATERIAL_ICONS.GROUPS,
      href: "/admin/members",
      color: "text-orange-500 bg-orange-50",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome to the E-Cell admin panel. Manage your platform from here.
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div 
          className="grid md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <ElevatedCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Events</p>
                <p className="text-2xl font-bold" data-testid="dashboard-stat-events">
                  {stats?.events || 18}
                </p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">
                  {MATERIAL_ICONS.EVENT}
                </span>
              </div>
            </div>
          </ElevatedCard>

          <ElevatedCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Members</p>
                <p className="text-2xl font-bold" data-testid="dashboard-stat-members">
                  {stats?.members || 125}
                </p>
              </div>
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-accent">
                  {MATERIAL_ICONS.GROUPS}
                </span>
              </div>
            </div>
          </ElevatedCard>

          <ElevatedCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Startups</p>
                <p className="text-2xl font-bold" data-testid="dashboard-stat-startups">
                  {stats?.startups || 42}
                </p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">
                  {MATERIAL_ICONS.ROCKET_LAUNCH}
                </span>
              </div>
            </div>
          </ElevatedCard>

          <ElevatedCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Mentors</p>
                <p className="text-2xl font-bold" data-testid="dashboard-stat-mentors">
                  {stats?.mentors || 15}
                </p>
              </div>
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-accent">
                  {MATERIAL_ICONS.WORKSPACE_PREMIUM}
                </span>
              </div>
            </div>
          </ElevatedCard>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <ElevatedCard 
                  className="p-6 cursor-pointer hover:bg-primary/5 transition-colors"
                  onClick={() => window.location.href = action.href}
                  data-testid={`quick-action-${action.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${action.color}`}>
                    <span className="material-symbols-outlined">{action.icon}</span>
                  </div>
                  <h3 className="font-semibold mb-2">{action.title}</h3>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </ElevatedCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <ElevatedCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-sm">
                    {MATERIAL_ICONS.EVENT}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">New event registration</p>
                  <p className="text-xs text-muted-foreground">john.doe@email.com registered for Tech Workshop</p>
                </div>
                <span className="text-xs text-muted-foreground">2 min ago</span>
              </div>

              <div className="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-accent text-sm">
                    {MATERIAL_ICONS.ARTICLE}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Blog post published</p>
                  <p className="text-xs text-muted-foreground">New article "Building Startup Culture" is now live</p>
                </div>
                <span className="text-xs text-muted-foreground">1 hour ago</span>
              </div>

              <div className="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-sm">
                    {MATERIAL_ICONS.MAIL}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Newsletter subscription</p>
                  <p className="text-xs text-muted-foreground">sarah.k@email.com subscribed to newsletter</p>
                </div>
                <span className="text-xs text-muted-foreground">3 hours ago</span>
              </div>
            </div>
          </ElevatedCard>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
