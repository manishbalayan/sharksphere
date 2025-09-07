import { useState } from "react";
import { motion } from "framer-motion";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AppBar } from "@/components/layout/AppBar";
import { Footer } from "@/components/layout/Footer";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { RippleButton } from "@/components/ui/ripple-button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { MATERIAL_ICONS } from "@/lib/constants";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  interests: z.array(z.string()).min(1, "Please select at least one interest"),
});

type NewsletterForm = z.infer<typeof newsletterSchema>;

const interestOptions = [
  { id: "startups", label: "Startup News & Trends" },
  { id: "events", label: "Events & Workshops" },
  { id: "funding", label: "Funding Opportunities" },
  { id: "resources", label: "New Resources & Tools" },
  { id: "community", label: "Community Highlights" },
  { id: "mentorship", label: "Mentorship Programs" },
];

export default function Newsletter() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<NewsletterForm>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
      interests: [],
    },
  });

  const subscribeMutation = useMutation({
    mutationFn: async (data: NewsletterForm) => {
      const response = await apiRequest("POST", "/api/newsletter/subscribe", data);
      return response.json();
    },
    onSuccess: () => {
      setIsSubscribed(true);
      toast({
        title: "Subscription Successful!",
        description: "Welcome to our newsletter! You'll receive updates based on your interests.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter"] });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Subscription Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: NewsletterForm) => {
    subscribeMutation.mutate(data);
  };

  if (isSubscribed) {
    return (
      <div className="min-h-screen bg-background">
        <AppBar />
        
        <main className="page-transition">
          <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="container mx-auto px-4">
              <motion.div 
                className="text-center max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                  <span className="material-symbols-outlined text-primary text-4xl">
                    {MATERIAL_ICONS.MAIL}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Welcome to the <span className="text-primary">Community</span>!
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Thank you for subscribing to our newsletter. You'll receive curated content 
                  based on your interests directly in your inbox.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <RippleButton 
                    size="lg" 
                    onClick={() => window.location.href = '/'}
                    data-testid="button-back-home"
                  >
                    Back to Home
                  </RippleButton>
                  <RippleButton 
                    variant="outline" 
                    size="lg"
                    onClick={() => window.location.href = '/events'}
                    data-testid="button-explore-events"
                  >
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
                Stay <span className="text-primary">Connected</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Join our newsletter to get the latest updates on events, opportunities, and community news. 
                Choose your interests and receive personalized content.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Newsletter Form */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <ElevatedCard className="p-8">
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <span className="material-symbols-outlined text-primary text-2xl">
                        {MATERIAL_ICONS.MAIL}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h2>
                    <p className="text-muted-foreground">
                      Get updates tailored to your interests and never miss an opportunity.
                    </p>
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your email address" 
                                {...field}
                                data-testid="input-newsletter-email"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="interests"
                        render={() => (
                          <FormItem>
                            <FormLabel>Select Your Interests</FormLabel>
                            <div className="grid md:grid-cols-2 gap-4">
                              {interestOptions.map((interest) => (
                                <FormField
                                  key={interest.id}
                                  control={form.control}
                                  name="interests"
                                  render={({ field }) => {
                                    return (
                                      <FormItem
                                        key={interest.id}
                                        className="flex flex-row items-start space-x-3 space-y-0"
                                      >
                                        <FormControl>
                                          <Checkbox
                                            checked={field.value?.includes(interest.id)}
                                            onCheckedChange={(checked) => {
                                              return checked
                                                ? field.onChange([...field.value, interest.id])
                                                : field.onChange(
                                                    field.value?.filter(
                                                      (value) => value !== interest.id
                                                    )
                                                  );
                                            }}
                                            data-testid={`checkbox-interest-${interest.id}`}
                                          />
                                        </FormControl>
                                        <FormLabel className="font-normal">
                                          {interest.label}
                                        </FormLabel>
                                      </FormItem>
                                    );
                                  }}
                                />
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <RippleButton 
                        type="submit" 
                        className="w-full" 
                        size="lg"
                        disabled={subscribeMutation.isPending}
                        data-testid="button-subscribe"
                      >
                        {subscribeMutation.isPending ? (
                          <>
                            <span className="material-symbols-outlined mr-2 animate-spin">
                              autorenew
                            </span>
                            Subscribing...
                          </>
                        ) : (
                          <>
                            <span className="material-symbols-outlined mr-2">
                              {MATERIAL_ICONS.MAIL}
                            </span>
                            Subscribe to Newsletter
                          </>
                        )}
                      </RippleButton>
                    </form>
                  </Form>
                </ElevatedCard>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-4">What You'll Get</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Our newsletter provides valuable content curated specifically for entrepreneurs and innovators.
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
                    {MATERIAL_ICONS.EVENT}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-4">Exclusive Updates</h3>
                <p className="text-muted-foreground">
                  Be the first to know about upcoming events, workshops, and exclusive opportunities 
                  before they're announced publicly.
                </p>
              </ElevatedCard>

              <ElevatedCard className="p-6 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-accent text-xl">
                    {MATERIAL_ICONS.FOLDER}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-4">Curated Resources</h3>
                <p className="text-muted-foreground">
                  Access handpicked articles, tools, and resources that can help accelerate 
                  your entrepreneurial journey and business growth.
                </p>
              </ElevatedCard>

              <ElevatedCard className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-primary text-xl">
                    {MATERIAL_ICONS.GROUPS}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-4">Community Stories</h3>
                <p className="text-muted-foreground">
                  Read inspiring success stories from our community members and learn from 
                  their experiences and insights.
                </p>
              </ElevatedCard>
            </motion.div>
          </div>
        </section>

        {/* Privacy Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold mb-4">Your Privacy Matters</h2>
              <p className="text-muted-foreground">
                We respect your privacy and will never share your email address with third parties. 
                You can unsubscribe at any time with a single click. We send newsletters 
                weekly with the most relevant updates based on your selected interests.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
