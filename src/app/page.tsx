import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, MapPin, Phone, Mail, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ReviewSummarizer } from "@/components/review-summarizer";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const heroImage = PlaceHolderImages.find((img) => img.id === "hero-bg")!;
const aboutImage = PlaceHolderImages.find((img) => img.id === "about-us")!;
const signatureDishes = [
  PlaceHolderImages.find((img) => img.id === "signature-dish-1")!,
  PlaceHolderImages.find((img) => img.id === "signature-dish-2")!,
  PlaceHolderImages.find((img) => img.id === "signature-dish-3")!,
  PlaceHolderImages.find((img) => img.id === "signature-dish-4")!,
];

const testimonials = [
  {
    name: "Priya S.",
    avatar: "https://i.pravatar.cc/150?img=1",
    review:
      "Absolutely divine! The pasta was cooked to perfection. The ambiance is cozy and inviting. A must-visit!",
    rating: 5,
  },
  {
    name: "Rahul M.",
    avatar: "https://i.pravatar.cc/150?img=2",
    review:
      "Gusto Site exceeded all my expectations. The flavors were authentic and the service was impeccable. Will be back soon!",
    rating: 5,
  },
  {
    name: "Anjali K.",
    avatar: "https://i.pravatar.cc/150?img=3",
    review:
      "A hidden gem in Mumbai! The signature pizza is to die for. Great for a romantic dinner.",
    rating: 4,
  },
  {
    name: "Vikram P.",
    avatar: "https://i.pravatar.cc/150?img=4",
    review:
      "The best Italian food I've had in a long time. The staff is friendly and knowledgeable. Highly recommended.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full md:h-[90vh]">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
          <h1 className="font-headline text-5xl font-bold md:text-7xl">
            Gusto Site
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Authentic Italian Cuisine in the Heart of Mumbai
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="h-14 px-8 text-lg">
              <Link href="/menu">View Menu</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="h-14 bg-accent px-8 text-lg text-accent-foreground hover:bg-accent/90"
            >
              <Link href="/contact#reserve-table">Reserve Table</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:px-6">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-4xl font-bold">Our Story</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              For over a decade, Gusto Site has been a beloved culinary
              destination, born from a passion for authentic Italian flavors and
              warm hospitality. Our journey began with a simple dream: to bring
              the taste of Italy to Mumbai, using time-honored recipes and the
              freshest local ingredients.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              We believe in creating more than just meals; we craft
              experiences. From our handmade pasta to our wood-fired pizzas,
              every dish tells a story of tradition, quality, and love.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/about">
                Learn More <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div className="order-1 h-[500px] w-full overflow-hidden rounded-lg shadow-xl md:order-2 md:h-[600px]">
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              data-ai-hint={aboutImage.imageHint}
              width={800}
              height={1000}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="bg-secondary py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-headline text-4xl font-bold">
              Signature Dishes
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              A taste of our most loved creations.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {signatureDishes.map((dish, index) => (
              <Card
                key={index}
                className="overflow-hidden transition-shadow duration-300 hover:shadow-xl"
              >
                <CardContent className="p-0">
                  <div className="relative h-64 w-full">
                    <Image
                      src={dish.imageUrl}
                      alt={dish.description}
                      data-ai-hint={dish.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-headline text-xl font-bold">
                      {dish.description}
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                      A brief, tempting description of this delicious dish goes
                      here.
                    </p>
                    <p className="mt-4 text-lg font-bold text-primary">₹950</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg">
              <Link href="/menu">
                View Full Menu <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials/Reviews Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-headline text-4xl font-bold">
              What Our Guests Say
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Hear from our satisfied customers.
            </p>
          </div>

          <ReviewSummarizer reviews={testimonials.map((t) => t.review)} />

          <Carousel
            opts={{ align: "start", loop: true }}
            className="mt-12 w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full">
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <Avatar>
                            <AvatarImage
                              src={testimonial.avatar}
                              alt={testimonial.name}
                            />
                            <AvatarFallback>
                              {testimonial.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle>{testimonial.name}</CardTitle>
                            <div className="mt-1 flex items-center">
                              {Array(5)
                                .fill(0)
                                .map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-5 w-5 ${
                                      i < testimonial.rating
                                        ? "fill-primary text-primary"
                                        : "text-muted-foreground"
                                    }`}
                                  />
                                ))}
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">
                          "{testimonial.review}"
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </section>

      {/* Location & Hours Section */}
      <section className="bg-secondary py-20 md:py-32">
        <div className="container mx-auto grid grid-cols-1 gap-12 px-4 md:grid-cols-2 md:px-6">
          <div>
            <h2 className="font-headline text-4xl font-bold">Visit Us</h2>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-6 w-6 text-primary" />
                <div>
                  <h3 className="font-bold">Address</h3>
                  <p className="text-muted-foreground">
                    123 Foodie Lane, Bandra West, Mumbai, Maharashtra 400050
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-6 w-6 text-primary" />
                <div>
                  <h3 className="font-bold">Operating Hours</h3>
                  <p className="text-muted-foreground">
                    Mon-Fri: 12:00 PM - 11:00 PM
                  </p>
                  <p className="text-muted-foreground">
                    Sat-Sun: 11:00 AM - 11:30 PM
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-6 w-6 text-primary" />
                <div>
                  <h3 className="font-bold">Phone</h3>
                  <a
                    href="tel:+911234567890"
                    className="text-muted-foreground hover:text-primary"
                  >
                    +91 123 456 7890
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-6 w-6 text-primary" />
                <div>
                  <h3 className="font-bold">Email</h3>
                  <a
                    href="mailto:contact@gustosite.com"
                    className="text-muted-foreground hover:text-primary"
                  >
                    contact@gustosite.com
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[400px] w-full overflow-hidden rounded-lg shadow-xl">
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
      </section>
    </>
  );
}
