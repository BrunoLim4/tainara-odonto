import { Instagram, Linkedin, Facebook, Phone, Mail, MapPin, Clock } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Dra. Tainara Dutra - Odontologia</h3>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/dratainaradutra?igsh=ZjZrNWx1ZGdzdmlr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 hover:bg-primary rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#services" className="hover:text-primary transition-colors">Serviços</a></li>
              <li><a href="#portfolio" className="hover:text-primary transition-colors">Portfólio</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contato</a></li>
              <li><a href="/dentist-portfolio" className="hover:text-secondary transition-colors">Odontologia</a></li>
            </ul>
          </div>

          {/* Contact Info - Fale Conosco */}
          <div>
            <h4 className="font-semibold mb-4">Fale Comigo!</h4>
            <ul className="space-y-3 text-background/70">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <span className="text-sm">(77) 81676771 </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <span className="text-sm">Vitória da Conquista, Ba - Brasil</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <span className="text-sm">Seg-Sex: 8h às 18h</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/10 text-center text-background/70 text-sm">
          <p>© {currentYear} Tainara Dutra - Odontologia. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
