import { useState } from "react";
import PublicLayout from "@/components/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { toast } from "sonner";
import { Building2, Check, Globe, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePaystackPayment } from "react-paystack";
import { supabase } from "@/lib/supabase";

const amounts = [
  { value: 50, label: "Seed" },
  { value: 250, label: "Growth" },
  { value: 500, label: "Impact" },
  { value: 1000, label: "Legacy" },
];

const Donate = () => {
  const ref = useScrollReveal();
  const [amount, setAmount] = useState<number>(250);
  const [customAmount, setCustomAmount] = useState("");
  const [form, setForm] = useState({ name: "", email: "", anonymous: false, message: "" });
  const [isProcessing, setIsProcessing] = useState(false);

  const effectiveAmount = customAmount ? parseFloat(customAmount) : amount;
  
  const config = {
    reference: (new Date()).getTime().toString(),
    email: form.email,
    amount: effectiveAmount * 100, // Paystack uses kobo/pesewas
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || "",
    currency: "GHS",
  };

  const initializePayment = usePaystackPayment(config);

  const onSuccess = async (reference: { reference: string; status: string; trans: string; transaction: string; message: string; redirecturl: string; }) => {
    setIsProcessing(true);
    toast.success("Payment Successful! Thank you for your support.");
    
    // Save to Supabase
    const { error } = await supabase.from("donations").insert([{
      donor_name: form.name,
      donor_email: form.email,
      amount: effectiveAmount,
      reference: reference.reference,
      status: "Success"
    }]);

    if (error) console.error("Error saving donation:", error);
    
    // Reset form
    setForm({ name: "", email: "", anonymous: false, message: "" });
    setCustomAmount("");
    setAmount(250);
    setIsProcessing(false);
  };

  const onClose = () => {
    setIsProcessing(false);
    toast.info("Transaction cancelled.");
  };

  const handlePaystack = () => {
    if (!form.email || !form.name) {
      toast.error("Please provide your name and email to proceed.");
      return;
    }
    if (effectiveAmount <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }
    
    setIsProcessing(true);
    initializePayment({ onSuccess, onClose });
  };

  return (
    <PublicLayout>
      {/* Hero Header */}
      <section className="relative h-[45vh] min-h-[350px] flex items-center justify-center bg-green-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070')] bg-cover bg-center" />
        <div className="relative text-center px-6 max-w-3xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-wider mb-6">
            Every Bit Counts
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground mb-4">Support Our Mission</h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl font-sans">
            Your generosity fuels our projects across Ghana. Together, we can preserve heritage and build a brighter future.
          </p>
        </div>
      </section>

      <section ref={ref} className="py-20 bg-background relative -mt-10 z-10">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Form */}
            <div className="lg:col-span-12">
              <Card className="border-none shadow-2xl shadow-green-dark/5 bg-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    
                    {/* Amount & Method Section */}
                    <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-border bg-warm-bg/30">
                      <h2 className="text-2xl font-display font-bold text-green-dark mb-8 flex items-center gap-2">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white text-sm">1</span>
                        Choose Amount
                      </h2>
                      
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {amounts.map((a) => (
                          <button
                            key={a.value}
                            onClick={() => { setAmount(a.value); setCustomAmount(""); }}
                            className={`p-4 rounded-xl text-left transition-all border-2 ${
                              amount === a.value && !customAmount
                                ? "border-primary bg-primary/5 shadow-sm"
                                : "border-transparent bg-white hover:border-primary/20"
                            }`}
                          >
                            <p className={`text-xs font-bold uppercase tracking-wide ${amount === a.value && !customAmount ? "text-primary" : "text-muted-foreground"}`}>
                              {a.label}
                            </p>
                            <p className="text-xl font-bold font-display mt-1">GH₵{a.value.toLocaleString()}</p>
                            {amount === a.value && !customAmount && <Check className="w-4 h-4 text-primary mt-2" />}
                          </button>
                        ))}
                      </div>

                      <div className="relative mb-8">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">GH₵</span>
                        <Input
                          type="number"
                          placeholder="Other Amount"
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setAmount(0);
                          }}
                          className="pl-14 h-14 rounded-xl border-2 focus-visible:ring-primary border-transparent bg-white shadow-sm"
                        />
                      </div>

                      <div className="space-y-4 pt-4 border-t border-border">
                        <div className="flex items-center gap-3 text-sm text-green-mid font-medium bg-green-pale p-3 rounded-lg">
                          <ShieldCheck className="w-5 h-5 text-primary" />
                          <span>Secure SSL Encrypted Transaction</span>
                        </div>
                        <p className="text-xs text-muted-foreground text-center">
                          Trusted by thousands of donors worldwide.
                        </p>
                      </div>
                    </div>

                    {/* Donor Info & Tabs Section */}
                    <div className="p-8 md:p-12">
                      <h2 className="text-2xl font-display font-bold text-green-dark mb-8 flex items-center gap-2">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white text-sm">2</span>
                        Payment Details
                      </h2>

                      <Tabs defaultValue="paystack" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 h-14 p-1 bg-muted/50 rounded-xl mb-8">
                          <TabsTrigger value="paystack" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                            <Globe className="w-4 h-4 mr-2" /> Pay Online
                          </TabsTrigger>
                          <TabsTrigger value="bank" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                            <Building2 className="w-4 h-4 mr-2" /> Bank / Cash
                          </TabsTrigger>
                        </TabsList>

                        <TabsContent value="paystack" className="space-y-6 animate-fade-in">
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-xs font-bold text-muted-foreground uppercase">Full Name</label>
                                <Input 
                                  placeholder="John Doe" 
                                  value={form.name}
                                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                                  className="bg-muted/30 border-none h-12"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-xs font-bold text-muted-foreground uppercase">Email</label>
                                <Input 
                                  type="email" 
                                  placeholder="john@example.com" 
                                  value={form.email}
                                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                                  className="bg-muted/30 border-none h-12"
                                />
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-xs font-bold text-muted-foreground uppercase">Message (Optional)</label>
                              <Textarea 
                                placeholder="Write a short note..." 
                                value={form.message}
                                onChange={(e) => setForm({ ...form, message: e.target.value })}
                                className="bg-muted/30 border-none resize-none"
                                rows={2}
                              />
                            </div>
                          </div>

                          <div className="p-4 bg-green-dark/5 rounded-xl space-y-3">
                            <p className="text-xs font-semibold text-green-dark flex items-center gap-2">
                              Powered by Paystack
                            </p>
                            <div className="flex flex-wrap gap-4 grayscale opacity-60">
                              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
                              <span className="text-[10px] font-bold text-muted-foreground px-1 border border-border rounded">MTN MoMo</span>
                              <span className="text-[10px] font-bold text-muted-foreground px-1 border border-border rounded">TELECEL</span>
                            </div>
                            <p className="text-[10px] text-muted-foreground leading-relaxed">
                              Pay securely with Card, Mobile Money, or Apple Pay. Your transaction is processed instantly.
                            </p>
                          </div>

                          <Button 
                            variant="gold" 
                            size="xl" 
                            className="w-full h-16 rounded-xl text-lg font-bold shadow-lg shadow-gold/20"
                            onClick={handlePaystack}
                            disabled={isProcessing}
                          >
                            {isProcessing ? "Processing..." : `Pay GH₵${effectiveAmount.toLocaleString()} Now`}
                          </Button>
                        </TabsContent>

                        <TabsContent value="bank" className="space-y-6 animate-fade-in">
                          <div className="p-6 bg-muted/30 rounded-2xl border border-dashed border-border space-y-6">
                            <div>
                              <h3 className="font-bold text-green-dark mb-3 flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-primary" /> GH Bank Details
                              </h3>
                              <div className="space-y-1 text-sm">
                                <p className="flex justify-between"><span className="text-muted-foreground">Bank:</span> <span className="font-semibold">GCB Bank Limited</span></p>
                                <p className="flex justify-between"><span className="text-muted-foreground">Account Name:</span> <span className="font-semibold text-right">Heritage Africa Foundation</span></p>
                                <p className="flex justify-between"><span className="text-muted-foreground">Account Number:</span> <span className="font-bold text-primary tracking-wider">1234567890</span></p>
                                <p className="flex justify-between"><span className="text-muted-foreground">Branch:</span> <span className="font-semibold text-right">Accra Main Branch</span></p>
                              </div>
                            </div>

                            <div className="pt-4 border-t border-border">
                              <h3 className="font-bold text-green-dark mb-3">Mobile Money Transfer</h3>
                              <p className="text-sm text-muted-foreground">
                                Transfer to <span className="font-bold text-foreground">024 123 4567</span> (MTN) 
                                or <span className="font-bold text-foreground">020 987 6543</span> (Telecel).
                              </p>
                              <p className="text-xs mt-2 italic">Use "DONATION" as reference.</p>
                            </div>
                          </div>
                          
                          <div className="text-center">
                            <p className="text-xs text-muted-foreground px-4">
                              After making a transfer, please email your receipt to <span className="font-semibold text-primary">donations@cafheritageorg.africa</span> so we can acknowledge your gift.
                            </p>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>

                  </div>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-muted/50 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
            <span className="font-display font-bold text-xl">GHANA NGO BOARD</span>
            <span className="font-display font-bold text-xl">AFRICA HERITAGE</span>
            <span className="font-display font-bold text-xl">UNESCO PARTNER</span>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default Donate;
