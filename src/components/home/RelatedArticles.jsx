import React from 'react';

const ARTICLES = [
  {
    title: "As maiores traições da história do futebol",
    description: "De um rival clássico a outro, de um clube a outro, de uma cidade a outra na mesma metrópole, o torcedor tem memória e não esquece.",
    images: [
      "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=150&h=120&fit=crop",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=150&h=120&fit=crop",
    ],
  },
  {
    title: "Jogadores icônicos que representaram países nos quais não nasceram",
    description: "Muitos jogadores de futebol nasceram em um país, mas decidiram vestir a camisa de outro.",
    images: [
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=150&h=120&fit=crop",
      "https://images.unsplash.com/photo-1551958219-acbc62c85b7e?w=150&h=120&fit=crop",
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=150&h=120&fit=crop",
    ],
  },
  {
    title: "Os 30 estádios mais diferentes do mundo",
    description: "No meio de uma ilha ou flutuando sobre uma baía... a paixão pelo futebol não tem fronteiras.",
    images: [
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=150&h=120&fit=crop",
    ],
  },
  {
    title: "Os melhores técnicos estrangeiros do futebol brasileiro",
    description: "Assim como os jogadores, vários treinadores de fora deixaram sua marca no futebol nacional.",
    images: [
      "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=150&h=120&fit=crop",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=120&fit=crop",
    ],
  },
];

export default function RelatedArticles() {
  return (
    <section className="w-full border-t border-border/30 py-12 px-6 md:px-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-heading font-black text-2xl uppercase tracking-tight mb-2 pb-3 border-b-2 border-primary inline-block">
          Veja também
        </h2>

        <div className="mt-6 divide-y divide-border/20">
          {ARTICLES.map((article, i) => (
            <div
              key={i}
              className="flex items-start gap-4 py-5 cursor-pointer group"
            >
              {/* Images grid */}
              <div className="flex-shrink-0 flex gap-0.5 w-[200px] h-[120px] overflow-hidden">
                {article.images.slice(0, 3).map((img, j) => (
                  <img
                    key={j}
                    src={img}
                    alt=""
                    className="h-full object-cover group-hover:brightness-90 transition-all"
                    style={{ width: `${100 / Math.min(article.images.length, 3)}%` }}
                  />
                ))}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-bold text-base md:text-lg uppercase leading-tight group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground mt-2 leading-relaxed line-clamp-3">
                  {article.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}