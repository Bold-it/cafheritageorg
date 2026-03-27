const subscribers = [
  { id: 1, email: "user1@email.com", date: "Mar 22, 2026" },
  { id: 2, email: "user2@email.com", date: "Mar 21, 2026" },
  { id: 3, email: "user3@email.com", date: "Mar 20, 2026" },
  { id: 4, email: "user4@email.com", date: "Mar 19, 2026" },
  { id: 5, email: "user5@email.com", date: "Mar 18, 2026" },
];

const AdminSubscribers = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-display font-bold text-foreground">Newsletter Subscribers</h1>
      <span className="text-sm text-muted-foreground">{subscribers.length} total</span>
    </div>
    <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/50">
            <th className="text-left py-3 px-4 font-medium text-muted-foreground">#</th>
            <th className="text-left py-3 px-4 font-medium text-muted-foreground">Email</th>
            <th className="text-left py-3 px-4 font-medium text-muted-foreground">Subscribed</th>
          </tr>
        </thead>
        <tbody>
          {subscribers.map((s, i) => (
            <tr key={s.id} className="border-b border-border/50 last:border-0">
              <td className="py-3 px-4 text-muted-foreground">{i + 1}</td>
              <td className="py-3 px-4 text-foreground">{s.email}</td>
              <td className="py-3 px-4 text-muted-foreground">{s.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminSubscribers;
