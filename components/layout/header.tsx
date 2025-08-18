import Link from 'next/link';
import { Button } from '../ui/button';

export default function Header() {
  return (
    <header className="bg-background shadow-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold text-foreground">Agency CMS</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/marketing" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="/components-demo" className="text-muted-foreground hover:text-foreground transition-colors">
              Components
            </Link>
            <Link href="/marketing" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/marketing" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost">
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button>
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
