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
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Interior Designing",
    desc: "Creative and functional interior spaces for residential and commercial projects.",
    details: "From space planning and furniture layout to material selection and lighting design, our interior designers create spaces that are beautiful, functional, and tailored to your lifestyle.",
  },
  {
    icon: Building2,
    title: "Exterior Designing",
    desc: "Modern elevation designs, façade concepts, and 3D architectural visualization.",
    details: "We craft stunning building exteriors that make lasting impressions. Our team specializes in contemporary elevations, façade engineering, and photorealistic 3D renders.",
  },
  {
    icon: Landmark,
    title: "Real Estate Services",
    desc: "Property buying, selling, consulting, and investment guidance.",
    details: "Navigate the property market with confidence. We offer end-to-end real estate services including market analysis, property sourcing, negotiation support, and investment advisory.",
  },
  {
    icon: BarChart3,
    title: "Property Valuation",
    desc: "Accurate and certified property valuation services.",
    details: "Get precise property valuations backed by certified professionals. Our reports are accepted by banks, government bodies, and legal institutions for loans, taxation, and disputes.",
  },
  {
    icon: Compass,
    title: "Vastu Consultancy",
    desc: "Scientific Vastu planning for homes and commercial spaces.",
    details: "Harmonize your spaces with ancient Vastu principles adapted for modern living. We provide detailed Vastu analysis and remedies for new constructions and existing properties.",
  },
  {
    icon: HardHat,
    title: "Construction Services",
    desc: "Turnkey construction solutions from foundation to finishing.",
    details: "From groundbreaking to handover, we manage the entire construction lifecycle. Our turnkey solutions ensure quality materials, skilled labour, and on-time completion.",
  },
  {
    icon: Ruler,
    title: "Surveying",
    desc: "Land surveying, site mapping, and measurement solutions.",
    details: "Accurate land surveys using modern equipment and techniques. We provide topographic surveys, boundary demarcation, contour mapping, and site analysis for all project types.",
  },
];

const Services = () => {
  return (
    <main>
      <section className="bg-primary py-20">
        <div className="container text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Our <span className="text-gradient-gold">Services</span>
          </h1>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Comprehensive architectural, construction, and consultancy solutions tailored to your needs.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          <div className="space-y-8 max-w-4xl mx-auto">
            {services.map((s, i) => (
              <div
                key={s.title}
                className={`flex flex-col md:flex-row items-start gap-6 p-8 rounded-lg border border-border bg-secondary ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-primary flex items-center justify-center">
                  <s.icon className="h-8 w-8 text-accent" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">{s.title}</h3>
                  <p className="text-muted-foreground font-medium mb-2">{s.desc}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.details}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-muted-foreground text-lg mb-6">Interested in any of our services?</p>
            <Link to="/contact">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-10">
                Get Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
