import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { RippleButton } from "@/components/ui/ripple-button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { MATERIAL_ICONS } from "@/lib/constants";
import type { NewsletterSubscriber } from "@shared/schema";

export default function NewsletterManager() {
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: subscribers = [], isLoading } = useQuery<NewsletterSubscriber[]>({
    queryKey: ["/api/admin/newsletter"],
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("DELETE", `/api/admin/newsletter/${id}`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Subscriber Removed",
        description: "The subscriber has been removed successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/newsletter"] });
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
        description: "Failed to remove subscriber. Please try again.",
        variant: "destructive",
      });
    },
  });

  const filteredSubscribers = subscribers.filter((subscriber) => {
    return subscriber.email.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleDelete = (id: string, email: string) => {
    if (confirm(`Are you sure you want to remove ${email} from the newsletter?`)) {
      deleteMutation.mutate(id);
    }
  };

  const exportToCsv = () => {
    if (subscribers.length === 0) {
      toast({
        title: "No Data",
        description: "No subscribers to export.",
        variant: "destructive",
      });
      return;
    }

    const headers = ['Email', 'Interests', 'Subscribed Date'];
    const csvData = subscribers.map(subscriber => [
      subscriber.email,
      subscriber.interests ? subscriber.interests.join('; ') : '',
      new Date(subscriber.createdAt).toLocaleDateString()
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(field => `"${field}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `newsletter_subscribers_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Export Complete",
      description: `Exported ${subscribers.length} subscribers to CSV.`,
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold mb-2">Newsletter Manager</h1>
            <p className="text-muted-foreground">
              View and manage newsletter subscribers.
            </p>
          </div>
          <RippleButton 
            onClick={exportToCsv}
            disabled={subscribers.length === 0}
            data-testid="button-export-csv"
          >
            <span className="material-symbols-outlined mr-2">{MATERIAL_ICONS.DOWNLOAD}</span>
            Export CSV
          </RippleButton>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          className="grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <ElevatedCard className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-primary">{MATERIAL_ICONS.MAIL}</span>
            </div>
            <div className="text-2xl font-bold text-primary" data-testid="newsletter-stat-total">
              {subscribers.length}
            </div>
            <p className="text-sm text-muted-foreground mt-1">Total Subscribers</p>
          </ElevatedCard>

          <ElevatedCard className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-accent">{MATERIAL_ICONS.TRENDING_UP}</span>
            </div>
            <div className="text-2xl font-bold text-accent" data-testid="newsletter-stat-active">
              {subscribers.filter(s => s.isActive).length}
            </div>
            <p className="text-sm text-muted-foreground mt-1">Active Subscribers</p>
          </ElevatedCard>

          <ElevatedCard className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-primary">{MATERIAL_ICONS.SCHEDULE}</span>
            </div>
            <div className="text-2xl font-bold text-primary" data-testid="newsletter-stat-recent">
              {subscribers.filter(s => 
                new Date(s.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
              ).length}
            </div>
            <p className="text-sm text-muted-foreground mt-1">Last 30 Days</p>
          </ElevatedCard>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative max-w-md">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 material-symbols-outlined text-muted-foreground">
              {MATERIAL_ICONS.SEARCH}
            </span>
            <Input
              type="text"
              placeholder="Search subscribers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-subscribers"
            />
          </div>
        </motion.div>

        {/* Subscribers List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {isLoading ? (
            <div className="grid gap-6">
              {[...Array(5)].map((_, index) => (
                <ElevatedCard key={index} className="animate-pulse p-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="bg-muted h-4 rounded w-1/3"></div>
                      <div className="bg-muted h-3 rounded w-1/4"></div>
                    </div>
                    <div className="bg-muted w-8 h-8 rounded"></div>
                  </div>
                </ElevatedCard>
              ))}
            </div>
          ) : filteredSubscribers.length > 0 ? (
            <div className="grid gap-4">
              {filteredSubscribers.map((subscriber, index) => (
                <motion.div
                  key={subscriber.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <ElevatedCard className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="material-symbols-outlined text-primary text-sm">
                            {MATERIAL_ICONS.MAIL}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-medium" data-testid={`subscriber-email-${subscriber.id}`}>
                            {subscriber.email}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Subscribed {new Date(subscriber.createdAt).toLocaleDateString()}
                          </p>
                          {subscriber.interests && subscriber.interests.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {subscriber.interests.map((interest, idx) => (
                                <Badge key={idx} variant="secondary" className="text-xs">
                                  {interest}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={`px-2 py-1 rounded-full text-xs ${
                          subscriber.isActive 
                            ? "bg-green-100 text-green-700" 
                            : "bg-gray-100 text-gray-700"
                        }`}>
                          {subscriber.isActive ? "Active" : "Inactive"}
                        </div>
                        <RippleButton 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDelete(subscriber.id, subscriber.email)}
                          data-testid={`button-delete-${subscriber.id}`}
                        >
                          <span className="material-symbols-outlined text-destructive">
                            {MATERIAL_ICONS.DELETE}
                          </span>
                        </RippleButton>
                      </div>
                    </div>
                  </ElevatedCard>
                </motion.div>
              ))}
            </div>
          ) : (
            <ElevatedCard className="p-12 text-center">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-muted-foreground text-3xl">
                  {MATERIAL_ICONS.MAIL}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {searchQuery ? "No Subscribers Found" : "No Subscribers Yet"}
              </h3>
              <p className="text-muted-foreground">
                {searchQuery 
                  ? "Try adjusting your search criteria."
                  : "Newsletter subscribers will appear here when users sign up."
                }
              </p>
            </ElevatedCard>
          )}
        </motion.div>

        {/* Interest Analytics */}
        {subscribers.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-xl font-semibold mb-6">Popular Interests</h2>
            <ElevatedCard className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(() => {
                  const interestCounts: Record<string, number> = {};
                  subscribers.forEach(subscriber => {
                    if (subscriber.interests) {
                      subscriber.interests.forEach(interest => {
                        interestCounts[interest] = (interestCounts[interest] || 0) + 1;
                      });
                    }
                  });

                  const sortedInterests = Object.entries(interestCounts)
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 6);

                  return sortedInterests.map(([interest, count]) => (
                    <div key={interest} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="text-sm font-medium">{interest}</span>
                      <Badge variant="secondary">{count}</Badge>
                    </div>
                  ));
                })()}
              </div>
            </ElevatedCard>
          </motion.div>
        )}
      </div>
    </AdminLayout>
  );
}
