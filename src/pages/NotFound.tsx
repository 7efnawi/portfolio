import { Navbar } from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RoundedButton } from "@/components/motion/RoundedButton";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#1C1D20] text-white flex flex-col justify-between relative">
      <Navbar theme="dark" />

      <main className="editorial-container flex-1 flex flex-col items-center justify-center text-center py-36">
        <p className="micro-label text-white mb-4">Page not found</p>
        <h1 className="text-[clamp(5rem,16vw,13rem)] leading-none font-normal tracking-[-0.04em] mb-6">
          404
        </h1>
        <p className="max-w-md text-base text-white/65 mb-12">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <RoundedButton variant="round" theme="blue" to="/" label="Home">
          Back home
        </RoundedButton>
      </main>

      <SiteFooter compact />
    </div>
  );
};

export default NotFound;
