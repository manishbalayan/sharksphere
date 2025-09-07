import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Events from "@/pages/Events";
import Blog from "@/pages/Blog";
import Resources from "@/pages/Resources";
import Community from "@/pages/Community";
import Newsletter from "@/pages/Newsletter";
import AdminLogin from "@/pages/admin/AdminLogin";
import Dashboard from "@/pages/admin/Dashboard";
import EventsManager from "@/pages/admin/EventsManager";
import BlogManager from "@/pages/admin/BlogManager";
import ResourcesManager from "@/pages/admin/ResourcesManager";
import MembersManager from "@/pages/admin/MembersManager";
import NewsletterManager from "@/pages/admin/NewsletterManager";
import PageContent from "@/pages/admin/PageContent";

function AdminRoute({ component: Component }: { component: () => JSX.Element }) {
  const { isAdmin, isLoading } = useAdminAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span>Loading...</span>
        </div>
      </div>
    );
  }
  
  if (!isAdmin) {
    return <AdminLogin />;
  }
  
  return <Component />;
}

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {/* Admin routes - always protected */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin">
        {() => <AdminRoute component={Dashboard} />}
      </Route>
      <Route path="/admin/events">
        {() => <AdminRoute component={EventsManager} />}
      </Route>
      <Route path="/admin/blog">
        {() => <AdminRoute component={BlogManager} />}
      </Route>
      <Route path="/admin/resources">
        {() => <AdminRoute component={ResourcesManager} />}
      </Route>
      <Route path="/admin/members">
        {() => <AdminRoute component={MembersManager} />}
      </Route>
      <Route path="/admin/newsletter">
        {() => <AdminRoute component={NewsletterManager} />}
      </Route>
      <Route path="/admin/content">
        {() => <AdminRoute component={PageContent} />}
      </Route>

      {/* Public routes */}
      {isLoading || !isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/about" component={About} />
          <Route path="/events" component={Events} />
          <Route path="/blog" component={Blog} />
          <Route path="/resources" component={Resources} />
          <Route path="/community" component={Community} />
          <Route path="/newsletter" component={Newsletter} />
        </>
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/events" component={Events} />
          <Route path="/blog" component={Blog} />
          <Route path="/resources" component={Resources} />
          <Route path="/community" component={Community} />
          <Route path="/newsletter" component={Newsletter} />
        </>
      )}
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
