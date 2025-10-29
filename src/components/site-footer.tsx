import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { Icons } from "./icons";
import { Separator } from "./ui/separator";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-secondary">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="mb-4 inline-flex items-center gap-2">
              <Icons.logo className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-bold text-foreground">
                Gusto Site
              </span>
            </Link>
            <p className="max-w-xs text-muted-foreground">
              Authentic Italian cuisine in the heart of Mumbai.
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-headline text-lg font-bold">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/menu" className="hover:text-primary">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#reserve-table"
                  className="hover:text-primary"
                >
                  Reserve a Table
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-headline text-lg font-bold">
              Contact Us
            </h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>123 Foodie Lane, Mumbai, India</li>
              <li>
                <a href="tel:+911234567890" className="hover:text-primary">
                  +91 123 456 7890
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@gustosite.com"
                  className="hover:text-primary"
                >
                  contact@gustosite.com
                </a>
              </li>
            </ul>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Gusto Site. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
