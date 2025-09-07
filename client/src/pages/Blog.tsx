import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { AppBar } from "@/components/layout/AppBar";
import { Footer } from "@/components/layout/Footer";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { RippleButton } from "@/components/ui/ripple-button";
import { Input } from "@/components/ui/input";
import { MATERIAL_ICONS, STOCK_IMAGES } from "@/lib/constants";
import type { BlogPost } from "@shared/schema";

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: blogPosts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
  });

  const filteredPosts = blogPosts.filter((post) => {
    return post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getPostImage = (index: number) => {
    const images = [
      STOCK_IMAGES.STARTUP_WORKSPACE,
      STOCK_IMAGES.BUSINESS_PRESENTATION,
      STOCK_IMAGES.INNOVATION,
    ];
    return images[index % images.length];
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
                Latest <span className="text-primary">News & Insights</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Stay updated with the latest trends, success stories, and insights from the entrepreneurship world. 
                Learn from experts and get inspired by fellow entrepreneurs.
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
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-card"
                    data-testid="input-search-blog"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Blog Posts Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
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
            ) : filteredPosts.length > 0 ? (
              <motion.div 
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {filteredPosts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <ElevatedCard className="bg-card rounded-xl overflow-hidden h-full">
                      <img 
                        src={post.imageUrl || getPostImage(index)} 
                        alt={post.title}
                        className="w-full h-48 object-cover" 
                      />
                      <div className="p-6 flex flex-col h-full">
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
                          <span className="material-symbols-outlined text-base">
                            {MATERIAL_ICONS.SCHEDULE}
                          </span>
                          <time>{new Date(post.createdAt).toLocaleDateString()}</time>
                        </div>
                        
                        <h3 className="text-xl font-semibold mb-3 hover:text-primary cursor-pointer transition-colors" data-testid={`blog-title-${post.id}`}>
                          {post.title}
                        </h3>
                        
                        <p className="text-muted-foreground mb-4 flex-grow">
                          {post.excerpt || post.content.substring(0, 150) + "..."}
                        </p>
                        
                        <div className="flex items-center justify-between mt-auto">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                              <span className="material-symbols-outlined text-sm text-primary">
                                {MATERIAL_ICONS.PERSON}
                              </span>
                            </div>
                            <span className="text-sm text-muted-foreground" data-testid={`blog-author-${post.id}`}>
                              {post.author}
                            </span>
                          </div>
                          <RippleButton 
                            variant="ghost" 
                            size="sm"
                            data-testid={`button-read-more-${post.id}`}
                          >
                            Read More
                          </RippleButton>
                        </div>
                      </div>
                    </ElevatedCard>
                  </motion.article>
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
                    {MATERIAL_ICONS.ARTICLE}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">No Articles Found</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  {searchQuery 
                    ? "Try adjusting your search criteria."
                    : "No blog posts are currently available. Check back soon for new content!"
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
              <h2 className="text-3xl font-bold mb-4">Popular Topics</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Explore articles on the most talked-about topics in entrepreneurship.
              </p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-4 gap-6"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {[
                { icon: MATERIAL_ICONS.ROCKET_LAUNCH, title: "Startups", description: "Building and scaling startups" },
                { icon: MATERIAL_ICONS.TRENDING_UP, title: "Funding", description: "Investment and fundraising" },
                { icon: MATERIAL_ICONS.BUSINESS, title: "Strategy", description: "Business development tips" },
                { icon: MATERIAL_ICONS.GROUPS, title: "Leadership", description: "Team and culture building" },
              ].map((topic, index) => (
                <motion.div
                  key={topic.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <ElevatedCard className="p-6 text-center cursor-pointer hover:bg-primary/5 transition-colors">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <span className="material-symbols-outlined text-primary">{topic.icon}</span>
                    </div>
                    <h3 className="font-semibold mb-2">{topic.title}</h3>
                    <p className="text-sm text-muted-foreground">{topic.description}</p>
                  </ElevatedCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Never Miss an Update</h2>
              <p className="text-muted-foreground mb-8">
                Subscribe to our newsletter and get the latest articles delivered straight to your inbox.
              </p>
              <RippleButton 
                size="lg" 
                className="flex items-center gap-2 mx-auto"
                onClick={() => window.location.href = '/newsletter'}
                data-testid="button-subscribe-blog"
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
