import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Heart, Award, Star } from "lucide-react";
import dentistImage from "@/assets/tainaraPreta.jpg";

export const DentistHero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-secondary/10 via-background to-primary/5">
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="animate-fade-up order-2 md:order-1">
              <Badge variant="outline" className="mb-4 border-secondary text-secondary">
                <Award className="w-3 h-3 mr-1" />
                Clínica Geral
              </Badge>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Dra. Tainara Dutra
                <span className="block text-gradient-dentist mt-2">Odontologia</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Transformando vidas através de sorrisos saudáveis e radiantes. 
                Com mais de 4 anos de experiência.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <Button 
                  onClick={scrollToContact}
                  size="lg" 
                  className="bg-gradient-dentist text-white font-semibold shadow-elegant hover:shadow-gold transition-all duration-300 hover:scale-105"
                >
                  Agendar Consulta
                  <Heart className="ml-2 h-5 w-5" />
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-secondary hover:bg-secondary hover:text-white transition-all duration-300"
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Ver Especialidades
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                {[
                  { number: "4+", label: "Anos de Experiência" },
                  { number: "100+", label: "Sorrisos Transformados" },
                  { number: "5.0", label: "Avaliação dos Pacientes" }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-gradient-dentist mb-1">
                      {stat.number}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative animate-scale-in order-1 md:order-2">
              <div className="absolute -inset-4 bg-gradient-dentist rounded-3xl opacity-20 blur-2xl"></div>
              <img 
                src={dentistImage} 
                alt="Dra. Tainara Dutra - Cirurgiã-Dentista" 
                className="relative rounded-3xl shadow-elegant h-100 w-90 object-cover mx-auto"
              />
                              
              {/* Floating Badges */}
              <div className="absolute bottom-6 left-6 right-6 flex gap-2 flex-wrap">
                <Badge className="bg-secondary text-white shadow-lg">
                  <Award className="w-3 h-3 mr-1" />
                  CRO 23194
                </Badge>
                <Badge className="bg-primary text-white shadow-lg">
                  <Star className="w-3 h-3 mr-1" />
                 Clínica Geral
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
