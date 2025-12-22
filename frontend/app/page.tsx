import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { AboutSection } from '@/components/AboutSection';
import { ChumaSection } from '@/components/ChumaSection';
import { PrinciplesSection } from '@/components/PrinciplesSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ChumaSection />
        <PrinciplesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
