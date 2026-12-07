import { useState } from 'react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PartnersStrip } from './components/PartnersStrip';
import { AdvantagesSection } from './components/AdvantagesSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { FaqSection } from './components/FaqSection';
import { TeamSection } from './components/TeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { NewsSection } from './components/NewsSection';
import { FooterSection } from './components/FooterSection';
import { ContactModal } from './components/ContactModal';
import { DetailModal } from './components/DetailModal';
import { type NewsArticle, type ProjectItem, type ServiceItem } from './data/tipicData';

type DetailState =
  | { type: 'project'; item: ProjectItem }
  | { type: 'article'; item: NewsArticle }
  | { type: 'service'; item: ServiceItem }
  | null;

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [defaultService, setDefaultService] = useState<string | undefined>(undefined);
  const [defaultAttention, setDefaultAttention] = useState<string | undefined>(undefined);
  const [activeDetail, setActiveDetail] = useState<DetailState>(null);

  const openContact = (service?: string, attention?: string) => {
    setDefaultService(service);
    setDefaultAttention(attention);
    setContactOpen(true);
  };

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#084681] flex flex-col overflow-x-clip">
      <ScrollProgressBar />
      <Navbar onOpenContact={() => openContact()} />

      <main className="flex-1">
        <HeroSection onExploreServices={scrollToServices} />
        <PartnersStrip />
        <AdvantagesSection onOpenContact={() => openContact()} />
        <AboutSection onOpenContact={() => openContact()} />
        <ServicesSection
          onInspectService={(service) =>
            setActiveDetail({ type: 'service', item: service })
          }
        />
        <ProjectsSection
          onInspectProject={(project) =>
            setActiveDetail({ type: 'project', item: project })
          }
        />
        <FaqSection />
        <TeamSection
          onContactMember={(memberName) => openContact(undefined, memberName)}
        />
        <TestimonialsSection />
        <NewsSection
          onSelectArticle={(article) =>
            setActiveDetail({ type: 'article', item: article })
          }
        />
      </main>

      <FooterSection onOpenContact={() => openContact()} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        defaultService={defaultService}
        defaultAttention={defaultAttention}
      />

      <DetailModal
        detail={activeDetail}
        onClose={() => setActiveDetail(null)}
        onContactForDetail={(title, isService) => {
          setActiveDetail(null);
          if (isService) {
            openContact(title);
          } else {
            openContact(undefined, `Regarding: ${title}`);
          }
        }}
      />
    </div>
  );
}
