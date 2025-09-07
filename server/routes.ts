import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import {
  insertSiteStatsSchema,
  insertEventSchema,
  insertBlogPostSchema,
  insertResourceSchema,
  insertNewsletterSubscriberSchema,
  insertMemberSchema,
  insertStartupSchema,
  insertJobSchema,
  insertPageContentSchema,
  adminLoginSchema,
} from "@shared/schema";
import { nanoid } from "nanoid";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Initialize default admin user
  app.post('/api/admin/init', async (req, res) => {
    try {
      const adminUser = await storage.upsertUser({
        id: "admin",
        email: "admin@ecell.com",
        firstName: "Admin",
        lastName: "User",
        isAdmin: true,
      });
      res.json(adminUser);
    } catch (error) {
      console.error("Error initializing admin:", error);
      res.status(500).json({ message: "Failed to initialize admin" });
    }
  });

  // Public routes
  // Site stats
  app.get('/api/stats', async (req, res) => {
    try {
      const stats = await storage.getSiteStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Events
  app.get('/api/events', async (req, res) => {
    try {
      const events = await storage.getEvents();
      res.json(events);
    } catch (error) {
      console.error("Error fetching events:", error);
      res.status(500).json({ message: "Failed to fetch events" });
    }
  });

  app.get('/api/events/:id', async (req, res) => {
    try {
      const event = await storage.getEvent(req.params.id);
      if (!event) {
        return res.status(404).json({ message: "Event not found" });
      }
      res.json(event);
    } catch (error) {
      console.error("Error fetching event:", error);
      res.status(500).json({ message: "Failed to fetch event" });
    }
  });

  // Blog posts
  app.get('/api/blog', async (req, res) => {
    try {
      const posts = await storage.getPublishedBlogPosts();
      res.json(posts);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });

  app.get('/api/blog/:id', async (req, res) => {
    try {
      const post = await storage.getBlogPost(req.params.id);
      if (!post || !post.isPublished) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json(post);
    } catch (error) {
      console.error("Error fetching blog post:", error);
      res.status(500).json({ message: "Failed to fetch blog post" });
    }
  });

  // Resources
  app.get('/api/resources', async (req, res) => {
    try {
      const resources = await storage.getActiveResources();
      res.json(resources);
    } catch (error) {
      console.error("Error fetching resources:", error);
      res.status(500).json({ message: "Failed to fetch resources" });
    }
  });

  // Members
  app.get('/api/members', async (req, res) => {
    try {
      const members = await storage.getApprovedMembers();
      res.json(members);
    } catch (error) {
      console.error("Error fetching members:", error);
      res.status(500).json({ message: "Failed to fetch members" });
    }
  });

  // Startups
  app.get('/api/startups', async (req, res) => {
    try {
      const startups = await storage.getApprovedStartups();
      res.json(startups);
    } catch (error) {
      console.error("Error fetching startups:", error);
      res.status(500).json({ message: "Failed to fetch startups" });
    }
  });

  // Jobs
  app.get('/api/jobs', async (req, res) => {
    try {
      const jobs = await storage.getActiveJobs();
      res.json(jobs);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      res.status(500).json({ message: "Failed to fetch jobs" });
    }
  });

  // Page content
  app.get('/api/page/:page', async (req, res) => {
    try {
      const content = await storage.getPageContent(req.params.page);
      res.json(content);
    } catch (error) {
      console.error("Error fetching page content:", error);
      res.status(500).json({ message: "Failed to fetch page content" });
    }
  });

  // Newsletter subscription
  app.post('/api/newsletter/subscribe', async (req, res) => {
    try {
      const validatedData = insertNewsletterSubscriberSchema.parse(req.body);
      const subscriber = await storage.createNewsletterSubscriber(validatedData);
      res.json(subscriber);
    } catch (error) {
      console.error("Error subscribing to newsletter:", error);
      res.status(400).json({ message: "Failed to subscribe to newsletter" });
    }
  });

  // Admin authentication
  app.post('/api/admin/login', async (req, res) => {
    try {
      const validatedData = adminLoginSchema.parse(req.body);
      
      // Check credentials
      if (validatedData.username !== "adminofecell" || validatedData.password !== "Rr@89055") {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Create session token
      const sessionToken = nanoid();
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

      const session = await storage.createAdminSession({
        sessionToken,
        expiresAt,
      });

      // Set secure httpOnly cookie
      res.cookie('admin_session', sessionToken, {
        httpOnly: true,
        secure: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
        sameSite: 'strict',
      });

      res.json({ success: true });
    } catch (error) {
      console.error("Error during admin login:", error);
      res.status(400).json({ message: "Login failed" });
    }
  });

  app.post('/api/admin/logout', async (req, res) => {
    const sessionToken = req.cookies.admin_session;
    if (sessionToken) {
      await storage.deleteAdminSession(sessionToken);
    }
    res.clearCookie('admin_session');
    res.json({ success: true });
  });

  app.get('/api/admin/check', async (req, res) => {
    const sessionToken = req.cookies.admin_session;
    if (!sessionToken) {
      return res.status(401).json({ message: "No session" });
    }

    const session = await storage.getAdminSession(sessionToken);
    if (!session) {
      return res.status(401).json({ message: "Invalid session" });
    }

    res.json({ isAdmin: true });
  });

  // Protected admin routes
  const adminMiddleware = async (req: any, res: any, next: any) => {
    try {
      const sessionToken = req.cookies.admin_session;
      if (!sessionToken) {
        return res.status(401).json({ message: "Admin login required" });
      }

      const session = await storage.getAdminSession(sessionToken);
      if (!session) {
        return res.status(401).json({ message: "Invalid admin session" });
      }

      // Clean up expired sessions periodically
      await storage.cleanupExpiredAdminSessions();
      next();
    } catch (error) {
      console.error("Admin middleware error:", error);
      return res.status(500).json({ message: "Authorization error" });
    }
  };

  // Admin: Site stats
  app.put('/api/admin/stats', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertSiteStatsSchema.parse(req.body);
      const stats = await storage.updateSiteStats(validatedData);
      res.json(stats);
    } catch (error) {
      console.error("Error updating stats:", error);
      res.status(400).json({ message: "Failed to update stats" });
    }
  });

  // Admin: Events CRUD
  app.get('/api/admin/events', adminMiddleware, async (req, res) => {
    try {
      const events = await storage.getEvents();
      res.json(events);
    } catch (error) {
      console.error("Error fetching events:", error);
      res.status(500).json({ message: "Failed to fetch events" });
    }
  });

  app.post('/api/admin/events', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertEventSchema.parse(req.body);
      const event = await storage.createEvent(validatedData);
      res.json(event);
    } catch (error) {
      console.error("Error creating event:", error);
      res.status(400).json({ message: "Failed to create event" });
    }
  });

  app.put('/api/admin/events/:id', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertEventSchema.partial().parse(req.body);
      const event = await storage.updateEvent(req.params.id, validatedData);
      res.json(event);
    } catch (error) {
      console.error("Error updating event:", error);
      res.status(400).json({ message: "Failed to update event" });
    }
  });

  app.delete('/api/admin/events/:id', adminMiddleware, async (req, res) => {
    try {
      await storage.deleteEvent(req.params.id);
      res.json({ message: "Event deleted successfully" });
    } catch (error) {
      console.error("Error deleting event:", error);
      res.status(500).json({ message: "Failed to delete event" });
    }
  });

  // Admin: Blog posts CRUD
  app.get('/api/admin/blog', adminMiddleware, async (req, res) => {
    try {
      const posts = await storage.getBlogPosts();
      res.json(posts);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });

  app.post('/api/admin/blog', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(validatedData);
      res.json(post);
    } catch (error) {
      console.error("Error creating blog post:", error);
      res.status(400).json({ message: "Failed to create blog post" });
    }
  });

  app.put('/api/admin/blog/:id', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.partial().parse(req.body);
      const post = await storage.updateBlogPost(req.params.id, validatedData);
      res.json(post);
    } catch (error) {
      console.error("Error updating blog post:", error);
      res.status(400).json({ message: "Failed to update blog post" });
    }
  });

  app.delete('/api/admin/blog/:id', adminMiddleware, async (req, res) => {
    try {
      await storage.deleteBlogPost(req.params.id);
      res.json({ message: "Blog post deleted successfully" });
    } catch (error) {
      console.error("Error deleting blog post:", error);
      res.status(500).json({ message: "Failed to delete blog post" });
    }
  });

  // Admin: Resources CRUD
  app.get('/api/admin/resources', adminMiddleware, async (req, res) => {
    try {
      const resources = await storage.getResources();
      res.json(resources);
    } catch (error) {
      console.error("Error fetching resources:", error);
      res.status(500).json({ message: "Failed to fetch resources" });
    }
  });

  app.post('/api/admin/resources', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertResourceSchema.parse(req.body);
      const resource = await storage.createResource(validatedData);
      res.json(resource);
    } catch (error) {
      console.error("Error creating resource:", error);
      res.status(400).json({ message: "Failed to create resource" });
    }
  });

  app.put('/api/admin/resources/:id', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertResourceSchema.partial().parse(req.body);
      const resource = await storage.updateResource(req.params.id, validatedData);
      res.json(resource);
    } catch (error) {
      console.error("Error updating resource:", error);
      res.status(400).json({ message: "Failed to update resource" });
    }
  });

  app.delete('/api/admin/resources/:id', adminMiddleware, async (req, res) => {
    try {
      await storage.deleteResource(req.params.id);
      res.json({ message: "Resource deleted successfully" });
    } catch (error) {
      console.error("Error deleting resource:", error);
      res.status(500).json({ message: "Failed to delete resource" });
    }
  });

  // Admin: Newsletter subscribers
  app.get('/api/admin/newsletter', adminMiddleware, async (req, res) => {
    try {
      const subscribers = await storage.getNewsletterSubscribers();
      res.json(subscribers);
    } catch (error) {
      console.error("Error fetching newsletter subscribers:", error);
      res.status(500).json({ message: "Failed to fetch newsletter subscribers" });
    }
  });

  app.delete('/api/admin/newsletter/:id', adminMiddleware, async (req, res) => {
    try {
      await storage.deleteNewsletterSubscriber(req.params.id);
      res.json({ message: "Subscriber deleted successfully" });
    } catch (error) {
      console.error("Error deleting subscriber:", error);
      res.status(500).json({ message: "Failed to delete subscriber" });
    }
  });

  // Admin: Members CRUD
  app.get('/api/admin/members', adminMiddleware, async (req, res) => {
    try {
      const members = await storage.getMembers();
      res.json(members);
    } catch (error) {
      console.error("Error fetching members:", error);
      res.status(500).json({ message: "Failed to fetch members" });
    }
  });

  app.post('/api/admin/members', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertMemberSchema.parse(req.body);
      const member = await storage.createMember(validatedData);
      res.json(member);
    } catch (error) {
      console.error("Error creating member:", error);
      res.status(400).json({ message: "Failed to create member" });
    }
  });

  app.put('/api/admin/members/:id', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertMemberSchema.partial().parse(req.body);
      const member = await storage.updateMember(req.params.id, validatedData);
      res.json(member);
    } catch (error) {
      console.error("Error updating member:", error);
      res.status(400).json({ message: "Failed to update member" });
    }
  });

  app.delete('/api/admin/members/:id', adminMiddleware, async (req, res) => {
    try {
      await storage.deleteMember(req.params.id);
      res.json({ message: "Member deleted successfully" });
    } catch (error) {
      console.error("Error deleting member:", error);
      res.status(500).json({ message: "Failed to delete member" });
    }
  });

  // Admin: Startups CRUD
  app.get('/api/admin/startups', adminMiddleware, async (req, res) => {
    try {
      const startups = await storage.getStartups();
      res.json(startups);
    } catch (error) {
      console.error("Error fetching startups:", error);
      res.status(500).json({ message: "Failed to fetch startups" });
    }
  });

  app.post('/api/admin/startups', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertStartupSchema.parse(req.body);
      const startup = await storage.createStartup(validatedData);
      res.json(startup);
    } catch (error) {
      console.error("Error creating startup:", error);
      res.status(400).json({ message: "Failed to create startup" });
    }
  });

  app.put('/api/admin/startups/:id', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertStartupSchema.partial().parse(req.body);
      const startup = await storage.updateStartup(req.params.id, validatedData);
      res.json(startup);
    } catch (error) {
      console.error("Error updating startup:", error);
      res.status(400).json({ message: "Failed to update startup" });
    }
  });

  app.delete('/api/admin/startups/:id', adminMiddleware, async (req, res) => {
    try {
      await storage.deleteStartup(req.params.id);
      res.json({ message: "Startup deleted successfully" });
    } catch (error) {
      console.error("Error deleting startup:", error);
      res.status(500).json({ message: "Failed to delete startup" });
    }
  });

  // Admin: Jobs CRUD
  app.get('/api/admin/jobs', adminMiddleware, async (req, res) => {
    try {
      const jobs = await storage.getJobs();
      res.json(jobs);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      res.status(500).json({ message: "Failed to fetch jobs" });
    }
  });

  app.post('/api/admin/jobs', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertJobSchema.parse(req.body);
      const job = await storage.createJob(validatedData);
      res.json(job);
    } catch (error) {
      console.error("Error creating job:", error);
      res.status(400).json({ message: "Failed to create job" });
    }
  });

  app.put('/api/admin/jobs/:id', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertJobSchema.partial().parse(req.body);
      const job = await storage.updateJob(req.params.id, validatedData);
      res.json(job);
    } catch (error) {
      console.error("Error updating job:", error);
      res.status(400).json({ message: "Failed to update job" });
    }
  });

  app.delete('/api/admin/jobs/:id', adminMiddleware, async (req, res) => {
    try {
      await storage.deleteJob(req.params.id);
      res.json({ message: "Job deleted successfully" });
    } catch (error) {
      console.error("Error deleting job:", error);
      res.status(500).json({ message: "Failed to delete job" });
    }
  });

  // Admin: Page content
  app.put('/api/admin/page/:page', adminMiddleware, async (req, res) => {
    try {
      const validatedData = insertPageContentSchema.parse({
        ...req.body,
        page: req.params.page,
      });
      const content = await storage.upsertPageContent(validatedData);
      res.json(content);
    } catch (error) {
      console.error("Error updating page content:", error);
      res.status(400).json({ message: "Failed to update page content" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
