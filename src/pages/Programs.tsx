import { useState, useEffect } from "react";
import PublicLayout from "@/components/PublicLayout";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Program {
  id: number;
  title: string;
  description: string;
  image_url: string;
  category?: string;
}

const Programs = () => {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const ref = useScrollReveal();

  useEffect(() => {
    const fetchPrograms = async () => {
      const { data, error } = await supabase
        .from("programs")
        .select("*")
        .eq("status", "Active")
        .order("created_at", { ascending: true });

      if (!error && data) {
        setPrograms(data);
      }
      setLoading(false);
    };

    fetchPrograms();
  }, []);

  return (
    <PublicLayout>
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-green-dark">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070')] bg-cover bg-center opacity-30" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Our Programs</h1>
          <p className="mt-3 text-primary-foreground/80 text-lg max-w-2xl mx-auto">Sustainable impact through healthcare, education, and cultural preservation.</p>
        </div>
      </section>

      <section ref={ref} className="py-24 bg-background">
        <div className="container mx-auto px-6 space-y-24">
          {loading ? (
            <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 animate-spin text-gold" /></div>
          ) : programs.length > 0 ? (
            programs.map((prog, i) => (
              <div
                key={prog.id}
                id={prog.category?.toLowerCase().replace(/\s+/g, '-')}
                className={`flex flex-col lg:flex-row gap-12 items-center scroll-mt-32 ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4 border border-secondary/30">
                    {prog.category || "Impact Program"}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">{prog.title}</h2>
                  <p className="text-muted-foreground leading-relaxed text-lg mb-8">{prog.description}</p>
                  
                  <div className="flex flex-wrap gap-6 pt-4 border-t border-border/50">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gold" />
                      <span className="text-sm font-medium">Sustainable Impact</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gold" />
                      <span className="text-sm font-medium">Community Driven</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 w-full relative">
                  <div className="bg-muted rounded-2xl aspect-[16/9] lg:aspect-[4/3] overflow-hidden shadow-2xl relative z-10 border border-white/10">
                    {prog.image_url ? (
                      <img 
                        src={prog.image_url} 
                        alt={prog.title} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-green-pale/20 text-muted-foreground">No image available</div>
                    )}
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-full blur-3xl" />
                  <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted-foreground py-20">We are currently updating our programs. Check back soon!</p>
          )}
        </div>
      </section>
    </PublicLayout>
  );
};

export default Programs;
