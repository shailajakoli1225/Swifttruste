import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import WebDevelopment from "./pages/WebDevelopment";
import LogoDesign from "./pages/LogoDesign";
import AIAgents from "./pages/AIAgents";
import FullstackDevelopment from "./pages/FullstackDevelopment";
import CyberSecurity from "./pages/CyberSecurity";
import SEO from "./pages/SEO";
import DigitalMarketing from "./pages/DigitalMarketing";
import Training from "./pages/Training";
import Internships from "./pages/Internships";
import Loading from "./components/Loading";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Loading />
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/web-development" element={<WebDevelopment />} />
          <Route path="/logo-design" element={<LogoDesign />} />
          <Route path="/ai-agents" element={<AIAgents />} />
          <Route path="/fullstack-development" element={<FullstackDevelopment />} />
          <Route path="/cyber-security" element={<CyberSecurity />} />
          <Route path="/seo" element={<SEO />} />
          <Route path="/digital-marketing" element={<DigitalMarketing />} />
          <Route path="/training" element={<Training />} />
          <Route path="/internships" element={<Internships />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
