import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ElevatedCard } from "@/components/ui/elevated-card";
import { RippleButton } from "@/components/ui/ripple-button";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { MATERIAL_ICONS, STOCK_IMAGES } from "@/lib/constants";
import { insertMemberSchema, type Member, type InsertMember } from "@shared/schema";

export default function MembersManager() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [focusInput, setFocusInput] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: members = [], isLoading } = useQuery<Member[]>({
    queryKey: ["/api/admin/members"],
  });

  const form = useForm<InsertMember & { focusInput: string }>({
    resolver: zodResolver(insertMemberSchema.extend({
      focusInput: zodResolver.string().optional(),
    })),
    defaultValues: {
      name: "",
      email: "",
      role: "",
      company: "",
      focus: [],
      profileImageUrl: "",
      linkedinUrl: "",
      isApproved: false,
      focusInput: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertMember) => {
      const response = await apiRequest("POST", "/api/admin/members", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Member Created",
        description: "The member has been created successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/members"] });
      queryClient.invalidateQueries({ queryKey: ["/api/members"] });
      setIsDialogOpen(false);
      form.reset();
      setFocusInput("");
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
        description: "Failed to create member. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: InsertMember }) => {
      const response = await apiRequest("PUT", `/api/admin/members/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Member Updated",
        description: "The member has been updated successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/members"] });
      queryClient.invalidateQueries({ queryKey: ["/api/members"] });
      setIsDialogOpen(false);
      setEditingMember(null);
      form.reset();
      setFocusInput("");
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
        description: "Failed to update member. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("DELETE", `/api/admin/members/${id}`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Member Deleted",
        description: "The member has been deleted successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/members"] });
      queryClient.invalidateQueries({ queryKey: ["/api/members"] });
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
        description: "Failed to delete member. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertMember & { focusInput: string }) => {
    const { focusInput, ...memberData } = data;
    
    // Parse focus areas from input
    if (focusInput && focusInput.trim()) {
      memberData.focus = focusInput.split(',').map(f => f.trim()).filter(f => f.length > 0);
    }

    if (editingMember) {
      updateMutation.mutate({ id: editingMember.id, data: memberData });
    } else {
      createMutation.mutate(memberData);
    }
  };

  const handleEdit = (member: Member) => {
    setEditingMember(member);
    const focusString = member.focus ? member.focus.join(', ') : '';
    setFocusInput(focusString);
    form.reset({
      name: member.name,
      email: member.email,
      role: member.role || "",
      company: member.company || "",
      profileImageUrl: member.profileImageUrl || "",
      linkedinUrl: member.linkedinUrl || "",
      isApproved: member.isApproved ?? false,
      focusInput: focusString,
      focus: member.focus || [],
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this member?")) {
      deleteMutation.mutate(id);
    }
  };

  const openCreateDialog = () => {
    setEditingMember(null);
    form.reset();
    setFocusInput("");
    setIsDialogOpen(true);
  };

  const getMemberImage = (index: number) => {
    const images = [STOCK_IMAGES.MEMBER_1, STOCK_IMAGES.MEMBER_2];
    return images[index % images.length];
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
            <h1 className="text-3xl font-bold mb-2">Members Manager</h1>
            <p className="text-muted-foreground">
              Manage community members and approve new applications.
            </p>
          </div>
          <RippleButton onClick={openCreateDialog} data-testid="button-create-member">
            <span className="material-symbols-outlined mr-2">{MATERIAL_ICONS.ADD}</span>
            Add Member
          </RippleButton>
        </motion.div>

        {/* Members List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {isLoading ? (
            <div className="grid gap-6">
              {[...Array(3)].map((_, index) => (
                <ElevatedCard key={index} className="animate-pulse p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-muted w-12 h-12 rounded-full"></div>
                    <div className="flex-1 space-y-2">
                      <div className="bg-muted h-4 rounded w-3/4"></div>
                      <div className="bg-muted h-3 rounded w-1/2"></div>
                    </div>
                  </div>
                </ElevatedCard>
              ))}
            </div>
          ) : members.length > 0 ? (
            <div className="grid gap-6">
              {members.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <ElevatedCard className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <img 
                          src={member.profileImageUrl || getMemberImage(index)}
                          alt={member.name}
                          className="w-12 h-12 rounded-full object-cover" 
                        />
                        <div>
                          <h3 className="font-semibold" data-testid={`member-name-${member.id}`}>
                            {member.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {member.role} {member.company && `• ${member.company}`}
                          </p>
                          <p className="text-sm text-muted-foreground">{member.email}</p>
                          {member.focus && member.focus.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {member.focus.slice(0, 3).map((focus, idx) => (
                                <Badge key={idx} variant="secondary" className="text-xs">
                                  {focus}
                                </Badge>
                              ))}
                              {member.focus.length > 3 && (
                                <Badge variant="secondary" className="text-xs">
                                  +{member.focus.length - 3} more
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={`px-2 py-1 rounded-full text-xs ${
                          member.isApproved 
                            ? "bg-green-100 text-green-700" 
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {member.isApproved ? "Approved" : "Pending"}
                        </div>
                        <RippleButton 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEdit(member)}
                          data-testid={`button-edit-${member.id}`}
                        >
                          <span className="material-symbols-outlined">{MATERIAL_ICONS.EDIT}</span>
                        </RippleButton>
                        <RippleButton 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDelete(member.id)}
                          data-testid={`button-delete-${member.id}`}
                        >
                          <span className="material-symbols-outlined">{MATERIAL_ICONS.DELETE}</span>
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
                  {MATERIAL_ICONS.GROUPS}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-2">No Members Yet</h3>
              <p className="text-muted-foreground mb-6">
                Add your first community member to get started.
              </p>
              <RippleButton onClick={openCreateDialog}>
                <span className="material-symbols-outlined mr-2">{MATERIAL_ICONS.ADD}</span>
                Add Member
              </RippleButton>
            </ElevatedCard>
          )}
        </motion.div>

        {/* Member Form Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingMember ? "Edit Member" : "Add New Member"}
              </DialogTitle>
            </DialogHeader>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Member name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="member@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Role</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Co-founder, CEO" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company</FormLabel>
                        <FormControl>
                          <Input placeholder="Company name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="focusInput"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Focus Areas</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="e.g., FinTech, AI, Healthcare (comma separated)" 
                          {...field}
                          value={focusInput}
                          onChange={(e) => {
                            setFocusInput(e.target.value);
                            field.onChange(e);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="profileImageUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Profile Image URL</FormLabel>
                        <FormControl>
                          <Input placeholder="https://..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="linkedinUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>LinkedIn URL</FormLabel>
                        <FormControl>
                          <Input placeholder="https://linkedin.com/in/..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="isApproved"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">Approved</FormLabel>
                        <div className="text-sm text-muted-foreground">
                          Make this member visible in the community
                        </div>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="flex justify-end space-x-4">
                  <RippleButton 
                    type="button" 
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                  >
                    Cancel
                  </RippleButton>
                  <RippleButton 
                    type="submit"
                    disabled={createMutation.isPending || updateMutation.isPending}
                    data-testid="button-save-member"
                  >
                    {(createMutation.isPending || updateMutation.isPending) ? (
                      <>
                        <span className="material-symbols-outlined mr-2 animate-spin">
                          autorenew
                        </span>
                        {editingMember ? "Updating..." : "Creating..."}
                      </>
                    ) : (
                      editingMember ? "Update Member" : "Add Member"
                    )}
                  </RippleButton>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>

        {/* Floating Action Button */}
        <FloatingActionButton 
          onClick={openCreateDialog}
          data-testid="fab-create-member"
        />
      </div>
    </AdminLayout>
  );
}
