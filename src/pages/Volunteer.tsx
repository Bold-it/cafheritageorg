import { useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { CheckCircle } from "lucide-react";

const skillOptions = ["Healthcare", "Teaching", "Community Outreach", "IT & Technology", "Administration", "Fundraising", "Event Planning", "Other"];

const Volunteer = () => {
  const ref = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    skills: [] as string[],
    availability: "",
    motivation: "",
  });

  const toggleSkill = (skill: string) => {
    setForm((f) => ({
      ...f,
      skills: f.skills.includes(skill) ? f.skills.filter((s) => s !== skill) : [...f.skills, skill],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: persist to database
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <PublicLayout>
        <section className="py-32 text-center">
          <div className="container mx-auto px-6 max-w-lg">
            <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
            <h1 className="text-3xl font-display font-bold text-foreground">Application Received!</h1>
            <p className="mt-4 text-muted-foreground text-lg">
              Thank you for your interest in volunteering with Heritage Africa. Our team will review your application and get in touch soon.
            </p>
            <Button variant="gold" className="mt-8" asChild>
              <a href="/">Back to Home</a>
            </Button>
          </div>
        </section>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-green-dark py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground leading-[1.1]">
            Volunteer With Us
          </h1>
          <p className="mt-4 text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Join our community of changemakers and help transform lives across Ghana.
          </p>
        </div>
      </section>

      <section ref={ref} className="py-20 bg-background">
        <div className="container mx-auto px-6 max-w-2xl">
          <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 md:p-10 rounded-2xl border border-border/50 shadow-sm">
            <h2 className="text-2xl font-display font-bold text-foreground">Volunteer Application</h2>
            <p className="text-muted-foreground text-sm">Fill in your details below. An admin will review and respond to your application.</p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Full Name *</label>
                <Input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Kwame Asante" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email *</label>
                <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="kwame@email.com" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Phone</label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+233 24 000 0000" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Location / Region</label>
                <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Accra, Greater Accra" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Areas of Interest *</label>
              <div className="flex flex-wrap gap-2">
                {skillOptions.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors active:scale-95 ${
                      form.skills.includes(skill)
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-muted-foreground border-border hover:border-primary/50"
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Availability</label>
              <Input value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} placeholder="e.g. Weekends, Full-time, 3 months" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Why do you want to volunteer? *</label>
              <Textarea required rows={4} value={form.motivation} onChange={(e) => setForm({ ...form, motivation: e.target.value })} placeholder="Tell us about your motivation..." />
            </div>

            <Button type="submit" variant="gold" size="xl" className="w-full">
              Submit Application
            </Button>
          </form>
        </div>
      </section>
    </PublicLayout>
  );
};

export default Volunteer;
