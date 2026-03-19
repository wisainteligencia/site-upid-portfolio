import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo-upid.png";

const FooterSection = () => {
  return (
    <footer className="border-t border-border bg-upid-navy-deep py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <img src={logo} alt="UP iD" className="h-10 mb-4" />
            <p className="text-sm text-muted-foreground font-body leading-relaxed">
              UP iD – UP Inteligência Digital
              <br />
              Gestão da Jornada de Compras e Growth Marketing
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-foreground mb-4">Contato</h4>
            <div className="space-y-3 text-sm text-muted-foreground font-body">
              <a href="tel:+5532984941759" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary" />
                (32) 98494-1759
              </a>
              <a href="mailto:comercial@upid.tec.br" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 text-primary" />
                comercial@upid.tec.br
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                São João del Rei/MG — Atendimento Nacional
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-bold text-foreground mb-4">Links Rápidos</h4>
            <div className="space-y-2 text-sm text-muted-foreground font-body">
              <a href="#portfolio" className="block hover:text-primary transition-colors">Portfólio Completo</a>
              <a href="#metodologia" className="block hover:text-primary transition-colors">Metodologia</a>
              <a href="#contato" className="block hover:text-primary transition-colors">Contato</a>
              <a href="#" className="block hover:text-primary transition-colors">Política de Privacidade</a>
              <a href="#" className="block hover:text-primary transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()} UP iD. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
