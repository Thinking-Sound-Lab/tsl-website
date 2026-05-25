"use client";


interface PersonaCardProps {
  title: string;
  description: string;
  query: string;
  accent: string;
}

function PersonaCard({ title, description, query, accent }: PersonaCardProps) {
  return (
    <div className={`relative min-h-[260px] overflow-hidden p-6 border border-border/50 flex flex-col gap-4 ${accent}`}>
      <div className="brand-hairline absolute inset-x-0 top-0 h-0.5 opacity-70" />
      <div>
        <h3 className="text-lg text-foreground mb-2 font-medium tracking-tight">{title}</h3>
        <p className="text-sm text-muted-foreground text-balance leading-6">
          {description}
        </p>
      </div>

      <div className="mt-auto border border-border/70 bg-white/75 p-3">
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Search example
        </p>
        <p className="text-sm text-foreground">{query}</p>
      </div>
    </div>
  );
}

export function WhoIsInvookFor() {
  const personas = [
    {
      title: "Photographers",
      description: "Find the right shot by mood, object, place, or composition instead of scrolling through folders.",
      query: "editorial portrait, soft light, close crop",
      accent: "bg-[#96E7F9]/30",
    },
    {
      title: "Filmmakers",
      description: "Search dailies, references, and edits by scene details, camera language, or narrative moments.",
      query: "wide beach clip with golden hour movement",
      accent: "bg-[#92AEFF]/30",
    },
    {
      title: "Marketing teams",
      description: "Locate approved campaign assets and social clips without rebuilding the same asset library.",
      query: "approved product shot on white background",
      accent: "bg-[#FDEDBA]/55",
    },
    {
      title: "Creators",
      description: "Pull B-roll, thumbnails, and past footage with a sentence when ideas move faster than filenames.",
      query: "vertical clip, coffee shop, cozy morning",
      accent: "bg-[#FFBFF8]/35",
    },
    {
      title: "Archivists",
      description: "Turn large image and video collections into a discoverable index for research and retrieval.",
      query: "street footage from winter campaign",
      accent: "bg-[#FAF5A8]/45",
    },
    {
      title: "Designers",
      description: "Search visual references by style, palette, object, or environment without manually tagging moodboards.",
      query: "minimal interior, blue accent, natural light",
      accent: "bg-[#FFBD74]/35",
    },
  ];

  return (
    <section className="bg-background overflow-hidden">
        <div className="flex flex-col items-start max-w-2xl mb-10 pl-4 md:pl-6">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Use cases
          </p>
          <h2 className="text-3xl md:text-5xl text-foreground mb-4 tracking-tight">
            Built for visual teams with too much media to remember.
          </h2>
          <p className="text-lg text-muted-foreground tracking-tight text-balance">
            Invook helps teams recall the right asset by what it contains, not where it was saved.
          </p>
        </div>
        
        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {personas.map((persona, index) => (
            <PersonaCard
              key={index}
              title={persona.title}
              description={persona.description}
              query={persona.query}
              accent={persona.accent}
            />
          ))}
        </div>
    </section>
  );
}
