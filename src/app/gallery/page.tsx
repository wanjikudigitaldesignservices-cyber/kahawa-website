import Image from "next/image";

export default function GalleryPage() {
  const images = [
    { src: "/images/latte_art.png", alt: "Latte art on a wooden table", className: "col-span-1 md:col-span-2 row-span-2" },
    { src: "/images/storefront.png", alt: "Kahawa storefront exterior", className: "col-span-1 md:col-span-1 row-span-1" },
    { src: "/images/seating_area.png", alt: "Cozy interior seating", className: "col-span-1 md:col-span-1 row-span-2" },
    { src: "/images/socializing.png", alt: "People socializing over coffee", className: "col-span-1 md:col-span-1 row-span-1" },
    { src: "/images/espresso.png", alt: "Espresso shot being pulled", className: "col-span-1 md:col-span-2 row-span-1" },
    { src: "/images/pastry.png", alt: "Fresh pastry and coffee", className: "col-span-1 md:col-span-1 row-span-1" },
  ];

  return (
    <div className="min-h-screen bg-background pt-8 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary mb-6">Gallery</h1>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Step inside Kahawa and explore our space, our craft, and our community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto auto-rows-[250px]">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className={`relative rounded-2xl overflow-hidden group shadow-md cursor-pointer ${img.className}`}
            >
              <Image 
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-background/90 text-foreground px-4 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                  <span className="text-sm font-medium">{img.alt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
