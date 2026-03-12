import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TeaserCards from "@/components/TeaserCards";
import Footer from "@/components/Footer";
import AppLayout from "@/components/AppLayout";
import { SidebarTrigger } from "@/components/ui/sidebar";

const Index = () => {
  return (
    <AppLayout>
      <div className="min-h-screen bg-background">
        <Header leftContent={<SidebarTrigger />} />
        <main>
          <HeroSection />
          <TeaserCards />
        </main>
        <Footer />
      </div>
    </AppLayout>
  );
};

export default Index;

