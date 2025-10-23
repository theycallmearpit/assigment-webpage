import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

const defaultImages = [
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1618221469555-7f3ad97540d6?w=400&h=400&fit=crop",
];

export const GalleryWidget = () => {
  const [images, setImages] = useState(defaultImages);
  const [currentPage, setCurrentPage] = useState(0);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const imagesPerPage = 3;
  
  const totalPages = Math.ceil(images.length / imagesPerPage);
  const startIdx = currentPage * imagesPerPage;
  const visibleImages = images.slice(startIdx, startIdx + imagesPerPage);

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setImages([...images, newImageUrl]);
      setNewImageUrl("");
      setIsDialogOpen(false);
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="bg-card border border-widget-border rounded-[var(--radius)] p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-foreground">Gallery</h3>
        <div className="flex items-center gap-2">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                size="sm" 
                className="bg-secondary text-foreground hover:bg-secondary/80 transition-smooth gap-2"
              >
                <Plus className="w-4 h-4" />
                ADD IMAGE
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-widget-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">Add New Image</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <Input
                  placeholder="Enter image URL"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="bg-secondary border-border text-foreground"
                  onKeyDown={(e) => e.key === 'Enter' && handleAddImage()}
                />
                <Button 
                  onClick={handleAddImage} 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Add Image
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          
          <div className="flex gap-1">
            <Button
              size="icon"
              variant="ghost"
              onClick={prevPage}
              disabled={currentPage === 0}
              className="h-8 w-8 text-foreground hover:bg-secondary disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={nextPage}
              disabled={currentPage >= totalPages - 1}
              className="h-8 w-8 text-foreground hover:bg-secondary disabled:opacity-30"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {visibleImages.map((image, idx) => (
          <div
            key={startIdx + idx}
            className="aspect-square rounded-lg overflow-hidden bg-secondary border border-widget-border transition-smooth hover:border-primary"
          >
            <img
              src={image}
              alt={`Gallery item ${startIdx + idx + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
