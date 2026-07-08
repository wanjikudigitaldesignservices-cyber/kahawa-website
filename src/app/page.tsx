import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const featuredBrews = [
    {
      name: "Signature Latte",
      description: "Our classic latte made with perfectly steamed milk and a double shot of our house espresso blend.",
      image: "/images/latte_art.png",
      price: "KES 450",
    },
    {
      name: "Artisanal Espresso",
      description: "A rich, full-bodied espresso shot pulled from locally sourced single-origin Kenyan beans.",
      image: "/images/espresso.png",
      price: "KES 250",
    },
    {
      name: "Morning Pastry Set",
      description: "A freshly baked buttery croissant paired perfectly with a warm cup of filter coffee.",
      image: "/images/pastry.png",
      price: "KES 600",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="Kahawa coffee shop interior"
            fill
            className="object-cover brightness-[0.65]"
            priority
          />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6 drop-shadow-lg">
            Awaken Your Senses.
          </h1>
          <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto drop-shadow-md">
            Experience the finest artisanal coffee in the heart of Nairobi CBD. Crafted with passion, served with love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu" className={buttonVariants({ size: "lg", className: "text-lg px-8 h-14 rounded-full" })}>View Menu</Link>
            <Link href="/contact" className={buttonVariants({ size: "lg", variant: "outline", className: "text-lg px-8 h-14 rounded-full bg-white/10 text-white border-white hover:bg-white hover:text-primary" })}>Find Us</Link>
          </div>
        </div>
      </section>

      {/* Featured Brews Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-4">Featured Brews</h2>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-6"></div>
            <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
              Discover our most loved creations, crafted by our expert baristas using only the finest locally sourced beans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredBrews.map((brew, index) => (
              <Card key={index} className="overflow-hidden border-border/50 hover:shadow-lg transition-all hover:-translate-y-1 bg-card group">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={brew.image}
                    alt={brew.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-heading font-bold text-primary">{brew.name}</h3>
                    <span className="font-semibold text-secondary">{brew.price}</span>
                  </div>
                  <p className="text-foreground/70 mb-6 line-clamp-2">
                    {brew.description}
                  </p>
                  <Button variant="ghost" className="p-0 text-primary hover:text-secondary hover:bg-transparent group/btn">
                    Order Now <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/menu" className={buttonVariants({ size: "lg", variant: "outline", className: "rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground" })}>See Full Menu</Link>
          </div>
        </div>
      </section>
      
      {/* Short About Teaser */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/images/socializing.png"
              alt="People socializing at Kahawa"
              fill
              className="object-cover"
            />
          </div>
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-secondary">The Kahawa Story</h2>
            <p className="text-lg text-primary-foreground/90">
              Rooted in the bustling streets of Nairobi CBD, Kahawa was born from a simple desire: to create a sanctuary where the city's fast pace meets the slow, deliberate art of coffee brewing.
            </p>
            <p className="text-lg text-primary-foreground/90">
              We work directly with Kenyan farmers to bring you beans that tell a story in every cup.
            </p>
            <Link href="/about" className={buttonVariants({ size: "lg", className: "rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 mt-4" })}>Learn More</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
