import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import QuranIndex from "./pages/QuranIndex";
import SurahDetail from "./pages/SurahDetail";
import HadithIndex from "./pages/HadithIndex";
import HadithBook from "./pages/HadithBook";
import Tafsir from "./pages/Tafsir";
import Articles from "./pages/Articles";
import Fatwa from "./pages/Fatwa";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/quran" element={<QuranIndex />} />
              <Route path="/quran/:id" element={<SurahDetail />} />
              <Route path="/hadith" element={<HadithIndex />} />
              <Route path="/hadith/:bookId" element={<HadithBook />} />
              <Route path="/tafsir" element={<Tafsir />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/fatwa" element={<Fatwa />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/login" element={<Auth />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
