import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, ExternalLink, Loader2 } from "lucide-react";
import AdminFormModal from "@/components/AdminFormModal";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

const partnerFields = [
  { name: "name", label: "Partner Name", type: "text" as const, required: true, placeholder: "UNICEF Ghana" },
  { name: "website_url", label: "Website URL", type: "text" as const, placeholder: "https://..." },
  { name: "logo_url", label: "Logo", type: "image" as const },
];

interface Partner { id: number; name: string; website_url?: string; logo_url?: string; order: number; }

const AdminPartners = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Partner | null>(null);

  useEffect(() => {
    fetchPartners();
  }, []);

  const fetchPartners = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("partners").select("*").order("order", { ascending: true });
    if (error) {
      toast.error("Failed to fetch partners: " + error.message);
    } else {
      setPartners(data || []);
    }
    setLoading(false);
  };

  const handleSave = async (values: Record<string, string>) => {
    const partnerData = {
      name: values.name,
      website_url: values.website_url,
      logo_url: values.logo_url,
      order: editing ? editing.order : partners.length + 1,
    };

    if (editing) {
      const { error } = await supabase.from("partners").update(partnerData).eq("id", editing.id);
      if (error) toast.error(error.message);
      else toast.success("Partner updated!");
    } else {
      const { error } = await supabase.from("partners").insert([partnerData]);
      if (error) toast.error(error.message);
      else toast.success("Partner added!");
    }
    fetchPartners();
    setEditing(null);
    setModalOpen(false);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Remove this partner?")) {
      const { error } = await supabase.from("partners").delete().eq("id", id);
      if (error) toast.error(error.message);
      else {
        toast.success("Partner removed");
        fetchPartners();
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-foreground">Partners</h1>
        <Button onClick={() => { setEditing(null); setModalOpen(true); }}><Plus className="w-4 h-4 mr-2" /> Add Partner</Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {partners.map((p) => (
            <div key={p.id} className="bg-card rounded-xl p-6 border border-border/50">
              <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center overflow-hidden mb-4 border border-border">
                {p.logo_url ? (
                  <img src={p.logo_url} alt={p.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-lg font-bold text-muted-foreground">{p.name[0]}</span>
                )}
              </div>
              <p className="font-semibold text-foreground">{p.name}</p>
              {p.website_url && (
                <a href={p.website_url} target="_blank" rel="noopener" className="text-xs text-primary flex items-center gap-1 mt-1 hover:underline">
                  <ExternalLink className="w-3 h-3" /> Website
                </a>
              )}
              <div className="flex gap-2 mt-4 pt-4 border-t border-border/50">
                <Button variant="ghost" size="sm" onClick={() => { setEditing(p); setModalOpen(true); }}><Edit className="w-3.5 h-3.5 mr-1" /> Edit</Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(p.id)}><Trash2 className="w-3.5 h-3.5 mr-1 text-destructive" /> Remove</Button>
              </div>
            </div>
          ))}
          {partners.length === 0 && <p className="text-center py-10 text-muted-foreground text-sm col-span-full">No partners found.</p>}
        </div>
      )}

      <AdminFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null); }}
        title={editing ? "Edit Partner" : "Add Partner"}
        fields={partnerFields}
        initialValues={editing ? { 
          name: editing.name, 
          website_url: editing.website_url || "", 
          logo_url: editing.logo_url || "" 
        } : {}}
        onSubmit={handleSave}
      />
    </div>
  );
};

export default AdminPartners;
