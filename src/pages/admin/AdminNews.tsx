import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2, Loader2 } from "lucide-react";
import AdminFormModal from "@/components/AdminFormModal";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

const articleFields = [
  { name: "title", label: "Title", type: "text" as const, required: true, placeholder: "Article title" },
  { name: "category", label: "Category", type: "text" as const, placeholder: "e.g. Health" },
  { name: "content", label: "Content", type: "textarea" as const, required: true, placeholder: "Write article content..." },
  { name: "image_url", label: "Featured Image", type: "image" as const },
  { name: "status", label: "Status", type: "select" as const, required: true, options: [{ label: "Published", value: "Published" }, { label: "Draft", value: "Draft" }] },
];

interface Article { 
  id: number; 
  title: string; 
  status: string; 
  published_date: string; 
  content?: string; 
  image_url?: string;
  category?: string;
}

const AdminNews = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Article | null>(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("news").select("*").order("published_date", { ascending: false });
    if (error) {
      toast.error("Failed to fetch articles: " + error.message);
    } else {
      setArticles(data || []);
    }
    setLoading(false);
  };

  const filtered = articles.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));

  const handleSave = async (values: Record<string, string>) => {
    const articleData = {
      title: values.title,
      category: values.category,
      content: values.content,
      image_url: values.image_url,
      status: values.status || "Draft",
      published_date: new Date().toISOString().split('T')[0],
    };

    if (editing) {
      const { error } = await supabase.from("news").update(articleData).eq("id", editing.id);
      if (error) toast.error(error.message);
      else toast.success("Article updated!");
    } else {
      const { error } = await supabase.from("news").insert([articleData]);
      if (error) toast.error(error.message);
      else toast.success("Article created!");
    }
    fetchArticles();
    setEditing(null);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this article?")) {
      const { error } = await supabase.from("news").delete().eq("id", id);
      if (error) toast.error(error.message);
      else {
        toast.success("Article deleted!");
        fetchArticles();
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold text-foreground">News & Blog</h1>
        <Button onClick={() => { setEditing(null); setModalOpen(true); }}><Plus className="w-4 h-4 mr-2" /> New Article</Button>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search articles..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {loading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : (
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Title</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      {a.image_url && <img src={a.image_url} alt="" className="w-8 h-8 rounded object-cover" />}
                      <span className="font-medium text-foreground">{a.title}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${a.status === "Published" ? "bg-secondary text-primary" : "bg-muted text-muted-foreground"}`}>{a.status}</span>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{new Date(a.published_date).toLocaleDateString()}</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <Button variant="ghost" size="icon" onClick={() => { setEditing(a); setModalOpen(true); }}><Edit className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(a.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AdminFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null); }}
        title={editing ? "Edit Article" : "New Article"}
        fields={articleFields}
        initialValues={editing ? { 
          title: editing.title, 
          status: editing.status, 
          content: editing.content || "",
          category: editing.category || "",
          image_url: editing.image_url || ""
        } : {}}
        onSubmit={handleSave}
      />
    </div>
  );
};

export default AdminNews;
