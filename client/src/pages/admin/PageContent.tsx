import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { RippleButton } from "@/components/ui/ripple-button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { MATERIAL_ICONS } from "@/lib/constants";
import { insertPageContentSchema, insertSiteStatsSchema, type PageContent, type SiteStats, type InsertPageContent, type InsertSiteStats } from "@shared/schema";

export default function PageContent() {
  const [activeTab, setActiveTab] = useState("home");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch current page content
  const { data: homeContent } = useQuery<PageContent>({
    queryKey: ["/api/page/home"],
  });

  const { data: aboutContent } = useQuery<PageContent>({
    queryKey: ["/api/page/about"],
  });

  // Fetch current site stats
  const { data: stats } = useQuery<SiteStats>({
    queryKey: ["/api/stats"],
  });

  // Forms
  const homeForm = useForm<InsertPageContent>({
    resolver: zodResolver(insertPageContentSchema),
    defaultValues: {
      page: "home",
      title: homeContent?.title || "",
      content: homeContent?.content || "",
    },
  });

  const aboutForm = useForm<InsertPageContent>({
    resolver: zodResolver(insertPageContentSchema),
    defaultValues: {
      page: "about",
      title: aboutContent?.title || "",
      content: aboutContent?.content || "",
    },
  });

  const statsForm = useForm<InsertSiteStats>({
    resolver: zodResolver(insertSiteStatsSchema),
    defaultValues: {
      members: stats?.members || 125,
      startups: stats?.startups || 42,
      events: stats?.events || 18,
      mentors: stats?.mentors || 15,
    },
  });

  // Update forms when data loads
  React.useEffect(() => {
    if (homeContent) {
      homeForm.reset({
        page: "home",
        title: homeContent.title || "",
        content: homeContent.content || "",
      });
    }
  }, [homeContent, homeForm]);

  React.useEffect(() => {
    if (aboutContent) {
      aboutForm.reset({
        page: "about",
        title: aboutContent.title || "",
        content: aboutContent.content || "",
      });
    }
  }, [aboutContent, aboutForm]);

  React.useEffect(() => {
    if (stats) {
      statsForm.reset({
        members: stats.members || 125,
        startups: stats.startups || 42,
        events: stats.events || 18,
        mentors: stats.mentors || 15,
      });
    }
  }, [stats, statsForm]);

  // Mutations
  const updatePageMutation = useMutation({
    mutationFn: async (data: InsertPageContent) => {
      const response = await apiRequest("PUT", `/api/admin/page/${data.page}`, data);
      return response.json();
    },
    onSuccess: (_, variables) => {
      toast({
        title: "Page Updated",
        description: `The ${variables.page} page has been updated successfully.`,
      });
      queryClient.invalidateQueries({ queryKey: [`/api/page/${variables.page}`] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update page content. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateStatsMutation = useMutation({
    mutationFn: async (data: InsertSiteStats) => {
      const response = await apiRequest("PUT", "/api/admin/stats", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Statistics Updated",
        description: "Site statistics have been updated successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update statistics. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmitHome = (data: InsertPageContent) => {
    updatePageMutation.mutate({ ...data, page: "home" });
  };

  const onSubmitAbout = (data: InsertPageContent) => {
    updatePageMutation.mutate({ ...data, page: "about" });
  };

  const onSubmitStats = (data: InsertSiteStats) => {
    updateStatsMutation.mutate(data);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold mb-2">Page Content Manager</h1>
          <p className="text-muted-foreground">
            Manage homepage, about page content, and site statistics.
          </p>
        </motion.div>

        {/* Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="home">Home Page</TabsTrigger>
              <TabsTrigger value="about">About Page</TabsTrigger>
              <TabsTrigger value="stats">Statistics</TabsTrigger>
            </TabsList>

            {/* Home Page Content */}
            <TabsContent value="home" className="space-y-6">
              <ElevatedCard className="p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">{MATERIAL_ICONS.HOME}</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">Home Page Content</h2>
                    <p className="text-sm text-muted-foreground">Customize the homepage content and messaging.</p>
                  </div>
                </div>

                <Form {...homeForm}>
                  <form onSubmit={homeForm.handleSubmit(onSubmitHome)} className="space-y-6">
                    <FormField
                      control={homeForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Page Title</FormLabel>
                          <FormControl>
                            <Input placeholder="Homepage title" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={homeForm.control}
                      name="content"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Page Content</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Homepage content" 
                              className="min-h-[200px]"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <RippleButton 
                      type="submit"
                      disabled={updatePageMutation.isPending}
                      data-testid="button-save-home"
                    >
                      {updatePageMutation.isPending ? (
                        <>
                          <span className="material-symbols-outlined mr-2 animate-spin">
                            autorenew
                          </span>
                          Updating...
                        </>
                      ) : (
                        "Update Home Page"
                      )}
                    </RippleButton>
                  </form>
                </Form>
              </ElevatedCard>
            </TabsContent>

            {/* About Page Content */}
            <TabsContent value="about" className="space-y-6">
              <ElevatedCard className="p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-accent">{MATERIAL_ICONS.INFO}</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">About Page Content</h2>
                    <p className="text-sm text-muted-foreground">Customize the about page content and mission.</p>
                  </div>
                </div>

                <Form {...aboutForm}>
                  <form onSubmit={aboutForm.handleSubmit(onSubmitAbout)} className="space-y-6">
                    <FormField
                      control={aboutForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Page Title</FormLabel>
                          <FormControl>
                            <Input placeholder="About page title" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={aboutForm.control}
                      name="content"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Page Content</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="About page content" 
                              className="min-h-[200px]"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <RippleButton 
                      type="submit"
                      disabled={updatePageMutation.isPending}
                      data-testid="button-save-about"
                    >
                      {updatePageMutation.isPending ? (
                        <>
                          <span className="material-symbols-outlined mr-2 animate-spin">
                            autorenew
                          </span>
                          Updating...
                        </>
                      ) : (
                        "Update About Page"
                      )}
                    </RippleButton>
                  </form>
                </Form>
              </ElevatedCard>
            </TabsContent>

            {/* Site Statistics */}
            <TabsContent value="stats" className="space-y-6">
              <ElevatedCard className="p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">{MATERIAL_ICONS.TRENDING_UP}</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">Site Statistics</h2>
                    <p className="text-sm text-muted-foreground">Update the key statistics displayed on the homepage.</p>
                  </div>
                </div>

                <Form {...statsForm}>
                  <form onSubmit={statsForm.handleSubmit(onSubmitStats)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={statsForm.control}
                        name="members"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Active Members</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="125" 
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={statsForm.control}
                        name="startups"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Startups Incubated</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="42" 
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={statsForm.control}
                        name="events"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Events This Year</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="18" 
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={statsForm.control}
                        name="mentors"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Industry Mentors</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="15" 
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <RippleButton 
                      type="submit"
                      disabled={updateStatsMutation.isPending}
                      data-testid="button-save-stats"
                    >
                      {updateStatsMutation.isPending ? (
                        <>
                          <span className="material-symbols-outlined mr-2 animate-spin">
                            autorenew
                          </span>
                          Updating...
                        </>
                      ) : (
                        "Update Statistics"
                      )}
                    </RippleButton>
                  </form>
                </Form>
              </ElevatedCard>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
