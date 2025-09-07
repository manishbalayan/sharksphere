import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { AppBar } from "@/components/layout/AppBar";
import { Footer } from "@/components/layout/Footer";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { RippleButton } from "@/components/ui/ripple-button";
import { FilterChip } from "@/components/ui/filter-chip";
import { Input } from "@/components/ui/input";
import { MATERIAL_ICONS, EVENT_CATEGORIES, STOCK_IMAGES } from "@/lib/constants";
import type { Event } from "@shared/schema";

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState("All Events");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: events = [], isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === "All Events" || 
      event.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && event.isActive;
  });

  const getEventImage = (category: string) => {
    switch (category.toLowerCase()) {
      case 'hackathon':
      case 'hackathons':
        return STOCK_IMAGES.HACKATHON;
      case 'networking':
        return STOCK_IMAGES.NETWORKING;
      case 'workshop':
      case 'workshops':
        return STOCK_IMAGES.BUSINESS_PRESENTATION;
      default:
        return STOCK_IMAGES.ENTREPRENEURSHIP_EVENT;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AppBar />
      
      <main className="page-transition">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Upcoming <span className="text-primary">Events</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Join our exciting events designed to foster innovation, networking, and skill development. 
                Connect with fellow entrepreneurs and industry experts.
              </p>
              
              {/* Search Bar */}
              <motion.div 
                className="max-w-md mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 material-symbols-outlined text-muted-foreground">
                    {MATERIAL_ICONS.SEARCH}
                  </span>
                  <Input
                    type="text"
                    placeholder="Search events..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-card"
                    data-testid="input-search-events"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Events Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {/* Category Filters */}
            <motion.div 
              className="flex flex-wrap gap-3 justify-center mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {EVENT_CATEGORIES.map((category) => (
                <FilterChip
                  key={category}
                  active={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </FilterChip>
              ))}
            </motion.div>

            {/* Events Grid */}
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <ElevatedCard key={index} className="animate-pulse">
                    <div className="bg-muted h-48 rounded-t-xl"></div>
                    <div className="p-6 space-y-3">
                      <div className="bg-muted h-4 rounded"></div>
                      <div className="bg-muted h-4 rounded w-3/4"></div>
                      <div className="bg-muted h-4 rounded w-1/2"></div>
                    </div>
                  </ElevatedCard>
                ))}
              </div>
            ) : filteredEvents.length > 0 ? (
              <motion.div 
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {filteredEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <ElevatedCard className="bg-card rounded-xl overflow-hidden h-full">
                      <img 
                        src={event.imageUrl || getEventImage(event.category)} 
                        alt={event.title}
                        className="w-full h-48 object-cover" 
                      />
                      <div className="p-6 flex flex-col h-full">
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
                        <p className="text-muted-foreground text-sm mb-4 flex-grow">
                          {event.description}
                        </p>
                        <div className="flex items-center justify-between mt-auto">
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <span className="material-symbols-outlined text-base">
                              {MATERIAL_ICONS.LOCATION_ON}
                            </span>
                            <span>{event.location}</span>
                          </div>
                          <RippleButton 
                            variant="ghost" 
                            size="sm"
                            onClick={() => event.registrationUrl && window.open(event.registrationUrl, '_blank')}
                            data-testid={`button-register-${event.id}`}
                          >
                            Register
                          </RippleButton>
                        </div>
                      </div>
                    </ElevatedCard>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                className="text-center py-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-muted-foreground text-3xl">
                    {MATERIAL_ICONS.EVENT}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">No Events Found</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  {searchQuery || selectedCategory !== "All Events" 
                    ? "Try adjusting your search or filter criteria."
                    : "No events are currently scheduled. Check back soon for upcoming events!"
                  }
                </p>
              </motion.div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Want to Stay Updated?</h2>
              <p className="text-muted-foreground mb-8">
                Subscribe to our newsletter to get notified about upcoming events, workshops, and opportunities.
              </p>
              <RippleButton 
                size="lg" 
                className="flex items-center gap-2 mx-auto"
                onClick={() => window.location.href = '/newsletter'}
                data-testid="button-subscribe-events"
              >
                <span className="material-symbols-outlined">{MATERIAL_ICONS.MAIL}</span>
                Subscribe to Newsletter
              </RippleButton>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
