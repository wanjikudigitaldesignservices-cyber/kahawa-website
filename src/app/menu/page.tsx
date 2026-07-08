import { Badge } from "@/components/ui/badge";

export default function MenuPage() {
  const categories = [
    {
      title: "Espresso Bar",
      items: [
        { name: "Single Espresso", price: "KES 200", desc: "Rich and complex." },
        { name: "Double Espresso", price: "KES 250", desc: "For that extra kick." },
        { name: "Americano", price: "KES 300", desc: "Espresso over hot water." },
        { name: "Macchiato", price: "KES 300", desc: "Espresso \"marked\" with foam." },
        { name: "Cortado", price: "KES 350", desc: "Equal parts espresso and steamed milk." },
        { name: "Cappuccino", price: "KES 400", desc: "Espresso, steamed milk, and a deep layer of foam." },
        { name: "Flat White", price: "KES 400", desc: "Velvety microfoam over espresso." },
        { name: "Signature Latte", price: "KES 450", desc: "Espresso with lots of steamed milk and a light foam layer." },
        { name: "Mocha", price: "KES 500", desc: "Espresso, steamed milk, and artisanal chocolate." },
      ]
    },
    {
      title: "Iced Coffees",
      items: [
        { name: "Iced Americano", price: "KES 350", desc: "Chilled espresso over water and ice." },
        { name: "Iced Latte", price: "KES 450", desc: "Espresso and milk over ice." },
        { name: "Nairobi Cold Brew", price: "KES 400", desc: "Slow-steeped for 18 hours for a smooth, sweet finish.", badges: ["Vegan"] },
        { name: "Iced Vanilla Latte", price: "KES 500", desc: "Iced latte with house-made vanilla syrup." },
      ]
    },
    {
      title: "Teas & Others",
      items: [
        { name: "Kenyan Black Tea", price: "KES 250", desc: "Premium locally sourced black tea." },
        { name: "Chai Latte", price: "KES 450", desc: "Spiced black tea with steamed milk." },
        { name: "Matcha Latte", price: "KES 500", desc: "Ceremonial grade matcha with steamed milk." },
        { name: "Hot Chocolate", price: "KES 450", desc: "Rich, creamy artisanal hot chocolate." },
      ]
    },
    {
      title: "Pastries & Food",
      items: [
        { name: "Butter Croissant", price: "KES 350", desc: "Flaky, buttery, baked fresh daily." },
        { name: "Almond Croissant", price: "KES 450", desc: "Twice-baked with almond frangipane." },
        { name: "Banana Bread", price: "KES 300", desc: "Moist banana bread with walnuts.", badges: ["Vegan"] },
        { name: "Gluten-Free Brownie", price: "KES 400", desc: "Rich chocolate fudge brownie.", badges: ["Gluten-Free", "Vegetarian"] },
        { name: "Avocado Toast", price: "KES 650", desc: "Smashed avocado, chili flakes on sourdough.", badges: ["Vegan"] },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-8 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary mb-6">Our Menu</h1>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Carefully crafted drinks and freshly baked goods to accompany your perfect cup.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {categories.map((category, idx) => (
            <div key={idx} className="space-y-8">
              <h2 className="text-2xl font-heading font-bold text-primary border-b-2 border-border pb-2 inline-block">
                {category.title}
              </h2>
              <div className="space-y-6">
                {category.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="group">
                    <div className="flex justify-between items-baseline mb-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                        {item.badges && (
                          <div className="flex gap-1">
                            {item.badges.map((badge, bIdx) => (
                              <span 
                                key={bIdx} 
                                className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-secondary/20 text-secondary-foreground"
                              >
                                {badge}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 border-b border-dotted border-border/60 mx-4 relative top-[-6px]"></div>
                      <span className="text-lg font-semibold text-primary">{item.price}</span>
                    </div>
                    <p className="text-foreground/60 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
