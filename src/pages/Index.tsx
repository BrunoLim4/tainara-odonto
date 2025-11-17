import { DentistHero } from "@/components/DentistHero";
import { DentistServices } from "@/components/DentistServices";
import { DentistAbout } from "@/components/DentistAbout";
import { DentistGallery } from "@/components/DentistGallery";

import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <main className="min-h-screen">
      <DentistHero />
      <DentistAbout />
      <DentistServices />
      <DentistGallery />
      <Footer />
      <WhatsAppButton 
        phoneNumber="5511999999999" 
        message="Olá! Gostaria de agendar uma consulta odontológica."
        variant="dentist"
      />
    </main>
  );
};

export default Index;
