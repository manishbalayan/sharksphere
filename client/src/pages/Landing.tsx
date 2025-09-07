import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { AppBar } from "@/components/layout/AppBar";
import { Footer } from "@/components/layout/Footer";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { RippleButton } from "@/components/ui/ripple-button";
import { FilterChip } from "@/components/ui/filter-chip";
import { MATERIAL_ICONS, STOCK_IMAGES } from "@/lib/constants";
import type { SiteStats, Event, BlogPost, Member, Startup } from "@shared/schema";

export default function Landing() {
  const { data: stats } = useQuery<SiteStats>({
    queryKey: ["/api/stats"],
  });

  const { data: events = [] } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const { data: blogPosts = [] } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
  });

  const { data: members = [] } = useQuery<Member[]>({
    queryKey: ["/api/members"],
  });

  const { data: startups = [] } = useQuery<Startup[]>({
    queryKey: ["/api/startups"],
  });

  const featuredEvents = events.slice(0, 3);
  const featuredPosts = blogPosts.slice(0, 3);
  const featuredMembers = members.slice(0, 3);
  const featuredStartups = startups.slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <AppBar />
      
      <main className="page-transition">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"></div>
          <div className="container mx-auto px-4 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <motion.div 
                  className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="material-symbols-outlined text-base mr-2">
                    {MATERIAL_ICONS.TRENDING_UP}
                  </span>
                  Building Tomorrow's Entrepreneurs
                </motion.div>
                
                <motion.h1 
                  className="text-4xl md:text-5xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Ignite Your <span className="text-primary">Entrepreneurial</span> Journey
                </motion.h1>
                
                <motion.p 
                  className="text-lg text-muted-foreground leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Join our vibrant community of innovators, creators, and changemakers. Access resources, mentorship, and opportunities to transform your ideas into successful ventures.
                </motion.p>
                
                <motion.div 
                  className="flex flex-col sm:flex-row gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <RippleButton 
                    size="lg" 
                    className="flex items-center gap-2"
                    onClick={() => window.location.href = '/api/login'}
                    data-testid="button-start-journey"
                  >
                    <span className="material-symbols-outlined">{MATERIAL_ICONS.ROCKET_LAUNCH}</span>
                    Start Your Journey
                  </RippleButton>
                  <RippleButton 
                    variant="outline" 
                    size="lg" 
                    className="flex items-center gap-2"
                    data-testid="button-watch-demo"
                  >
                    <span className="material-symbols-outlined">{MATERIAL_ICONS.PLAY_CIRCLE}</span>
                    Watch Demo
                  </RippleButton>
                </motion.div>
              </motion.div>
              
              <motion.div 
                className="relative"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <img 
                  src={STOCK_IMAGES.HERO} 
                  alt="University students collaborating" 
                  className="rounded-2xl shadow-2xl w-full h-auto" 
                />
                <motion.div 
                  className="absolute -bottom-6 -left-6 bg-card rounded-xl p-4 shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm text-accent-foreground">
                        {MATERIAL_ICONS.GROUPS}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold" data-testid="text-member-count">
                        {stats?.members || 125}+ Active Members
                      </p>
                      <p className="text-xs text-muted-foreground">Growing Community</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div 
              className="grid md:grid-cols-4 gap-6"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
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
          </div>
        </section>

        {/* Events Section */}
        <section className="py-16" id="events">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-4">Upcoming Events</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Join our exciting events designed to foster innovation, networking, and skill development.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-wrap gap-3 justify-center mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <FilterChip active>All Events</FilterChip>
              <FilterChip>Hackathons</FilterChip>
              <FilterChip>Workshops</FilterChip>
              <FilterChip>Networking</FilterChip>
              <FilterChip>Competitions</FilterChip>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {featuredEvents.length > 0 ? (
                featuredEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <ElevatedCard className="bg-card rounded-xl overflow-hidden">
                      <img 
                        src={event.imageUrl || STOCK_IMAGES.ENTREPRENEURSHIP_EVENT} 
                        alt={event.title}
                        className="w-full h-48 object-cover" 
                      />
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                            {event.category}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {new Date(event.date).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold mb-2" data-testid={`event-title-${event.id}`}>
                          {event.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4">
                          {event.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <span className="material-symbols-outlined text-base">
                              {MATERIAL_ICONS.LOCATION_ON}
                            </span>
                            <span>{event.location}</span>
                          </div>
                          <RippleButton variant="ghost" size="sm" data-testid={`button-register-${event.id}`}>
                            Register
                          </RippleButton>
                        </div>
                      </div>
                    </ElevatedCard>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-3 text-center py-12">
                  <p className="text-muted-foreground">No events available at the moment.</p>
                </div>
              )}
            </motion.div>

            <motion.div 
              className="text-center mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <RippleButton variant="outline" className="flex items-center gap-2 mx-auto">
                <span className="material-symbols-outlined">{MATERIAL_ICONS.ARROW_FORWARD}</span>
                View All Events
              </RippleButton>
            </motion.div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div 
              className="max-w-2xl mx-auto text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ElevatedCard className="bg-primary/5 border border-primary/20 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4">Stay Connected</h3>
                <p className="text-muted-foreground mb-6">
                  Join our newsletter to get the latest updates on events, opportunities, and community news.
                </p>
                <form 
                  className="flex flex-col sm:flex-row gap-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    // Newsletter subscription will be handled on the Newsletter page
                    window.location.href = '/newsletter';
                  }}
                >
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                    data-testid="input-newsletter-email"
                  />
                  <RippleButton type="submit" data-testid="button-subscribe-newsletter">
                    Subscribe
                  </RippleButton>
                </form>
              </ElevatedCard>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
