import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Trees } from "lucide-react";

import img1 from "@assets/WhatsApp_Image_2026-06-21_at_12.39.20_PM_1782025836923.jpeg";
import img2 from "@assets/WhatsApp_Image_2026-06-21_at_12.39.21_PM_(1)_1782025836923.jpeg";
import img3 from "@assets/WhatsApp_Image_2026-06-21_at_12.39.21_PM_(2)_1782025836923.jpeg";
import img4 from "@assets/WhatsApp_Image_2026-06-21_at_12.39.21_PM_1782025836924.jpeg";
import img5 from "@assets/WhatsApp_Image_2026-06-21_at_12.39.22_PM_(1)_1782025836924.jpeg";
import img6 from "@assets/WhatsApp_Image_2026-06-21_at_12.39.22_PM_(2)_1782025836924.jpeg";
import img7 from "@assets/WhatsApp_Image_2026-06-21_at_12.39.22_PM_1782025836924.jpeg";

const images = [
  { src: img1, category: "वृक्षारोपण" },
  { src: img2, category: "वृक्षारोपण" },
  { src: img3, category: "जल संरक्षण" },
  { src: img4, category: "पर्यावरण अभियान" },
  { src: img5, category: "जैविक खेती" },
  { src: img6, category: "वृक्षारोपण" },
  { src: img7, category: "पर्यावरण अभियान" }
];

const fallbackImage = "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80";

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">गैलरी</h1>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            मिशन की जमीनी हकीकत और हमारी उपलब्धियों की झलक
          </p>
        </div>

        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((img, i) => (
            <div 
              key={i} 
              className="relative overflow-hidden rounded-xl cursor-pointer group break-inside-avoid shadow-sm hover:shadow-xl transition-all duration-300"
              onClick={() => setSelectedImg(img.src)}
            >
              <img 
                src={img.src} 
                alt={`PSM Gallery ${i}`} 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { (e.target as HTMLImageElement).src = fallbackImage; }}
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-medium px-4 py-2 border border-white/40 rounded-full backdrop-blur-sm">
                  {img.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Fallback empty state if images are missing */}
        {images.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <Trees className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p>अभी कोई चित्र उपलब्ध नहीं है।</p>
          </div>
        )}

      </div>

      <Dialog open={!!selectedImg} onOpenChange={() => setSelectedImg(null)}>
        <DialogContent className="max-w-[90vw] max-h-[90vh] p-0 overflow-hidden bg-black/90 border-none">
          {selectedImg && (
            <img 
              src={selectedImg} 
              alt="Enlarged" 
              className="w-full h-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = fallbackImage; }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
