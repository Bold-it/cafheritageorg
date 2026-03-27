import { useState, ReactNode } from "react";
import { X, Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface Field {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "image" | "url" | "email" | "number";
  placeholder?: string;
  options?: { label: string; value: string }[];
  required?: boolean;
}

interface AdminFormModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  fields: Field[];
  initialValues?: Record<string, string>;
  onSubmit: (values: Record<string, string>) => void;
}

const AdminFormModal = ({ open, onClose, title, fields, initialValues = {}, onSubmit }: AdminFormModalProps) => {
  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [isUploading, setIsUploading] = useState(false);

  if (!open) return null;

  const handleImageChange = async (name: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `hero-slides/${fileName}`;

      const { error: uploadError, data } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      setValues((v) => ({ ...v, [name]: publicUrl }));
      toast.success("Image uploaded successfully!");
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
      toast.error("Error uploading image: " + errorMessage);
      console.error("Upload error:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isUploading) {
      toast.error("Please wait for image to finish uploading");
      return;
    }
    onSubmit(values);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-card rounded-2xl shadow-2xl border border-border max-w-lg w-full mx-4 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="text-lg font-display font-bold text-foreground">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg transition-colors"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {fields.map((field) => (
            <div key={field.name} className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">{field.label}{field.required && " *"}</label>
              {field.type === "textarea" ? (
                <Textarea
                  required={field.required}
                  placeholder={field.placeholder}
                  value={values[field.name] || ""}
                  onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
                  rows={3}
                />
              ) : field.type === "select" ? (
                <select
                  required={field.required}
                  value={values[field.name] || ""}
                  onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select...</option>
                  {field.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : field.type === "image" ? (
                <div className="space-y-2">
                  {values[field.name] && (
                    <img
                      src={values[field.name]}
                      alt="Preview"
                      className="w-full h-40 object-cover rounded-lg border border-border"
                    />
                  )}
                  <label className="flex items-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-border hover:border-primary/50 cursor-pointer transition-colors text-sm text-muted-foreground relative">
                    {isUploading ? (
                      <div className="flex items-center gap-2 mx-auto">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Uploading...</span>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span>{values[field.name] ? "Change image..." : "Choose image..."}</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageChange(field.name, e)} disabled={isUploading} />
                      </>
                    )}
                  </label>
                </div>
              ) : (
                <Input
                  type={field.type}
                  required={field.required}
                  placeholder={field.placeholder}
                  value={values[field.name] || ""}
                  onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
                />
              )}
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose} disabled={isUploading}>Cancel</Button>
            <Button type="submit" variant="gold" className="flex-1" disabled={isUploading}>Save</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminFormModal;
