import { StarIcon, QuoteIcon } from "lucide-react";

import { Section } from "../ui/section";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechStart Inc.",
    content: "Working with this agency was a game-changer for our business. They delivered a stunning e-commerce platform that increased our sales by 300% in the first quarter. The team is professional, responsive, and truly understands our needs.",
    rating: 5,
    image: "/api/placeholder/100/100"
  },
  {
    name: "Michael Chen",
    role: "Marketing Director",
    company: "Global Solutions",
    content: "The digital marketing campaign they created for us exceeded all expectations. Our website traffic increased by 500% and lead generation improved dramatically. They're not just developers, they're strategic partners.",
    rating: 5,
    image: "/api/placeholder/100/100"
  },
  {
    name: "Emily Rodriguez",
    role: "Founder",
    company: "Creative Studios",
    content: "From concept to launch, the entire process was seamless. They built us a beautiful, functional website that perfectly represents our brand. The attention to detail and user experience is outstanding.",
    rating: 5,
    image: "/api/placeholder/100/100"
  },
  {
    name: "David Thompson",
    role: "Operations Manager",
    company: "InnovateCorp",
    content: "The mobile app they developed for us has revolutionized how our team works. It's intuitive, fast, and has all the features we requested. The ongoing support and updates are excellent.",
    rating: 5,
    image: "/api/placeholder/100/100"
  },
  {
    name: "Lisa Wang",
    role: "Product Manager",
    company: "DataFlow Systems",
    content: "Their expertise in data analytics and business intelligence helped us make better decisions. The custom dashboard they built gives us real-time insights that drive our strategy forward.",
    rating: 5,
    image: "/api/placeholder/100/100"
  },
  {
    name: "Robert Kim",
    role: "CTO",
    company: "FutureTech",
    content: "The scalability and performance of the platform they built is impressive. As our business grew, the system handled the increased load perfectly. Their technical expertise is world-class.",
    rating: 5,
    image: "/api/placeholder/100/100"
  }
];

export default function Testimonials() {
  return (
    <Section className="py-24">
      <div className="max-w-container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 sm:text-4xl md:text-5xl">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group p-6 rounded-xl border border-border/50 bg-card/50 hover:bg-card hover:border-border transition-all duration-300 hover:shadow-lg"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <QuoteIcon className="w-8 h-8 text-primary/60" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                  <span className="text-primary font-semibold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Let's discuss how we can help transform your business with our digital solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
              >
                Start Your Project
              </a>
              <a 
                href="#portfolio" 
                className="inline-flex items-center justify-center px-6 py-3 border border-border font-semibold rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                View More Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
