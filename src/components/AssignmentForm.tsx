import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const AssignmentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Show success message
    alert(`Assignment submitted successfully!\n\nName: ${formData.name}\nDescription: ${formData.description}`);
    // Clear form
    setFormData({ name: "", description: "" });
  };

  return (
    <div className="bg-card border border-widget-border rounded-[var(--radius)] p-6 shadow-lg">
      <h2 className="text-2xl font-semibold mb-6 text-foreground">Assignment</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium text-foreground">
            Name
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="bg-secondary border-border text-foreground placeholder:text-muted-foreground transition-smooth"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="description" className="text-sm font-medium text-foreground">
            Description
          </Label>
          <Textarea
            id="description"
            placeholder="Enter assignment description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="bg-secondary border-border text-foreground placeholder:text-muted-foreground min-h-[120px] transition-smooth resize-none"
          />
        </div>

        <Button 
          type="submit" 
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth font-medium"
        >
          Submit Assignment
        </Button>
      </form>
    </div>
  );
};
