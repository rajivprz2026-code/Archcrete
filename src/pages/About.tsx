import { Lightbulb, Eye, Shield, Heart, Leaf } from "lucide-react";

const values = [
  { icon: Shield, title: "Quality", desc: "Uncompromising standards in every project." },
  { icon: Lightbulb, title: "Innovation", desc: "Creative solutions for modern challenges." },
  { icon: Heart, title: "Integrity", desc: "Honest and transparent in every interaction." },
  { icon: Eye, title: "Commitment", desc: "Dedicated to exceeding client expectations." },
  { icon: Leaf, title: "Sustainability", desc: "Building a greener, better future." },
];

const About = () => {
  return (
    <main>
      {/* Hero */}
      <section className="bg-primary py-20">
        <div className="container text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            About <span className="text-gradient-gold">Archcrete</span>
          </h1>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            A trusted name in architecture, construction, and real estate consultancy.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-background">
        <div className="container max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-foreground mb-6">Who We Are</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Archcrete Designing and Consultants Pvt. Ltd. is a trusted name in architecture, construction, and real estate consultancy. Our team of engineers, architects, and consultants work together to deliver innovative, sustainable, and cost-effective solutions.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            From concept to completion, we handle every aspect of design and construction with precision and care, ensuring every project reflects our commitment to excellence.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-secondary">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <div className="bg-background rounded-lg p-8 shadow-sm border border-border">
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To deliver excellence in design and construction while maintaining integrity, transparency, and quality in every project we undertake.
              </p>
            </div>
            <div className="bg-background rounded-lg p-8 shadow-sm border border-border">
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become a leading architectural and consultancy firm known for innovation, trust, and sustainable development practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
            Our Core <span className="text-accent">Values</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {values.map((v) => (
              <div key={v.title} className="text-center p-6 rounded-lg bg-secondary border border-border hover:shadow-md transition-shadow">
                <v.icon className="h-10 w-10 text-accent mx-auto mb-3" />
                <h4 className="font-display font-semibold text-foreground mb-1">{v.title}</h4>
                <p className="text-muted-foreground text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
