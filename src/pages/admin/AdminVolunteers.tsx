import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, CheckCircle, XCircle, Clock, Eye, X } from "lucide-react";

interface Volunteer {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  skills: string[];
  availability: string;
  motivation: string;
  status: "pending" | "approved" | "rejected";
  date: string;
}

const mockVolunteers: Volunteer[] = [
  {
    id: 1, fullName: "Kwame Asante", email: "kwame@email.com", phone: "+233 24 111 2222",
    location: "Accra", skills: ["Healthcare", "Community Outreach"], availability: "Weekends",
    motivation: "I want to give back to my community and help improve healthcare access in rural areas.",
    status: "pending", date: "Mar 20, 2026",
  },
  {
    id: 2, fullName: "Ama Serwaa", email: "ama.s@email.com", phone: "+233 20 333 4444",
    location: "Kumasi", skills: ["Teaching", "Event Planning"], availability: "Full-time",
    motivation: "As a retired teacher, I believe in the power of education to transform lives.",
    status: "approved", date: "Mar 18, 2026",
  },
  {
    id: 3, fullName: "Yaw Mensah", email: "yaw.m@email.com", phone: "+233 55 666 7777",
    location: "Tamale", skills: ["IT & Technology", "Administration"], availability: "3 months",
    motivation: "I have IT skills that could help digitize community health records in the Northern region.",
    status: "rejected", date: "Mar 10, 2026",
  },
];

const statusConfig = {
  pending: { label: "Pending", icon: Clock, className: "bg-amber-100 text-amber-800" },
  approved: { label: "Approved", icon: CheckCircle, className: "bg-secondary text-primary" },
  rejected: { label: "Rejected", icon: XCircle, className: "bg-destructive/10 text-destructive" },
};

const AdminVolunteers = () => {
  const [volunteers, setVolunteers] = useState(mockVolunteers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [viewing, setViewing] = useState<Volunteer | null>(null);

  const filtered = volunteers.filter((v) => {
    const matchSearch = v.fullName.toLowerCase().includes(search.toLowerCase()) || v.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || v.status === filter;
    return matchSearch && matchFilter;
  });

  const updateStatus = (id: number, status: "approved" | "rejected") => {
    setVolunteers((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));
    if (viewing?.id === id) setViewing({ ...viewing, status });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-display font-bold text-foreground">Volunteer Applications</h1>

      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search volunteers..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-1">
          {(["all", "pending", "approved", "rejected"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors capitalize ${
                filter === f ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:border-primary/50"
              }`}
            >
              {f} {f !== "all" && `(${volunteers.filter((v) => v.status === f).length})`}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Name</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden md:table-cell">Location</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden sm:table-cell">Skills</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
              <th className="text-right py-3 px-4 font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((v) => {
              const st = statusConfig[v.status];
              return (
                <tr key={v.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-4">
                    <p className="font-medium text-foreground">{v.fullName}</p>
                    <p className="text-xs text-muted-foreground">{v.email}</p>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground hidden md:table-cell">{v.location}</td>
                  <td className="py-3 px-4 hidden sm:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {v.skills.slice(0, 2).map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded text-xs bg-muted text-muted-foreground">{s}</span>
                      ))}
                      {v.skills.length > 2 && <span className="text-xs text-muted-foreground">+{v.skills.length - 2}</span>}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${st.className}`}>
                      <st.icon className="w-3 h-3" /> {st.label}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex gap-1 justify-end">
                      <Button variant="ghost" size="icon" onClick={() => setViewing(v)} title="View details">
                        <Eye className="w-4 h-4" />
                      </Button>
                      {v.status === "pending" && (
                        <>
                          <Button variant="ghost" size="icon" onClick={() => updateStatus(v.id, "approved")} title="Approve">
                            <CheckCircle className="w-4 h-4 text-primary" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => updateStatus(v.id, "rejected")} title="Reject">
                            <XCircle className="w-4 h-4 text-destructive" />
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="py-12 text-center text-muted-foreground">No volunteers found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Detail Modal */}
      {viewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm" onClick={() => setViewing(null)}>
          <div className="bg-card rounded-2xl shadow-2xl border border-border max-w-lg w-full mx-4 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="text-lg font-display font-bold text-foreground">{viewing.fullName}</h3>
              <button onClick={() => setViewing(null)} className="p-1 hover:bg-muted rounded-lg transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-muted-foreground text-xs">Email</p><p className="font-medium">{viewing.email}</p></div>
                <div><p className="text-muted-foreground text-xs">Phone</p><p className="font-medium">{viewing.phone || "—"}</p></div>
                <div><p className="text-muted-foreground text-xs">Location</p><p className="font-medium">{viewing.location || "—"}</p></div>
                <div><p className="text-muted-foreground text-xs">Availability</p><p className="font-medium">{viewing.availability || "—"}</p></div>
                <div><p className="text-muted-foreground text-xs">Applied</p><p className="font-medium">{viewing.date}</p></div>
                <div><p className="text-muted-foreground text-xs">Status</p>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusConfig[viewing.status].className}`}>
                    {statusConfig[viewing.status].label}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-1">Skills</p>
                <div className="flex flex-wrap gap-1.5">{viewing.skills.map((s) => <span key={s} className="px-2.5 py-1 rounded-full text-xs bg-secondary text-primary font-medium">{s}</span>)}</div>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-1">Motivation</p>
                <p className="text-sm text-foreground bg-muted/50 rounded-lg p-3">{viewing.motivation}</p>
              </div>
              {viewing.status === "pending" && (
                <div className="flex gap-3 pt-2">
                  <Button className="flex-1" onClick={() => updateStatus(viewing.id, "approved")}>
                    <CheckCircle className="w-4 h-4 mr-2" /> Approve
                  </Button>
                  <Button variant="destructive" className="flex-1" onClick={() => updateStatus(viewing.id, "rejected")}>
                    <XCircle className="w-4 h-4 mr-2" /> Reject
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminVolunteers;
