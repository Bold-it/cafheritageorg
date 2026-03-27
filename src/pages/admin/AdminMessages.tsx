import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Loader2, MessageSquare, Mail, Calendar, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Inquiry {
  id: number;
  created_at: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
}

const AdminMessages = () => {
  const [messages, setMessages] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("contacts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to fetch messages: " + error.message);
    } else {
      setMessages(data || []);
    }
    setLoading(false);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this message?")) {
      const { error } = await supabase.from("contacts").delete().eq("id", id);
      if (error) toast.error(error.message);
      else {
        toast.success("Message deleted");
        fetchMessages();
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-foreground">Visitor Inquiries</h1>
        <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          {messages.length} Total Messages
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : (
        <div className="grid gap-4">
          {messages.map((m) => (
            <div key={m.id} className="bg-card rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{m.name}</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Mail className="w-3 h-3" /> {m.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {new Date(m.created_at).toLocaleDateString()}
                  </span>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(m.id)} className="text-destructive h-8 w-8 hover:bg-destructive/10">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="bg-muted/30 rounded-lg p-4 ml-14">
                <p className="text-xs font-bold uppercase text-primary mb-2 tracking-wide">{m.subject || "No Subject"}</p>
                <p className="text-sm text-foreground/80 leading-relaxed italic border-l-2 border-primary/20 pl-4">
                  "{m.message}"
                </p>
              </div>
            </div>
          ))}
          {messages.length === 0 && (
            <div className="text-center py-20 bg-muted/20 rounded-2xl border border-dashed border-border text-muted-foreground">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>No messages received yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminMessages;
