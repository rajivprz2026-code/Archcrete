import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Home,
  Landmark,
  BarChart3,
  Compass,
  HardHat,
  Ruler,
  CheckCircle2,
} from "lucide-react";

const services = [
  { icon: Home, title: "Interior Designing", desc: "Creative and functional interior spaces for residential and commercial projects." },
  { icon: Building2, title: "Exterior Designing", desc: "Modern elevation designs, façade concepts, and 3D architectural visualization." },
  { icon: Landmark, title: "Real Estate Services", desc: "Property buying, selling, consulting, and investment guidance." },
  { icon: BarChart3, title: "Property Valuation", desc: "Accurate and certified property valuation services." },
  { icon: Compass, title: "Vastu Consultancy", desc: "Scientific Vastu planning for homes and commercial spaces." },
  { icon: HardHat, title: "Construction Services", desc: "Turnkey construction solutions from foundation to finishing." },
  { icon: Ruler, title: "Surveying", desc: "Land surveying, site mapping, and measurement solutions." },
];

const whyChooseUs = [
  "Experienced Professionals",
  "Transparent Pricing",
  "On-Time Project Delivery",
  "Quality Materials & Standards",
  "Client-Centric Approach",
  "End-to-End Solutions",
];

const Index = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative bg-primary min-h-[85vh] flex items-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80')] bg-cover bg-center opacity-20" />
        <div className="container relative z-10 py-20">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Designing Spaces That Inspire.{" "}
              <span className="text-gradient-gold">Building Structures That Last.</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl">
              Archcrete Designing and Consultants Pvt. Ltd. delivers complete architectural, construction, real estate, valuation, Vastu, and surveying solutions under one roof.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base px-8">
                  Get Free Consultation
                </Button>
              </Link>
              <Link to="/projects">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8">
                  View Our Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              About <span className="text-accent">Archcrete</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Archcrete Designing and Consultants Pvt. Ltd. is a multidisciplinary firm offering innovative design, strategic planning, and reliable construction solutions. We transform ideas into functional, aesthetic, and sustainable spaces.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              With expertise in interior and exterior designing, construction, valuation, Vastu consultancy, real estate services, and land surveying — we ensure quality, precision, and timely delivery.
            </p>
            <Link to="/about" className="text-accent font-semibold hover:underline">
              Learn More →
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-secondary">
        <div className="container">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
            Our <span className="text-accent">Services</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-background rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border border-border group"
              >
                <s.icon className="h-10 w-10 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
            Why <span className="text-accent">Choose Us</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {whyChooseUs.map((item) => (
              <div key={item} className="flex items-center gap-3 p-4 rounded-lg bg-secondary">
                <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                <span className="font-medium text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary">
        <div className="container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Let's Build Your Dream Project Together.
          </h2>
          <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
            Get in touch with our experts and bring your vision to life.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base px-10">
              Book Consultation
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Index;
