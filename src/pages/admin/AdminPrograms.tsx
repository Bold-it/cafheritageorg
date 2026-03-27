import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2, Loader2 } from "lucide-react";
import AdminFormModal from "@/components/AdminFormModal";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

const programFields = [
  { name: "title", label: "Program Title", type: "text" as const, required: true, placeholder: "e.g. Health & Wellness" },
  { name: "category", label: "Category", type: "text" as const, placeholder: "e.g. Healthcare" },
  { name: "description", label: "Description", type: "textarea" as const, required: true, placeholder: "Describe the program..." },
  { name: "image_url", label: "Cover Image", type: "image" as const },
  { name: "status", label: "Status", type: "select" as const, required: true, options: [{ label: "Active", value: "Active" }, { label: "Inactive", value: "Inactive" }] },
];

interface Program { 
  id: number; 
  title: string; 
  category?: string;
  status: string; 
  description?: string; 
  image_url?: string;
  target_amount?: number;
  current_amount?: number;
}

const AdminPrograms = () => {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Program | null>(null);

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("programs").select("*").order("created_at", { ascending: false });
    if (error) {
      toast.error("Failed to fetch programs: " + error.message);
    } else {
      setPrograms(data || []);
    }
    setLoading(false);
  };

  const filtered = programs.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  const handleSave = async (values: Record<string, string>) => {
    const programData = {
      title: values.title,
      category: values.category,
      description: values.description,
      image_url: values.image_url,
      status: values.status || "Active",
    };

    if (editing) {
      const { error } = await supabase.from("programs").update(programData).eq("id", editing.id);
      if (error) toast.error(error.message);
      else toast.success("Program updated!");
    } else {
      const { error } = await supabase.from("programs").insert([programData]);
      if (error) toast.error(error.message);
      else toast.success("Program created!");
    }
    fetchPrograms();
    setEditing(null);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this program?")) {
      const { error } = await supabase.from("programs").delete().eq("id", id);
      if (error) toast.error(error.message);
      else {
        toast.success("Program deleted!");
        fetchPrograms();
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-foreground">Programs</h1>
        <Button onClick={() => { setEditing(null); setModalOpen(true); }}><Plus className="w-4 h-4 mr-2" /> Add Program</Button>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search programs..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {loading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : (
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Title</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Category</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      {p.image_url && <img src={p.image_url} alt="" className="w-8 h-8 rounded object-cover" />}
                      <span className="font-medium text-foreground">{p.title}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{p.category || "N/A"}</td>
                  <td className="py-3 px-4"><span className="px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-primary">{p.status}</span></td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <Button variant="ghost" size="icon" onClick={() => { setEditing(p); setModalOpen(true); }}><Edit className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(p.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-10 text-muted-foreground">No programs found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <AdminFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null); }}
        title={editing ? "Edit Program" : "Add Program"}
        fields={programFields}
        initialValues={editing ? { 
          title: editing.title, 
          category: editing.category || "",
          status: editing.status, 
          description: editing.description || "",
          image_url: editing.image_url || ""
        } : {}}
        onSubmit={handleSave}
      />
    </div>
  );
};

export default AdminPrograms;
