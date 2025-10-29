import { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact & Reservations - Gusto Site",
  description:
    "Get in touch with us or make a reservation to experience the best Italian food in Mumbai.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-secondary py-20 md:py-24">
        <div className="container mx-auto px-4 text-center md:px-6">
          <h1 className="font-headline text-4xl font-bold md:text-5xl">
            Contact & Reservations
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We'd love to hear from you. Reach out with any questions or use the
            form below to book your table.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-16 px-4 md:grid-cols-2">
          <div>
            <ContactForm />
          </div>
          <div className="space-y-8">
            <div>
              <h2 className="font-headline text-3xl font-bold">
                Contact Details
              </h2>
              <p className="mt-2 text-muted-foreground">
                Find us at our prime location or drop us a line.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Our Address</h3>
                  <p className="text-muted-foreground">
                    123 Foodie Lane, Bandra West, Mumbai, Maharashtra 400050
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Phone Number</h3>
                  <a
                    href="tel:+911234567890"
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    +91 123 456 7890
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Email Address</h3>
                  <a
                    href="mailto:contact@gustosite.com"
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    contact@gustosite.com
                  </a>
                </div>
              </div>
            </div>
            <div className="h-80 w-full overflow-hidden rounded-lg shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.999668118109!2d72.8277543153924!3d19.06381408709486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9115a385f91%3A0x8ada739ca4138357!2sBandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1678886972413!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map of Gusto Site location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
