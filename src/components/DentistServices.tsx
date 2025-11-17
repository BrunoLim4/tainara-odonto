import { Card } from "./ui/card";
import { Smile, Sparkles, Star, Heart, Award, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: Smile,
    title: "Implantes Dentários",
    description: "Restauração completa e duradoura com tecnologia de ponta para devolver seu sorriso natural.",
    features: ["Implante unitário", "Prótese total", "Carga imediata"]
  },
  {
    icon: Star,
    title: "Ortodontia",
    description: "Alinhamento dental com aparelhos fixos ou alinhadores invisíveis para um sorriso perfeito.",
    features: ["Aparelho fixo", "Invisível", "Autoligado"]
  },
  {
    icon: Award,
    title: "Odontologia Geral",
    description: "Tratamentos preventivos e curativos para manter sua saúde bucal em dia.",
    features: ["Limpeza", "Restaurações", "Canal"]
  },
  {
    icon: Zap,
    title: "Emergências",
    description: "Atendimento rápido para urgências odontológicas com horário flexível.",
    features: ["Dor de dente", "Trauma", "Pronto atendimento"]
  }
];

export const DentistServices = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setVisibleCards(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.1 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Especialidades <span className="text-gradient-dentist">Odontológicas</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tratamentos completos e personalizados para o seu sorriso perfeito
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isVisible = visibleCards.includes(index);
            
            return (
              <div
                key={index}
                ref={(el) => cardsRef.current[index] = el}
                data-index={index}
                className={`transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <Card className="p-8 h-full hover-lift bg-card border-secondary/20 group cursor-pointer">
                  <div className="w-14 h-14 bg-gradient-dentist rounded-xl flex items-center justify-center mb-6 group-hover:shadow-glow transition-all duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-secondary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
