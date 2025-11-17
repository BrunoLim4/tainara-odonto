import clinicImage from "@/assets/dental-clinic.jpg";

export const DentistAbout = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <img 
                src={clinicImage} 
                alt="Clínica Odontológica Dra. Tainara Dutra" 
                className="rounded-2xl shadow-elegant"
              />
            </div>
            <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-4xl font-bold mb-6">
                Sobre a <span className="text-gradient-dentist">Dentista</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Cirurgiã-dentista formada pela Universidade FAINOR (Ba).
                Atualização constante em técnicas e tecnologias de ponta para oferecer o melhor tratamento aos pacientes.
              </p>
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
