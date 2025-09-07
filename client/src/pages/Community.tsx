import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { AppBar } from "@/components/layout/AppBar";
import { Footer } from "@/components/layout/Footer";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { RippleButton } from "@/components/ui/ripple-button";
import { Input } from "@/components/ui/input";
import { MATERIAL_ICONS, STOCK_IMAGES } from "@/lib/constants";
import type { Member, Startup } from "@shared/schema";

export default function Community() {
  const [memberSearch, setMemberSearch] = useState("");
  const [startupSearch, setStartupSearch] = useState("");

  const { data: members = [], isLoading: membersLoading } = useQuery<Member[]>({
    queryKey: ["/api/members"],
  });

  const { data: startups = [], isLoading: startupsLoading } = useQuery<Startup[]>({
    queryKey: ["/api/startups"],
  });

  const filteredMembers = members.filter((member) => {
    return member.name.toLowerCase().includes(memberSearch.toLowerCase()) ||
      member.role?.toLowerCase().includes(memberSearch.toLowerCase()) ||
      member.company?.toLowerCase().includes(memberSearch.toLowerCase());
  });

  const filteredStartups = startups.filter((startup) => {
    return startup.name.toLowerCase().includes(startupSearch.toLowerCase()) ||
      startup.tagline?.toLowerCase().includes(startupSearch.toLowerCase()) ||
      startup.description?.toLowerCase().includes(startupSearch.toLowerCase());
  });

  const getMemberImage = (index: number) => {
    const images = [STOCK_IMAGES.MEMBER_1, STOCK_IMAGES.MEMBER_2];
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
                Our <span className="text-primary">Community</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Meet our diverse community of entrepreneurs, mentors, and innovators who are shaping the future. 
                Connect, collaborate, and grow together.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Community Stats */}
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
                <div className="text-2xl font-bold text-primary" data-testid="community-stat-members">
                  {members.length}+
                </div>
                <p className="text-sm text-muted-foreground mt-1">Community Members</p>
              </ElevatedCard>

              <ElevatedCard className="bg-card rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-accent">{MATERIAL_ICONS.ROCKET_LAUNCH}</span>
                </div>
                <div className="text-2xl font-bold text-accent" data-testid="community-stat-startups">
                  {startups.length}
                </div>
                <p className="text-sm text-muted-foreground mt-1">Active Startups</p>
              </ElevatedCard>

              <ElevatedCard className="bg-card rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-primary">{MATERIAL_ICONS.BUSINESS}</span>
                </div>
                <div className="text-2xl font-bold text-primary">50+</div>
                <p className="text-sm text-muted-foreground mt-1">Industries</p>
              </ElevatedCard>

              <ElevatedCard className="bg-card rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-accent">{MATERIAL_ICONS.WORKSPACE_PREMIUM}</span>
                </div>
                <div className="text-2xl font-bold text-accent">15+</div>
                <p className="text-sm text-muted-foreground mt-1">Mentors</p>
              </ElevatedCard>
            </motion.div>

            {/* Members and Startups Grid */}
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Members Section */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold flex items-center">
                    <span className="material-symbols-outlined text-primary mr-2">{MATERIAL_ICONS.GROUPS}</span>
                    Featured Members
                  </h3>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 material-symbols-outlined text-muted-foreground text-sm">
                      {MATERIAL_ICONS.SEARCH}
                    </span>
                    <Input
                      type="text"
                      placeholder="Search members..."
                      value={memberSearch}
                      onChange={(e) => setMemberSearch(e.target.value)}
                      className="pl-9 w-48"
                      data-testid="input-search-members"
                    />
                  </div>
                </div>

                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {membersLoading ? (
                    [...Array(3)].map((_, index) => (
                      <ElevatedCard key={index} className="animate-pulse p-4 flex items-center space-x-4">
                        <div className="w-12 h-12 bg-muted rounded-xl"></div>
                        <div className="flex-1 space-y-2">
                          <div className="bg-muted h-4 rounded w-3/4"></div>
                          <div className="bg-muted h-3 rounded w-1/2"></div>
                        </div>
                      </ElevatedCard>
                    ))
                  ) : filteredMembers.length > 0 ? (
                    filteredMembers.map((member, index) => (
                      <motion.div
                        key={member.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                      >
                        <ElevatedCard className="bg-card rounded-xl p-4 flex items-center space-x-4">
                          <img 
                            src={member.profileImageUrl || getMemberImage(index)}
                            alt={member.name}
                            className="w-12 h-12 rounded-xl object-cover" 
                          />
                          <div className="flex-1">
                            <h4 className="font-medium" data-testid={`member-name-${member.id}`}>
                              {member.name}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {member.role} {member.company && `• ${member.company}`}
                            </p>
                            {member.focus && member.focus.length > 0 && (
                              <p className="text-xs text-muted-foreground">
                                {member.focus.join(" • ")}
                              </p>
                            )}
                          </div>
                          <RippleButton 
                            variant="ghost" 
                            size="sm"
                            onClick={() => member.linkedinUrl && window.open(member.linkedinUrl, '_blank')}
                            data-testid={`button-view-profile-${member.id}`}
                          >
                            <span className="material-symbols-outlined text-sm">{MATERIAL_ICONS.ARROW_FORWARD}</span>
                          </RippleButton>
                        </ElevatedCard>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">
                        {memberSearch ? "No members found matching your search." : "No members available."}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Startups Section */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold flex items-center">
                    <span className="material-symbols-outlined text-accent mr-2">{MATERIAL_ICONS.ROCKET_LAUNCH}</span>
                    Featured Startups
                  </h3>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 material-symbols-outlined text-muted-foreground text-sm">
                      {MATERIAL_ICONS.SEARCH}
                    </span>
                    <Input
                      type="text"
                      placeholder="Search startups..."
                      value={startupSearch}
                      onChange={(e) => setStartupSearch(e.target.value)}
                      className="pl-9 w-48"
                      data-testid="input-search-startups"
                    />
                  </div>
                </div>

                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {startupsLoading ? (
                    [...Array(3)].map((_, index) => (
                      <ElevatedCard key={index} className="animate-pulse p-4">
                        <div className="flex items-start space-x-4 mb-3">
                          <div className="w-10 h-10 bg-muted rounded-lg"></div>
                          <div className="flex-1 space-y-2">
                            <div className="bg-muted h-4 rounded w-3/4"></div>
                            <div className="bg-muted h-3 rounded w-1/2"></div>
                          </div>
                        </div>
                        <div className="bg-muted h-3 rounded mb-3"></div>
                        <div className="bg-muted h-3 rounded w-1/3"></div>
                      </ElevatedCard>
                    ))
                  ) : filteredStartups.length > 0 ? (
                    filteredStartups.map((startup, index) => (
                      <motion.div
                        key={startup.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                      >
                        <ElevatedCard className="bg-card rounded-xl p-4">
                          <div className="flex items-start space-x-4 mb-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <span className="material-symbols-outlined text-primary text-sm">
                                {MATERIAL_ICONS.BUSINESS}
                              </span>
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium" data-testid={`startup-name-${startup.id}`}>
                                {startup.name}
                              </h4>
                              <p className="text-sm text-muted-foreground">{startup.tagline}</p>
                            </div>
                            {startup.stage && (
                              <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
                                {startup.stage}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {startup.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="text-xs text-muted-foreground">
                              {startup.foundingYear && `Founded ${startup.foundingYear}`}
                            </div>
                            <RippleButton 
                              variant="ghost" 
                              size="sm"
                              onClick={() => startup.websiteUrl && window.open(startup.websiteUrl, '_blank')}
                              data-testid={`button-learn-more-${startup.id}`}
                            >
                              Learn More
                            </RippleButton>
                          </div>
                        </ElevatedCard>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">
                        {startupSearch ? "No startups found matching your search." : "No startups available."}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Join Community CTA */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Join Our Community</h2>
              <p className="text-muted-foreground mb-8">
                Become part of our growing network of entrepreneurs, mentors, and innovators. 
                Connect with like-minded individuals and access exclusive opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <RippleButton 
                  size="lg" 
                  className="flex items-center gap-2"
                  onClick={() => window.location.href = '/api/login'}
                  data-testid="button-join-community"
                >
                  <span className="material-symbols-outlined">{MATERIAL_ICONS.GROUPS}</span>
                  Join Community
                </RippleButton>
                <RippleButton 
                  variant="outline" 
                  size="lg" 
                  className="flex items-center gap-2"
                  onClick={() => window.location.href = '/newsletter'}
                  data-testid="button-stay-updated"
                >
                  <span className="material-symbols-outlined">{MATERIAL_ICONS.MAIL}</span>
                  Stay Updated
                </RippleButton>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
