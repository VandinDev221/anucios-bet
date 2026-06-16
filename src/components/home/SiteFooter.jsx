import React from 'react';

export default function SiteFooter() {
  return (
    <footer className="relative w-full border-t border-border/30 bg-background">
      {/* Decorative line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-primary flex items-center justify-center">
                <span className="font-heading font-black text-sm text-primary-foreground">F</span>
              </div>
              <span className="font-heading font-bold text-sm uppercase tracking-[0.15em]">
                Futebol Lendas
              </span>
            </div>
            <p className="font-body text-sm text-muted-foreground max-w-sm leading-relaxed">
              Os maiores craques estrangeiros que fizeram história no futebol brasileiro. 
              Um tributo aos ídolos que cruzaram fronteiras para brilhar.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] tracking-widest text-primary uppercase mb-2">Links</span>
            <a href="#player-1" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">
              Ranking Completo
            </a>
            <a href="#player-1" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">
              Top 10
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-mono text-[10px] text-muted-foreground/50 tracking-widest uppercase">
            © {new Date().getFullYear()} Futebol Lendas. Todos os direitos reservados.
          </span>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-[10px] text-accent tracking-widest uppercase">
              Live
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}