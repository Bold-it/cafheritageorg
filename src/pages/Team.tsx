import { useState, useEffect } from "react";
import PublicLayout from "@/components/PublicLayout";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Member {
  id: number;
  name: string;
  role: string;
  image_url?: string;
  bio?: string;
}

interface Partner {
  id: number;
  name: string;
  logo_url?: string;
  website_url?: string;
  description?: string;
}

const Team = () => {
  const [team, setTeam] = useState<Member[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const { data: teamData } = await supabase.from("team").select("*").order("order", { ascending: true });
      const { data: partnerData } = await supabase.from("partners").select("*").order("order", { ascending: true });
      
      setTeam(teamData || []);
      setPartners(partnerData || []);
      setLoading(false);
    };

    fetchData();
  }, []);

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=2070" 
          alt="Our Team" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-green-dark/70" />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Our Team & Partners</h1>
          <p className="mt-3 text-primary-foreground/80 text-lg">The people and organizations driving our mission forward</p>
        </div>
      </section>

      {loading ? (
        <div className="flex justify-center py-24"><Loader2 className="w-10 h-10 animate-spin text-gold" /></div>
      ) : (
        <>
          {/* Team Section */}
          <section ref={ref1} className="py-24 bg-background">
            <div className="container mx-auto px-6">
              <div className="text-center mb-16">
                <p className="text-sm font-semibold tracking-widest uppercase text-gold">Leadership</p>
                <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">Meet Our Team</h2>
                <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                  Dedicated professionals committed to preserving Ghana's heritage and empowering its future generations.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-12">
                {team.map((member) => (
                  <div key={member.id} className="group text-center">
                    <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-secondary shadow-lg group-hover:scale-105 transition-transform duration-500">
                      {member.image_url ? (
                        <img src={member.image_url} alt={member.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-green-pale/20 flex items-center justify-center text-3xl font-bold text-primary">
                          {member.name[0]}
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-display font-bold text-foreground">{member.name}</h3>
                    <p className="text-primary font-medium mb-4">{member.role}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                  </div>
                ))}
                {team.length === 0 && <p className="text-center py-10 text-muted-foreground col-span-full italic">Team spotlight coming soon...</p>}
              </div>
            </div>
          </section>

          {/* Partners Section */}
          <section id="partners" ref={ref2} className="py-24 bg-green-pale scroll-mt-32">
            <div className="container mx-auto px-6">
              <div className="text-center mb-16">
                <p className="text-sm font-semibold tracking-widest uppercase text-gold">Collaboration</p>
                <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">Our Partners</h2>
                <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                  We are proud to work alongside global and local organizations to scale our impact across Ghana.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {partners.map((partner) => (
                  <a 
                    key={partner.id} 
                    href={partner.website_url || "#"} 
                    target={partner.website_url ? "_blank" : undefined}
                    rel={partner.website_url ? "noopener" : undefined}
                    className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
                  >
                    <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center overflow-hidden mb-6 border border-border/10">
                      {partner.logo_url ? (
                        <img src={partner.logo_url} alt={partner.name} className="w-full h-full object-cover opacity-80" />
                      ) : (
                        <span className="text-xl font-bold text-muted-foreground">{partner.name[0]}</span>
                      )}
                    </div>
                    <h3 className="text-lg font-display font-bold text-foreground mb-3">{partner.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{partner.description || "Partner organization."}</p>
                  </a>
                ))}
                {partners.length === 0 && <p className="text-center py-10 text-muted-foreground col-span-full italic">Our partners are currently being updated.</p>}
              </div>
            </div>
          </section>
        </>
      )}
    </PublicLayout>
  );
};

export default Team;
