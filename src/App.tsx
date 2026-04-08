import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import Training from "./pages/Training";
import TrainingDetail from "./pages/TrainingDetail";
import Consultancy from "./pages/Consultancy";
import ConsultancyDetail from "./pages/ConsultancyDetail";
import ITServices from "./pages/ITServices";
import ITServicesDetail from "./pages/ITServicesDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ITTraining from "./pages/ITTraining";
import ITServicesPage from "./pages/ITServicesPage";
import NotFound from "./pages/NotFound";
import MediaHub from "./pages/MediaHub";
import MediaHubServices from "./pages/MediaHubServices";
import MediaHubTraining from "./pages/MediaHubTraining";
import MediaTrainingDetail from "./pages/MediaTrainingDetail";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/training" element={<Training />} />
            <Route path="/training/:id" element={<TrainingDetail />} />
            <Route path="/engineering-consultancy" element={<Consultancy />} />
            <Route path="/engineering-consultancy/:id" element={<ConsultancyDetail />} />
            <Route path="/it-services" element={<ITServices />} />
            <Route path="/it-services/:id" element={<ITServicesDetail />} />
            <Route path="/it-training" element={<ITTraining />} />
            <Route path="/it-services-detail" element={<ITServicesPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/media-hub" element={<MediaHub />} />
            <Route path="/media-hub-services" element={<MediaHubServices />} />
            <Route path="/media-hub-training" element={<MediaHubTraining />} />
            <Route path="/media-hub-training/:id" element={<MediaTrainingDetail />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
