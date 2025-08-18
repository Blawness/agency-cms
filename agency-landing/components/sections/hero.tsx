import { ArrowRightIcon, CodeIcon, PaletteIcon, TrendingUpIcon } from "lucide-react";
import { ReactNode } from "react";

import { cn } from "../ui/utils";

import { Badge } from "../ui/badge";
import { Button, type ButtonProps } from "../ui/button";
import { Section } from "../ui/section";

interface HeroButtonProps {
  href: string;
  text: string;
  variant?: ButtonProps["variant"];
  icon?: ReactNode;
  iconRight?: ReactNode;
}

interface HeroProps {
  title?: string;
  description?: string;
  badge?: ReactNode | false;
  buttons?: HeroButtonProps[] | false;
  className?: string;
}

export default function Hero({
  title = "Transform Your Business with Stunning Digital Solutions",
  description = "We're a full-service digital agency specializing in web development, design, and digital marketing. We create websites that not only look amazing but drive real business results.",
  badge = (
    <Badge variant="outline" className="animate-appear">
      <span className="text-muted-foreground">
        🚀 Ready to launch your next project?
      </span>
      <a href="#contact" className="flex items-center gap-1">
        Get started
        <ArrowRightIcon className="size-3" />
      </a>
    </Badge>
  ),
  buttons = [
    {
      href: "#contact",
      text: "Start Your Project",
      variant: "default",
      icon: <CodeIcon className="mr-2 size-4" />,
    },
    {
      href: "#portfolio",
      text: "View Our Work",
      variant: "outline",
      icon: <PaletteIcon className="mr-2 size-4" />,
    },
  ],
  className,
}: HeroProps) {
  return (
    <Section
      className={cn(
        "fade-bottom overflow-hidden pb-0 sm:pb-0 md:pb-0",
        className,
      )}
    >
      <div className="max-w-container mx-auto flex flex-col gap-12 pt-16 sm:gap-24">
        <div className="flex flex-col items-center gap-6 text-center sm:gap-12">
          {badge !== false && badge}
          <h1 className="animate-appear from-foreground to-foreground dark:to-muted-foreground relative z-10 inline-block bg-linear-to-r bg-clip-text text-4xl leading-tight font-semibold text-balance text-transparent drop-shadow-2xl sm:text-6xl sm:leading-tight md:text-8xl md:leading-tight">
            {title}
          </h1>
          <p className="text-md animate-appear text-muted-foreground relative z-10 max-w-[740px] font-medium text-balance opacity-0 delay-100 sm:text-xl">
            {description}
          </p>
          {buttons !== false && buttons.length > 0 && (
            <div className="animate-appear relative z-10 flex justify-center gap-4 opacity-0 delay-300">
              {buttons.map((button, index) => (
                <Button
                  key={index}
                  variant={button.variant || "default"}
                  size="lg"
                  asChild
                >
                  <a href={button.href}>
                    {button.icon}
                    {button.text}
                    {button.iconRight}
                  </a>
                </Button>
              ))}
            </div>
          )}
        </div>

        {/* Agency Features Preview */}
        <div className="animate-appear opacity-0 delay-500 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6 rounded-lg border border-border/50 bg-card/50">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <CodeIcon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Web Development</h3>
            <p className="text-sm text-muted-foreground">Custom websites and web applications built with modern technologies</p>
          </div>
          
          <div className="text-center p-6 rounded-lg border border-border/50 bg-card/50">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <PaletteIcon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">UI/UX Design</h3>
            <p className="text-sm text-muted-foreground">Beautiful, intuitive designs that enhance user experience</p>
          </div>
          
          <div className="text-center p-6 rounded-lg border border-border/50 bg-card/50">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUpIcon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Digital Marketing</h3>
            <p className="text-sm text-muted-foreground">Strategic marketing solutions that drive growth and engagement</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
