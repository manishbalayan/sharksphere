import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { AppBar } from "@/components/layout/AppBar";
import { Footer } from "@/components/layout/Footer";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { RippleButton } from "@/components/ui/ripple-button";
import { FilterChip } from "@/components/ui/filter-chip";
import { Input } from "@/components/ui/input";
import { MATERIAL_ICONS, RESOURCE_TYPES } from "@/lib/constants";
import type { Resource } from "@shared/schema";

export default function Resources() {
  const [selectedType, setSelectedType] = useState("All Types");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: resources = [], isLoading } = useQuery<Resource[]>({
    queryKey: ["/api/resources"],
  });

  const filteredResources = resources.filter((resource) => {
    const matchesType = selectedType === "All Types" || 
      resource.type.toLowerCase() === selectedType.toLowerCase();
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getResourceIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf':
        return MATERIAL_ICONS.DESCRIPTION;
      case 'link':
        return MATERIAL_ICONS.LINK;
      case 'video':
        return MATERIAL_ICONS.VIDEO_LIBRARY;
      case 'course':
        return MATERIAL_ICONS.SCHOOL;
      default:
        return MATERIAL_ICONS.FOLDER;
    }
  };

  const getResourceColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf':
        return 'text-red-500 bg-red-50';
      case 'link':
        return 'text-blue-500 bg-blue-50';
      case 'video':
        return 'text-purple-500 bg-purple-50';
      case 'course':
        return 'text-green-500 bg-green-50';
      default:
        return 'text-primary bg-primary/10';
    }
  };

  const resourceTypeOptions = ["All Types", ...RESOURCE_TYPES];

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
                Resource <span className="text-primary">Hub</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Access valuable resources, guides, templates, and tools to help you on your entrepreneurial journey. 
                Everything you need to succeed, all in one place.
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
                    placeholder="Search resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-card"
                    data-testid="input-search-resources"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Resources Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {/* Type Filters */}
            <motion.div 
              className="flex flex-wrap gap-3 justify-center mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {resourceTypeOptions.map((type) => (
                <FilterChip
                  key={type}
                  active={selectedType === type}
                  onClick={() => setSelectedType(type)}
                >
                  {type}
                </FilterChip>
              ))}
            </motion.div>

            {/* Resources Grid */}
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, index) => (
                  <ElevatedCard key={index} className="animate-pulse p-6">
                    <div className="bg-muted w-12 h-12 rounded-xl mx-auto mb-4"></div>
                    <div className="bg-muted h-4 rounded mb-2"></div>
                    <div className="bg-muted h-4 rounded w-3/4 mx-auto mb-4"></div>
                    <div className="bg-muted h-8 rounded"></div>
                  </ElevatedCard>
                ))}
              </div>
            ) : filteredResources.length > 0 ? (
              <motion.div 
                className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {filteredResources.map((resource, index) => (
                  <motion.div
                    key={resource.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <ElevatedCard className="bg-card rounded-xl p-6 text-center h-full flex flex-col">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${getResourceColor(resource.type)}`}>
                        <span className="material-symbols-outlined">
                          {getResourceIcon(resource.type)}
                        </span>
                      </div>
                      <h3 className="font-semibold mb-2" data-testid={`resource-title-${resource.id}`}>
                        {resource.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 flex-grow">
                        {resource.description}
                      </p>
                      <div className="flex items-center justify-between mb-4">
                        <span className={`text-xs px-2 py-1 rounded-full ${getResourceColor(resource.type)}`}>
                          {resource.type}
                        </span>
                        {resource.category && (
                          <span className="text-xs text-muted-foreground">{resource.category}</span>
                        )}
                      </div>
                      <RippleButton 
                        className="w-full"
                        onClick={() => resource.url && window.open(resource.url, '_blank')}
                        data-testid={`button-access-${resource.id}`}
                      >
                        {resource.type === 'PDF' ? (
                          <>
                            <span className="material-symbols-outlined mr-2 text-sm">
                              {MATERIAL_ICONS.DOWNLOAD}
                            </span>
                            Download
                          </>
                        ) : resource.type === 'Link' ? (
                          <>
                            <span className="material-symbols-outlined mr-2 text-sm">
                              {MATERIAL_ICONS.LINK}
                            </span>
                            Visit
                          </>
                        ) : resource.type === 'Video' ? (
                          <>
                            <span className="material-symbols-outlined mr-2 text-sm">
                              {MATERIAL_ICONS.PLAY_CIRCLE}
                            </span>
                            Watch
                          </>
                        ) : (
                          <>
                            <span className="material-symbols-outlined mr-2 text-sm">
                              {MATERIAL_ICONS.SCHOOL}
                            </span>
                            Access
                          </>
                        )}
                      </RippleButton>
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
                    {MATERIAL_ICONS.FOLDER}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">No Resources Found</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  {searchQuery || selectedType !== "All Types" 
                    ? "Try adjusting your search or filter criteria."
                    : "No resources are currently available. Check back soon for new content!"
                  }
                </p>
              </motion.div>
            )}
          </div>
        </section>

        {/* Featured Categories */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-4">Popular Categories</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Explore our most popular resource categories for entrepreneurs.
              </p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {[
                { 
                  icon: MATERIAL_ICONS.DESCRIPTION, 
                  title: "Business Plans", 
                  description: "Templates and guides for creating comprehensive business plans",
                  color: "text-red-500 bg-red-50"
                },
                { 
                  icon: MATERIAL_ICONS.TRENDING_UP, 
                  title: "Marketing", 
                  description: "Resources for digital marketing and growth strategies",
                  color: "text-green-500 bg-green-50"
                },
                { 
                  icon: MATERIAL_ICONS.BUSINESS, 
                  title: "Legal & Finance", 
                  description: "Legal documents, financial templates, and compliance guides",
                  color: "text-blue-500 bg-blue-50"
                },
                { 
                  icon: MATERIAL_ICONS.SCHOOL, 
                  title: "Learning", 
                  description: "Courses, workshops, and educational content for entrepreneurs",
                  color: "text-purple-500 bg-purple-50"
                },
              ].map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <ElevatedCard className="p-6 text-center cursor-pointer hover:bg-primary/5 transition-colors h-full">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${category.color}`}>
                      <span className="material-symbols-outlined">{category.icon}</span>
                    </div>
                    <h3 className="font-semibold mb-2">{category.title}</h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </ElevatedCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Need Something Specific?</h2>
              <p className="text-muted-foreground mb-8">
                Can't find what you're looking for? Let us know what resources would help you most, 
                and we'll do our best to add them to our collection.
              </p>
              <RippleButton 
                size="lg" 
                className="flex items-center gap-2 mx-auto"
                onClick={() => window.location.href = '/api/login'}
                data-testid="button-request-resource"
              >
                <span className="material-symbols-outlined">{MATERIAL_ICONS.MAIL}</span>
                Request a Resource
              </RippleButton>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
