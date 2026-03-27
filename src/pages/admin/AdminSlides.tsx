import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Loader2 } from "lucide-react";
import AdminFormModal from "@/components/AdminFormModal";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

const slideFields = [
  { name: "title", label: "Headline", type: "text" as const, required: true, placeholder: "Slide headline" },
  { name: "subtitle", label: "Subtitle", type: "textarea" as const, placeholder: "Short description" },
  { name: "image_url", label: "Background Image", type: "image" as const, required: true },
  { name: "link", label: "CTA Link", type: "text" as const, placeholder: "e.g. /programs or https://..." },
  { name: "status", label: "Status", type: "select" as const, options: [{ label: "Active", value: "Active" }, { label: "Inactive", value: "Inactive" }] },
];

interface Slide { id: number; title: string; subtitle?: string; image_url?: string; link?: string; status: string; order: number; }

const AdminSlides = () => {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Slide | null>(null);

  useEffect(() => {
    fetchSlides();
  }, []);

  const fetchSlides = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("slides").select("*").order("order", { ascending: true });
    if (error) {
      toast.error("Failed to fetch slides: " + error.message);
    } else {
      setSlides(data || []);
    }
    setLoading(false);
  };

  const handleSave = async (values: Record<string, string>) => {
    const slideData = {
      title: values.title,
      subtitle: values.subtitle,
      image_url: values.image_url,
      link: values.link,
      status: values.status || "Active",
      order: editing ? editing.order : slides.length + 1,
    };

    if (editing) {
      const { error } = await supabase.from("slides").update(slideData).eq("id", editing.id);
      if (error) toast.error(error.message);
      else toast.success("Slide updated!");
    } else {
      const { error } = await supabase.from("slides").insert([slideData]);
      if (error) toast.error(error.message);
      else toast.success("Slide created!");
    }
    fetchSlides();
    setEditing(null);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this slide?")) {
      const { error } = await supabase.from("slides").delete().eq("id", id);
      if (error) toast.error(error.message);
      else {
        toast.success("Slide deleted!");
        fetchSlides();
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-foreground">Hero Slides</h1>
        <Button onClick={() => { setEditing(null); setModalOpen(true); }}><Plus className="w-4 h-4 mr-2" /> Add Slide</Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : (
        <div className="space-y-3">
          {slides.map((s) => (
            <div key={s.id} className="bg-card rounded-xl p-5 border border-border/50 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-sm font-bold text-muted-foreground">{s.order}</span>
                <div className="flex items-center gap-3">
                  {s.image_url && <img src={s.image_url} alt="" className="w-12 h-12 rounded object-cover border border-border" />}
                  <div>
                    <p className="font-medium text-foreground">{s.title}</p>
                    <p className="text-xs text-muted-foreground">{s.status}</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => { setEditing(s); setModalOpen(true); }}><Edit className="w-4 h-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(s.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
              </div>
            </div>
          ))}
          {slides.length === 0 && <p className="text-center py-10 text-muted-foreground text-sm">No slides found. Create your first one!</p>}
        </div>
      )}

      <AdminFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null); }}
        title={editing ? "Edit Slide" : "Add Slide"}
        fields={slideFields}
        initialValues={editing ? { 
          title: editing.title, 
          subtitle: editing.subtitle || "", 
          image_url: editing.image_url || "", 
          link: editing.link || "", 
          status: editing.status 
        } : {}}
        onSubmit={handleSave}
      />
    </div>
  );
};

export default AdminSlides;
