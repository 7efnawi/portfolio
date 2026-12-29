import { Navbar } from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { HomeWork } from "@/components/home/HomeWork";
import { HomeGallery } from "@/components/home/HomeGallery";
import { CurvedFooterDivider } from "@/components/motion/CurvedFooterDivider";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white text-[#1C1D20] relative">
      <Navbar theme="dark" />
      <main>
        <HomeHero />
        <HomeIntro />
        <HomeWork />
        <HomeGallery />
      </main>
      <CurvedFooterDivider bgColor="#FFFFFF" footerBgColor="#1C1D20" />
      <SiteFooter />
    </div>
  );
};

export default HomePage;
