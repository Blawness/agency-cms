"use client";

import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";

import { Section } from "../ui/section";

const faqs = [
  {
    question: "What services does your agency offer?",
    answer: "We offer comprehensive digital solutions including web development, mobile app development, UI/UX design, digital marketing, SEO optimization, and business intelligence. Our team specializes in creating custom solutions tailored to your specific business needs."
  },
  {
    question: "How long does it typically take to complete a project?",
    answer: "Project timelines vary depending on complexity and scope. A simple website might take 2-4 weeks, while complex web applications can take 2-6 months. We'll provide a detailed timeline during our initial consultation and keep you updated throughout the process."
  },
  {
    question: "What is your development process?",
    answer: "Our process follows five key phases: Discovery & Planning (requirements gathering), Design & Prototyping (wireframes and mockups), Development & Testing (coding and quality assurance), Deployment & Launch (go-live), and Maintenance & Support (ongoing care)."
  },
  {
    question: "Do you provide ongoing support after project completion?",
    answer: "Yes, we offer comprehensive post-launch support including maintenance, updates, security monitoring, and technical support. We also provide training for your team and can help with future enhancements and scaling."
  },
  {
    question: "What technologies do you use?",
    answer: "We use modern, industry-standard technologies including React, Next.js, Node.js, Python, and more. We choose the best technology stack for each project based on requirements, scalability needs, and long-term maintenance considerations."
  },
  {
    question: "How do you handle project communication and updates?",
    answer: "We maintain transparent communication through regular status updates, scheduled meetings, and a dedicated project management platform. You'll have direct access to your project team and receive weekly progress reports."
  },
  {
    question: "What is your pricing structure?",
    answer: "We offer flexible pricing models including fixed-price projects, time-and-materials, and retainer agreements. Pricing depends on project scope, complexity, and timeline. We provide detailed proposals with transparent pricing breakdowns."
  },
  {
    question: "Do you work with startups and small businesses?",
    answer: "Absolutely! We work with businesses of all sizes, from startups to enterprise companies. We understand the unique challenges and budget constraints of smaller businesses and can tailor our solutions accordingly."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section className="py-24 bg-muted/30" id="faq">
      <div className="max-w-container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get answers to common questions about our services and processes
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="border border-border/50 rounded-lg bg-card overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-accent/50 transition-colors"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-semibold text-foreground">
                  {faq.question}
                </span>
                <ChevronDownIcon 
                  className={`w-5 h-5 text-muted-foreground transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional help section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 border border-primary/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Still Have Questions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Can't find the answer you're looking for? Our team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
              >
                Contact Us
              </a>
              <a 
                href="#services" 
                className="inline-flex items-center justify-center px-6 py-3 border border-border font-semibold rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
