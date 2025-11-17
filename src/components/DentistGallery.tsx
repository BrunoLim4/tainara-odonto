import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Smile } from "lucide-react";

const beforeAfter = [
  { id: 1, title: "Reabilitação com Implantes" },
  { id: 2, title: "Lentes de Contato Dental" },
  { id: 3, title: "Ortodontia Invisível" },
  { id: 4, title: "Clareamento Dental" },
  { id: 5, title: "Facetas de Porcelana" },
  { id: 6, title: "Design de Sorriso" }
];

export const DentistGallery = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <Badge variant="outline" className="mb-4 border-secondary text-secondary">
              Resultados Reais
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Antes & Depois
            </h2>
            <p className="text-xl text-muted-foreground">
              Transformações que falam por si
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {beforeAfter.map((item, index) => (
              <Card 
                key={item.id}
                className="overflow-hidden hover-lift cursor-pointer group animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square bg-gradient-to-br from-secondary/10 to-primary/10 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-dentist opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  <Smile className="w-16 h-16 text-secondary/30" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-center group-hover:text-secondary transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
