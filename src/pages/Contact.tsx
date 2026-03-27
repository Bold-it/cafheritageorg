import PublicLayout from "@/components/PublicLayout";
import ContactSection from "@/components/ContactSection";

const Contact = () => (
  <PublicLayout>
    <section className="relative h-[30vh] min-h-[200px] flex items-center justify-center bg-green-dark">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Contact Us</h1>
        <p className="mt-3 text-primary-foreground/80 text-lg">We'd love to hear from you</p>
      </div>
    </section>
    <ContactSection />
  </PublicLayout>
);

export default Contact;
