import { useState, useEffect } from "react";
import { FileText, Newspaper, DollarSign, MessageSquare, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

const AdminDashboard = () => {
  const [stats, setStats] = useState([
    { label: "Active Programs", value: "0", icon: FileText, change: "Fetching..." },
    { label: "Published Articles", value: "0", icon: Newspaper, change: "Fetching..." },
    { label: "Total Donations", value: "GH₵0", icon: DollarSign, change: "Live" },
    { label: "Unread Messages", value: "0", icon: MessageSquare, change: "Recent" },
  ]);
  const [recentDonations, setRecentDonations] = useState<{donor_name: string, amount: number, created_at: string}[]>([]);
  const [recentMessages, setRecentMessages] = useState<{name: string, subject?: string, message: string, status: string, created_at: string}[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      
      // 1. Programs Count
      const { count: programsCount } = await supabase.from("programs").select("*", { count: 'exact', head: true }).eq("status", "Active");
      
      // 2. News Count
      const { count: newsCount } = await supabase.from("news").select("*", { count: 'exact', head: true }).eq("status", "Published");
      
      // 3. Donations Total
      const { data: donations } = await supabase.from("donations").select("amount").eq("status", "Success");
      const totalDonations = donations?.reduce((sum, d) => sum + d.amount, 0) || 0;
      
      // 4. Messages Count
      const { count: messagesCount } = await supabase.from("contacts").select("*", { count: 'exact', head: true }).eq("status", "New");

      // 5. Recent Activity
      const { data: recDon } = await supabase.from("donations").select("*").order("created_at", { ascending: false }).limit(3);
      const { data: recMsg } = await supabase.from("contacts").select("*").order("created_at", { ascending: false }).limit(3);

      setStats([
        { label: "Active Programs", value: (programsCount || 0).toString(), icon: FileText, change: "Across Ghana" },
        { label: "Published Articles", value: (newsCount || 0).toString(), icon: Newspaper, change: "Latest updates" },
        { label: "Total Donations", value: `GH₵${totalDonations.toLocaleString()}`, icon: DollarSign, change: "From supporters" },
        { label: "New Messages", value: (messagesCount || 0).toString(), icon: MessageSquare, change: "Pending review" },
      ]);

      setRecentDonations(recDon || []);
      setRecentMessages(recMsg || []);
      setLoading(false);
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Welcome back, Admin</h1>
        <p className="text-muted-foreground mt-1">Here's an overview of Heritage Africa's platform.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-card rounded-xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-display font-bold text-foreground mt-1">{stat.value}</p>
                <p className="text-xs text-primary mt-2 uppercase font-bold tracking-wider">{stat.change}</p>
              </div>
              <div className="w-12 h-12 bg-secondary/30 rounded-xl flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl p-6 border border-border/50">
          <h3 className="font-display font-semibold text-foreground mb-4">Recent Donations</h3>
          <div className="space-y-3">
            {recentDonations.map((d, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-foreground">{d.donor_name}</p>
                  <p className="text-[10px] text-muted-foreground uppercase">{new Date(d.created_at).toLocaleDateString()} · Paystack</p>
                </div>
                <span className="text-sm font-bold text-green-dark">GH₵{d.amount.toLocaleString()}</span>
              </div>
            ))}
            {recentDonations.length === 0 && <p className="text-sm text-muted-foreground py-4">No donations yet.</p>}
          </div>
        </div>
        <div className="bg-card rounded-xl p-6 border border-border/50">
          <h3 className="font-display font-semibold text-foreground mb-4">Recent Messages</h3>
          <div className="space-y-3">
            {recentMessages.map((m, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                <div className="flex items-center gap-3">
                  {m.status === 'New' && <span className="w-2 h-2 rounded-full bg-gold shrink-0" />}
                  <div>
                    <p className={`text-sm ${m.status === 'New' ? "font-bold text-foreground" : "text-muted-foreground"}`}>{m.name}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-[200px]">{m.subject || m.message}</p>
                  </div>
                </div>
                <span className="text-[10px] text-muted-foreground uppercase">{new Date(m.created_at).toLocaleDateString()}</span>
              </div>
            ))}
            {recentMessages.length === 0 && <p className="text-sm text-muted-foreground py-4">No messages yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
