import { useState } from "react";
import { Send } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log("Subscribing:", email);
    setEmail("");
  };

  return (
    <section className="py-16 lg:py-24 hero-gradient relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-primary/30 blur-3xl" />
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-accent/30 blur-3xl" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
            Subscribe to our newsletter
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            Subscribe today to receive the latest updates, tips, and career 
            guidance straight to your inbox!
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-3.5 rounded-full bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              className="bg-accent text-accent-foreground px-8 py-3.5 rounded-full font-semibold hover:bg-accent/90 transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              Subscribe
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
