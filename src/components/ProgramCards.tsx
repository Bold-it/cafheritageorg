import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { supabase } from "@/lib/supabase";
import { Loader2 } from "lucide-react";

interface Program {
  id: number;
  title: string;
  category: string;
  description: string;
  image_url: string;
  current_amount: number;
  target_amount: number;
}

const ProgramCards = () => {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const ref = useScrollReveal();

  useEffect(() => {
    const fetchPrograms = async () => {
      const { data, error } = await supabase
        .from("programs")
        .select("*")
        .eq("status", "Active")
        .limit(3);

      if (!error && data) {
        setPrograms(data);
      }
      setLoading(false);
    };

    fetchPrograms();
  }, []);

  if (loading) {
    return (
      <section className="py-24 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </section>
    );
  }

  if (programs.length === 0) return null;

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-gold">What We Do</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">Our Core Programs</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Heritage Africa focuses on three interconnected pillars to create lasting, sustainable change across Ghana.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((prog, i) => (
            <div
              key={prog.id}
              className="group bg-card rounded-xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-border/50"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="relative w-full h-48 mb-6 overflow-hidden rounded-xl group-hover:scale-[1.02] transition-transform duration-500">
                <img src={prog.image_url} alt={prog.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">{prog.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-3">{prog.description}</p>
              <Button variant="link" className="p-0 h-auto text-primary font-semibold" asChild>
                <a href="/programs">Learn More →</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramCards;
