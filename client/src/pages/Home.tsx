import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { AppBar } from "@/components/layout/AppBar";
import { Footer } from "@/components/layout/Footer";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { RippleButton } from "@/components/ui/ripple-button";
import { useAuth } from "@/hooks/useAuth";
import { MATERIAL_ICONS, STOCK_IMAGES } from "@/lib/constants";
import type { SiteStats, Event, BlogPost } from "@shared/schema";

export default function Home() {
  const { user } = useAuth();
  
  const { data: stats } = useQuery<SiteStats>({
    queryKey: ["/api/stats"],
  });

  const { data: events = [] } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const { data: blogPosts = [] } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
  });

  const upcomingEvents = events.slice(0, 2);
  const recentPosts = blogPosts.slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <AppBar />
      
      <main className="page-transition">
        {/* Welcome Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Welcome back, <span className="text-primary">{user?.firstName || 'Entrepreneur'}</span>!
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Ready to continue your entrepreneurial journey? Explore the latest opportunities and connect with our community.
              </p>
              {user?.isAdmin && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <RippleButton 
                    size="lg" 
                    className="flex items-center gap-2 mx-auto"
                    onClick={() => window.location.href = '/admin'}
                    data-testid="button-admin-dashboard"
                  >
                    <span className="material-symbols-outlined">{MATERIAL_ICONS.DASHBOARD}</span>
                    Go to Admin Dashboard
                  </RippleButton>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div 
              className="grid md:grid-cols-4 gap-6 mb-16"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ElevatedCard className="bg-card rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-primary">{MATERIAL_ICONS.GROUPS}</span>
                </div>
                <div className="text-2xl font-bold text-primary" data-testid="stat-members">
                  {stats?.members || 125}+
                </div>
                <p className="text-sm text-muted-foreground mt-1">Active Members</p>
              </ElevatedCard>

              <ElevatedCard className="bg-card rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-accent">{MATERIAL_ICONS.ROCKET_LAUNCH}</span>
                </div>
                <div className="text-2xl font-bold text-accent" data-testid="stat-startups">
                  {stats?.startups || 42}
                </div>
                <p className="text-sm text-muted-foreground mt-1">Startups Incubated</p>
              </ElevatedCard>

              <ElevatedCard className="bg-card rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-primary">{MATERIAL_ICONS.EVENT}</span>
                </div>
                <div className="text-2xl font-bold text-primary" data-testid="stat-events">
                  {stats?.events || 18}
                </div>
                <p className="text-sm text-muted-foreground mt-1">Events This Year</p>
              </ElevatedCard>

              <ElevatedCard className="bg-card rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-accent">{MATERIAL_ICONS.WORKSPACE_PREMIUM}</span>
                </div>
                <div className="text-2xl font-bold text-accent" data-testid="stat-mentors">
                  {stats?.mentors || 15}
                </div>
                <p className="text-sm text-muted-foreground mt-1">Industry Mentors</p>
              </ElevatedCard>
            </motion.div>

            {/* Quick Actions */}
            <motion.div 
              className="grid md:grid-cols-2 gap-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* Upcoming Events */}
              <ElevatedCard className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">{MATERIAL_ICONS.EVENT}</span>
                    Upcoming Events
                  </h3>
                  <RippleButton variant="ghost" size="sm" onClick={() => window.location.href = '/events'}>
                    View All
                  </RippleButton>
                </div>
                <div className="space-y-4">
                  {upcomingEvents.length > 0 ? (
                    upcomingEvents.map((event) => (
                      <div key={event.id} className="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <span className="material-symbols-outlined text-primary text-sm">{MATERIAL_ICONS.EVENT}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium" data-testid={`upcoming-event-${event.id}`}>{event.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(event.date).toLocaleDateString()} • {event.location}
                          </p>
                        </div>
                        <RippleButton variant="ghost" size="sm">Register</RippleButton>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-4">No upcoming events</p>
                  )}
                </div>
              </ElevatedCard>

              {/* Recent Blog Posts */}
              <ElevatedCard className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent">{MATERIAL_ICONS.ARTICLE}</span>
                    Latest News
                  </h3>
                  <RippleButton variant="ghost" size="sm" onClick={() => window.location.href = '/blog'}>
                    View All
                  </RippleButton>
                </div>
                <div className="space-y-4">
                  {recentPosts.length > 0 ? (
                    recentPosts.map((post) => (
                      <div key={post.id} className="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                          <span className="material-symbols-outlined text-accent text-sm">{MATERIAL_ICONS.ARTICLE}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium" data-testid={`recent-post-${post.id}`}>{post.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            By {post.author} • {new Date(post.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <RippleButton variant="ghost" size="sm">Read</RippleButton>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-4">No recent posts</p>
                  )}
                </div>
              </ElevatedCard>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
