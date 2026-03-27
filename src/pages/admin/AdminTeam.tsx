import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Loader2 } from "lucide-react";
import AdminFormModal from "@/components/AdminFormModal";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

const teamFields = [
  { name: "name", label: "Full Name", type: "text" as const, required: true, placeholder: "Dr. Amina Obi" },
  { name: "role", label: "Role / Title", type: "text" as const, required: true, placeholder: "Executive Director" },
  { name: "image_url", label: "Photo", type: "image" as const },
  { name: "bio", label: "Short Bio", type: "textarea" as const, placeholder: "Brief bio..." },
];

interface Member { id: number; name: string; role: string; image_url?: string; bio?: string; order: number; }

const AdminTeam = () => {
  const [team, setTeam] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("team").select("*").order("order", { ascending: true });
    if (error) {
      toast.error("Failed to fetch team: " + error.message);
    } else {
      setTeam(data || []);
    }
    setLoading(false);
  };

  const handleSave = async (values: Record<string, string>) => {
    const memberData = {
      name: values.name,
      role: values.role,
      image_url: values.image_url,
      bio: values.bio,
      order: editing ? editing.order : team.length + 1,
    };

    if (editing) {
      const { error } = await supabase.from("team").update(memberData).eq("id", editing.id);
      if (error) toast.error(error.message);
      else toast.success("Member updated!");
    } else {
      const { error } = await supabase.from("team").insert([memberData]);
      if (error) toast.error(error.message);
      else toast.success("Member added!");
    }
    fetchTeam();
    setEditing(null);
    setModalOpen(false);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Remove this team member?")) {
      const { error } = await supabase.from("team").delete().eq("id", id);
      if (error) toast.error(error.message);
      else {
        toast.success("Member removed");
        fetchTeam();
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-foreground">Team Members</h1>
        <Button onClick={() => { setEditing(null); setModalOpen(true); }}><Plus className="w-4 h-4 mr-2" /> Add Member</Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {team.map((t) => (
            <div key={t.id} className="bg-card rounded-xl p-6 border border-border/50 text-center">
              {t.image_url ? (
                <img src={t.image_url} alt={t.name} className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-secondary shadow-sm" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-secondary mx-auto flex items-center justify-center text-xl font-display font-bold text-primary">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
              )}
              <p className="mt-3 font-semibold text-foreground">{t.name}</p>
              <p className="text-sm text-muted-foreground">{t.role}</p>
              <div className="flex gap-2 justify-center mt-4 pt-4 border-t border-border/50">
                <Button variant="ghost" size="sm" onClick={() => { setEditing(t); setModalOpen(true); }}><Edit className="w-3.5 h-3.5 mr-1" /> Edit</Button>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(t.id)}><Trash2 className="w-3.5 h-3.5 mr-1 text-destructive" /> Remove</Button>
              </div>
            </div>
          ))}
          {team.length === 0 && <p className="text-center py-10 text-muted-foreground text-sm col-span-full">No team members found.</p>}
        </div>
      )}

      <AdminFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null); }}
        title={editing ? "Edit Member" : "Add Member"}
        fields={teamFields}
        initialValues={editing ? { 
          name: editing.name, 
          role: editing.role, 
          image_url: editing.image_url || "", 
          bio: editing.bio || "" 
        } : {}}
        onSubmit={handleSave}
      />
    </div>
  );
};

export default AdminTeam;
