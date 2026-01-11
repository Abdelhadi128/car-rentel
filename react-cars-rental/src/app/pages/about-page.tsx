import { Button } from "@/components/ui/button";
import { ShieldCheck, Clock, MapPin, Award, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <main className="w-full min-h-screen bg-white dark:bg-neutral-950 text-foreground overflow-x-hidden">
      
      {/* Section 1: The "Hook" (Hero) */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 lg:px-0 overflow-hidden">
        {/* Abstract Background Blob */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 opacity-40 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Text Content */}
            <div className="lg:w-1/2 space-y-6 z-10">
              <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-2">
                Since 2023
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] text-foreground">
                We don't just rent cars. <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-600">
                  We deliver memories.
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Founded in Casablanca with a single garage and a passion for the open road, we've grown into Morocco's premier choice for travelers who value style, reliability, and transparency.
              </p>
              <div className="flex items-center gap-4 pt-4">
                <Link to="/">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
                    Meet the Fleet
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="ghost" className="text-primary hover:bg-primary/5">
                    Contact Us <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Visual Content (Asymmetric Image) */}
            <div className="lg:w-1/2 relative">
              <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden border border-border/20 shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=1200&auto=format&fit=crop" 
                  alt="Couple in car" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Floating Card */}
                <div className="absolute bottom-6 left-6 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-lg max-w-xs">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/20 p-2 rounded-full text-primary">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Customer First</p>
                      <p className="text-xs text-muted-foreground">Our top priority.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: The Philosophy (Text & Icons) */}
      <section className="py-24 px-6 bg-neutral-50/50 dark:bg-neutral-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why drive with us?</h2>
            <p className="text-xl text-muted-foreground">
              We stripped away the hidden fees and the fine print. We believe renting a car should be as easy as checking into a hotel.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-border shadow-sm hover:shadow-md transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Safety First</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every vehicle in our fleet undergoes a rigorous 50-point inspection before it touches the road.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-border shadow-sm hover:shadow-md transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">24/7 Support</h3>
              <p className="text-muted-foreground leading-relaxed">
                Stuck? We have a team ready at all hours. From a flat tire to a route change, we're a phone call away.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-border shadow-sm hover:shadow-md transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Anywhere Pickup</h3>
              <p className="text-muted-foreground leading-relaxed">
                Airport, hotel, or your doorstep. We bring the car to you so you can start your trip instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Stats (Visual Break) */}
      <section className="py-20 px-6 border-y border-border bg-neutral-950 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <h3 className="text-4xl md:text-5xl font-bold text-primary">50+</h3>
            <p className="text-sm text-neutral-400 uppercase tracking-widest">Vehicles</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-4xl md:text-5xl font-bold text-primary">10k+</h3>
            <p className="text-sm text-neutral-400 uppercase tracking-widest">Happy Drivers</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-4xl md:text-5xl font-bold text-primary">4.9</h3>
            <p className="text-sm text-neutral-400 uppercase tracking-widest">Rating</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-4xl md:text-5xl font-bold text-primary">24/7</h3>
            <p className="text-sm text-neutral-400 uppercase tracking-widest">Support</p>
          </div>
        </div>
      </section>

      {/* Section 4: Call to Action */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
            Ready to take the wheel?
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands of travelers who have explored Morocco in comfort. Book your dream car today.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/">
              <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 text-lg">
                Browse Cars
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}