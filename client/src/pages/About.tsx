import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { AppBar } from "@/components/layout/AppBar";
import { Footer } from "@/components/layout/Footer";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { RippleButton } from "@/components/ui/ripple-button";
import { MATERIAL_ICONS, STOCK_IMAGES } from "@/lib/constants";
import type { PageContent, SiteStats } from "@shared/schema";

export default function About() {
  const { data: content } = useQuery<PageContent>({
    queryKey: ["/api/page/about"],
  });

  const { data: stats } = useQuery<SiteStats>({
    queryKey: ["/api/stats"],
  });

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
                About <span className="text-primary">E-Cell Platform</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {content?.content || 
                  "We are the entrepreneurship cell of our university, dedicated to fostering innovation, creativity, and business acumen among students. Our mission is to bridge the gap between academic learning and real-world entrepreneurship."}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <ElevatedCard className="p-8 h-full">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-primary text-2xl">
                      {MATERIAL_ICONS.ROCKET_LAUNCH}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To cultivate an entrepreneurial mindset among students by providing them with resources, 
                    mentorship, and opportunities to transform innovative ideas into successful ventures. We aim 
                    to create a thriving ecosystem where creativity meets business acumen.
                  </p>
                </ElevatedCard>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <ElevatedCard className="p-8 h-full">
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-accent text-2xl">
                      {MATERIAL_ICONS.TRENDING_UP}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To become the leading entrepreneurship hub in our region, recognized for producing 
                    innovative startups and successful entrepreneurs who contribute to economic growth and 
                    social impact. We envision a future where every student has the confidence and skills 
                    to pursue their entrepreneurial dreams.
                  </p>
                </ElevatedCard>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-4">What We Do</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                We offer a comprehensive range of programs and services designed to support entrepreneurs at every stage of their journey.
              </p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <ElevatedCard className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-primary text-xl">
                    {MATERIAL_ICONS.SCHOOL}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-4">Education & Training</h3>
                <p className="text-muted-foreground">
                  Workshops, seminars, and courses on entrepreneurship fundamentals, business planning, 
                  and startup methodologies.
                </p>
              </ElevatedCard>

              <ElevatedCard className="p-6 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-accent text-xl">
                    {MATERIAL_ICONS.GROUPS}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-4">Mentorship Program</h3>
                <p className="text-muted-foreground">
                  Connect with experienced entrepreneurs and industry experts who provide guidance 
                  and support for your startup journey.
                </p>
              </ElevatedCard>

              <ElevatedCard className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-primary text-xl">
                    {MATERIAL_ICONS.BUSINESS}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-4">Incubation Support</h3>
                <p className="text-muted-foreground">
                  Comprehensive incubation program with workspace, funding guidance, 
                  and business development support.
                </p>
              </ElevatedCard>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-4">Our Impact</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Numbers that showcase our growing community and successful track record.
              </p>
            </motion.div>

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
                <div className="text-2xl font-bold text-primary" data-testid="about-stat-members">
                  {stats?.members || 125}+
                </div>
                <p className="text-sm text-muted-foreground mt-1">Active Members</p>
              </ElevatedCard>

              <ElevatedCard className="bg-card rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-accent">{MATERIAL_ICONS.ROCKET_LAUNCH}</span>
                </div>
                <div className="text-2xl font-bold text-accent" data-testid="about-stat-startups">
                  {stats?.startups || 42}
                </div>
                <p className="text-sm text-muted-foreground mt-1">Startups Incubated</p>
              </ElevatedCard>

              <ElevatedCard className="bg-card rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-primary">{MATERIAL_ICONS.EVENT}</span>
                </div>
                <div className="text-2xl font-bold text-primary" data-testid="about-stat-events">
                  {stats?.events || 18}
                </div>
                <p className="text-sm text-muted-foreground mt-1">Events This Year</p>
              </ElevatedCard>

              <ElevatedCard className="bg-card rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-accent">{MATERIAL_ICONS.WORKSPACE_PREMIUM}</span>
                </div>
                <div className="text-2xl font-bold text-accent" data-testid="about-stat-mentors">
                  {stats?.mentors || 15}
                </div>
                <p className="text-sm text-muted-foreground mt-1">Industry Mentors</p>
              </ElevatedCard>
            </motion.div>
          </div>
        </section>

        {/* Join Us CTA */}
        <section className="py-16 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Ready to Start Your Journey?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join our community of innovators and turn your ideas into reality. Connect with like-minded individuals, 
                access valuable resources, and get the support you need to succeed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <RippleButton 
                  size="lg" 
                  className="flex items-center gap-2"
                  onClick={() => window.location.href = '/api/login'}
                  data-testid="button-join-community"
                >
                  <span className="material-symbols-outlined">{MATERIAL_ICONS.GROUPS}</span>
                  Join Our Community
                </RippleButton>
                <RippleButton 
                  variant="outline" 
                  size="lg" 
                  className="flex items-center gap-2"
                  onClick={() => window.location.href = '/events'}
                  data-testid="button-explore-events"
                >
                  <span className="material-symbols-outlined">{MATERIAL_ICONS.EVENT}</span>
                  Explore Events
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
