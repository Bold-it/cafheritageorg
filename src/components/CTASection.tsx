import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Link } from "react-router-dom";

const CTASection = () => {
  const ref = useScrollReveal();

  return (
    <section ref={ref} className="py-24 bg-warm-cream">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Join Us in Making a Difference
        </h2>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
          Your support helps us expand our reach, deepen our impact, and empower more communities across Ghana.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Button variant="gold" size="xl" asChild>
            <Link to="/donate">Support Our Cause</Link>
          </Button>
          <Button variant="outline" size="xl" asChild>
            <Link to="/contact">Get Involved</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
