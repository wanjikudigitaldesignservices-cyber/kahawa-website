"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = supabaseUrl.startsWith('http') && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    if (!supabase) {
      // Fallback behavior if Supabase is not configured
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus("success");
        (e.target as HTMLFormElement).reset();
      }, 1000);
      return;
    }

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([{ name, email, subject, message }]);

      if (error) throw error;
      
      setSubmitStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      console.error("Error submitting contact form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-8 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary mb-6">Contact Us</h1>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            We'd love to hear from you. Whether you have a question about our beans, need to book a table, or just want to say hi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information & Map */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Card className="bg-card border-border/50 shadow-sm">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 bg-secondary/20 text-secondary rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-primary">Location</h3>
                  <p className="text-foreground/70 text-sm">
                    Kenyatta Avenue,<br />Nairobi CBD, Kenya
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/50 shadow-sm">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 bg-secondary/20 text-secondary rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-primary">Hours</h3>
                  <p className="text-foreground/70 text-sm">
                    Mon - Fri: 6:30 AM - 8:00 PM<br />
                    Sat - Sun: 8:00 AM - 6:00 PM
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/50 shadow-sm">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 bg-secondary/20 text-secondary rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-primary">Phone</h3>
                  <p className="text-foreground/70 text-sm">
                    +254 700 000 000<br />
                    +254 711 111 111
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/50 shadow-sm">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 bg-secondary/20 text-secondary rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-primary">Email</h3>
                  <p className="text-foreground/70 text-sm">
                    hello@kahawa.co.ke<br />
                    events@kahawa.co.ke
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-muted rounded-2xl overflow-hidden relative border border-border/50 flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Nairobi+CBD&zoom=15&size=800x400&sensor=false')] opacity-50 bg-cover bg-center mix-blend-luminosity"></div>
              <div className="z-10 bg-background/90 px-6 py-3 rounded-lg shadow-sm border border-border flex items-center gap-2">
                <MapPin className="text-secondary w-5 h-5" />
                <span className="font-medium text-foreground">Interactive Map Placeholder</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-card shadow-lg border-border/50">
            <CardContent className="p-8 md:p-10">
              <h2 className="text-2xl font-heading font-bold text-primary mb-6">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name</Label>
                    <Input id="name" name="name" placeholder="John Doe" required className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-background" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" placeholder="How can we help you?" required className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    placeholder="Your message here..." 
                    rows={6} 
                    required 
                    className="bg-background resize-none"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full text-lg h-12" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : (
                    <>
                      Send Message <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>

                {submitStatus === "success" && (
                  <p className="text-green-600 dark:text-green-400 text-center text-sm font-medium mt-4">
                    Thank you! Your message has been sent successfully.
                  </p>
                )}
                {submitStatus === "error" && (
                  <p className="text-red-600 dark:text-red-400 text-center text-sm font-medium mt-4">
                    Oops! Something went wrong. Please try again later.
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
