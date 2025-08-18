import { 
  CodeIcon, 
  PaletteIcon, 
  TrendingUpIcon, 
  SmartphoneIcon, 
  SearchIcon, 
  BarChart3Icon 
} from "lucide-react";

import { Section } from "../ui/section";

const services = [
  {
    icon: <CodeIcon className="w-8 h-8" />,
    title: "Web Development",
    description: "Custom websites and web applications built with modern technologies like React, Next.js, and Node.js. We create scalable, performant solutions that grow with your business.",
    features: ["Responsive Design", "E-commerce Solutions", "Custom Web Apps", "API Integration"]
  },
  {
    icon: <PaletteIcon className="w-8 h-8" />,
    title: "UI/UX Design",
    description: "Beautiful, intuitive designs that enhance user experience and drive engagement. We focus on creating interfaces that are both aesthetically pleasing and highly functional.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"]
  },
  {
    icon: <SmartphoneIcon className="w-8 h-8" />,
    title: "Mobile Development",
    description: "Native and cross-platform mobile applications that provide seamless experiences across all devices. We build apps that users love to use.",
    features: ["iOS Development", "Android Development", "React Native", "App Store Optimization"]
  },
  {
    icon: <SearchIcon className="w-8 h-8" />,
    title: "SEO & Analytics",
    description: "Data-driven optimization strategies that improve your search rankings and provide insights into user behavior. We help you understand and improve your digital performance.",
    features: ["Technical SEO", "Content Strategy", "Performance Monitoring", "Conversion Optimization"]
  },
  {
    icon: <TrendingUpIcon className="w-8 h-8" />,
    title: "Digital Marketing",
    description: "Comprehensive marketing strategies that increase brand awareness, drive traffic, and generate leads. We create campaigns that deliver measurable results.",
    features: ["Social Media Marketing", "Email Campaigns", "PPC Advertising", "Content Marketing"]
  },
  {
    icon: <BarChart3Icon className="w-8 h-8" />,
    title: "Business Intelligence",
    description: "Data analytics and reporting solutions that help you make informed business decisions. We turn your data into actionable insights.",
    features: ["Data Visualization", "KPI Tracking", "Custom Dashboards", "Performance Reports"]
  }
];

export default function Services() {
  return (
    <Section className="py-24">
      <div className="max-w-container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 sm:text-4xl md:text-5xl">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We offer comprehensive digital solutions to help your business thrive in the digital landscape
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-6 rounded-xl border border-border/50 bg-card/50 hover:bg-card hover:border-border transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <div className="text-primary">
                  {service.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
