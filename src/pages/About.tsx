import PublicLayout from "@/components/PublicLayout";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import heroHealth from "@/assets/hero-health.jpg";

const About = () => {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <img src={heroHealth} alt="About Heritage Africa" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-green-dark/70" />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">About Us</h1>
          <p className="mt-3 text-primary-foreground/80 text-lg">Our story, mission, and the people behind Heritage Africa</p>
        </div>
      </section>

      {/* Mission */}
      <section ref={ref1} className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-gold">Our Mission</p>
            <h2 className="mt-3 text-3xl font-bold text-foreground">Preserving Heritage, Empowering Futures</h2>
          </div>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <p>
              Heritage Africa was founded with a simple yet profound vision: to preserve Ghana's rich cultural heritage while empowering communities through health and education initiatives. We believe that a society's strength lies in its roots — the traditions, languages, and customs that give people their identity.
            </p>
            <p>
              Over the past decade, we have worked tirelessly across rural and urban communities in Ghana, partnering with local chiefs, district assemblies, and international organizations to deliver programs that create lasting impact.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section ref={ref2} className="py-24 bg-green-pale">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-display font-bold text-center text-foreground mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { title: "Community First", desc: "Every decision we make puts the community at the center." },
              { title: "Cultural Integrity", desc: "We honor and respect the traditions and identities of the people we serve." },
              { title: "Sustainable Impact", desc: "We build programs designed to last beyond our direct involvement." },
            ].map((v, i) => (
              <div key={i} className="bg-card rounded-xl p-8 shadow-sm border border-border/50 text-center">
                <h3 className="font-display font-semibold text-lg text-foreground mb-3">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default About;
