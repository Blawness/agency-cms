import { Section } from "../ui/section";

const stats = [
  {
    number: "150+",
    label: "Projects Completed",
    description: "Successfully delivered projects across various industries"
  },
  {
    number: "98%",
    label: "Client Satisfaction",
    description: "Based on client feedback and project success rates"
  },
  {
    number: "5+",
    label: "Years Experience",
    description: "Delivering digital solutions since 2019"
  },
  {
    number: "24/7",
    label: "Support Available",
    description: "Round-the-clock technical support and maintenance"
  }
];

export default function Stats() {
  return (
    <Section className="py-24 bg-muted/30">
      <div className="max-w-container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 sm:text-4xl md:text-5xl">
            Why Choose Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our track record speaks for itself. Here's what we've achieved for our clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-xl bg-card border border-border/50 hover:border-border transition-colors"
            >
              <div className="text-4xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-lg font-semibold mb-2">
                {stat.label}
              </div>
              <p className="text-sm text-muted-foreground">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional metrics */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 rounded-xl bg-card border border-border/50">
            <div className="text-2xl font-bold text-primary mb-4">
              Technologies We Master
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-left">
                <div className="font-semibold mb-2">Frontend</div>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• React & Next.js</li>
                  <li>• TypeScript</li>
                  <li>• Tailwind CSS</li>
                  <li>• Vue.js</li>
                </ul>
              </div>
              <div className="text-left">
                <div className="font-semibold mb-2">Backend</div>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Node.js</li>
                  <li>• Python</li>
                  <li>• PHP</li>
                  <li>• Java</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center p-8 rounded-xl bg-card border border-border/50">
            <div className="text-2xl font-bold text-primary mb-4">
              Industries We Serve
            </div>
            <div className="text-sm text-muted-foreground space-y-2">
              <div>• E-commerce & Retail</div>
              <div>• Healthcare & Finance</div>
              <div>• Education & Technology</div>
              <div>• Manufacturing & Logistics</div>
              <div>• Real Estate & Hospitality</div>
              <div>• Non-profit & Government</div>
            </div>
          </div>

          <div className="text-center p-8 rounded-xl bg-card border border-border/50">
            <div className="text-2xl font-bold text-primary mb-4">
              Our Process
            </div>
            <div className="text-sm text-muted-foreground space-y-2">
              <div>1. Discovery & Planning</div>
              <div>2. Design & Prototyping</div>
              <div>3. Development & Testing</div>
              <div>4. Deployment & Launch</div>
              <div>5. Maintenance & Support</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
