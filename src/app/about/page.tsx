import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background pt-8 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary mb-6">Our Story</h1>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-foreground/80 leading-relaxed">
            From a humble coffee cart to Nairobi CBD's premier artisanal coffee destination, Kahawa is a labor of love dedicated to the perfect brew.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-xl">
            <Image 
              src="/images/storefront.png" 
              alt="Kahawa Storefront" 
              fill 
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-heading font-bold text-primary">Rooted in Nairobi CBD</h2>
            <p className="text-foreground/80 leading-relaxed text-lg">
              Kahawa opened its doors in 2018 with a simple mission: to provide an oasis of calm amidst the bustling energy of Nairobi's Central Business District. We wanted to create a space where professionals, creatives, and friends could gather over truly exceptional coffee.
            </p>
            <p className="text-foreground/80 leading-relaxed text-lg">
              Our name, "Kahawa" — Swahili for coffee — reflects our deep commitment to our Kenyan heritage. We believe that some of the world's best coffee is grown right here, and it deserves to be roasted and brewed with the utmost respect.
            </p>
          </div>
        </div>

        {/* The Beans Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24 md:flex-row-reverse">
          <div className="space-y-6 md:order-2">
            <h2 className="text-3xl font-heading font-bold text-primary">Locally Sourced, Artisanally Roasted</h2>
            <p className="text-foreground/80 leading-relaxed text-lg">
              We work directly with smallholder farmers in the highlands of Kenya, ensuring fair prices and sustainable practices. Every bean is carefully selected, meticulously roasted in small batches, and allowed to rest to perfection.
            </p>
            <p className="text-foreground/80 leading-relaxed text-lg">
              Our artisanal brewing process is grounded in science but guided by intuition. Whether it's a precision pour-over or a perfectly extracted espresso, we obsess over the details so you can simply enjoy the cup.
            </p>
          </div>
          <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-xl md:order-1">
            <Image 
              src="/images/latte_art.png" 
              alt="Artisanal pouring process" 
              fill 
              className="object-cover"
            />
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-6">Meet the Team</h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            The passionate individuals who make every cup special.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { name: "David Ochieng", role: "Head Barista", desc: "A master of latte art and espresso extraction with 8 years of experience." },
            { name: "Sarah Wanjiku", role: "Head Roaster", desc: "Our flavor architect, ensuring every roast brings out the unique notes of the bean." },
            { name: "Michael Kama", role: "Founder", desc: "Turned his lifelong passion for Kenyan coffee into the Kahawa experience." }
          ].map((member, i) => (
            <div key={i} className="bg-card border border-border/50 rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-24 h-24 bg-muted rounded-full mx-auto mb-6 flex items-center justify-center text-primary font-heading font-bold text-2xl">
                {member.name.charAt(0)}
              </div>
              <h3 className="text-xl font-heading font-bold text-primary mb-2">{member.name}</h3>
              <p className="text-secondary font-medium mb-4">{member.role}</p>
              <p className="text-foreground/70">{member.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
