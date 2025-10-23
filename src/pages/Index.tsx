import { AssignmentForm } from "@/components/AssignmentForm";
import { TabbedWidget } from "@/components/TabbedWidget";
import { GalleryWidget } from "@/components/GalleryWidget";

const Index = () => {
  return (
    <div className="min-h-screen bg-background py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
          Interactive Assignment Portal
        </h1>
        
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Column - Form */}
          <div>
            <AssignmentForm />
          </div>

          {/* Right Column - Widgets */}
          <div className="space-y-6">
            <TabbedWidget />
            <GalleryWidget />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
