import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const AdminSettings = () => {
  const handleSave = () => toast.success("Settings saved!");

  return (
    <div className="space-y-8 max-w-2xl">
      <h1 className="text-2xl font-display font-bold text-foreground">Site Settings</h1>

      <div className="bg-card rounded-xl p-6 border border-border/50 space-y-5">
        <h3 className="font-semibold text-foreground">General</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Site Name</label>
            <Input defaultValue="Heritage Africa" className="mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Contact Email</label>
            <Input defaultValue="info@heritageafrica.org" className="mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Phone Number</label>
            <Input defaultValue="+233 30 123 4567" className="mt-1" />
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl p-6 border border-border/50 space-y-5">
        <h3 className="font-semibold text-foreground">Payment</h3>
        <div>
          <label className="text-sm font-medium text-foreground">Paystack Public Key</label>
          <Input placeholder="pk_live_..." className="mt-1" />
          <p className="text-xs text-muted-foreground mt-1">Required for card donations</p>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Bank Account Details</label>
          <Input placeholder="Bank Name - Account Number" defaultValue="GCB Bank - 1234567890" className="mt-1" />
        </div>
      </div>

      <Button onClick={handleSave}>Save Settings</Button>
    </div>
  );
};

export default AdminSettings;
