import Image from "next/image";
import { Metadata } from "next";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us - Gusto Site",
  description:
    "Learn about the story, mission, and team behind Gusto Site, Mumbai's favorite Italian restaurant.",
};

const chefImage = PlaceHolderImages.find((img) => img.id === "chef-profile")!;
const galleryImages = PlaceHolderImages.filter((img) =>
  img.id.startsWith("gallery-")
);

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-secondary py-20 md:py-24">
        <div className="container mx-auto px-4 text-center md:px-6">
          <h1 className="font-headline text-4xl font-bold md:text-5xl">
            About Gusto
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
            More than a restaurant, we are a family dedicated to sharing the
            warmth of Italian hospitality.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:px-6">
          <div className="h-[500px] w-full overflow-hidden rounded-lg shadow-lg">
            <Image
              src="https://picsum.photos/seed/about-story/800/1000"
              alt="Restaurant interior"
              data-ai-hint="restaurant interior"
              width={800}
              height={1000}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-headline text-3xl font-bold">
              A Decade of Deliciousness
            </h2>
            <p className="mt-4 text-muted-foreground">
              Founded in 2014, Gusto Site was born from a simple yet profound
              love for Italian food. Our founder, Marco Bianchi, brought his
              family's generations-old recipes from Naples to the vibrant
              streets of Mumbai. His vision was to create a place where people
              could not only eat well but also feel at home.
            </p>
            <p className="mt-4 text-muted-foreground">
              From our humble beginnings as a small trattoria, we have grown
              into a culinary landmark, known for our commitment to quality,
              authenticity, and a welcoming atmosphere. We source our
              ingredients locally whenever possible, ensuring every dish is
              fresh, flavorful, and made with love.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-secondary py-20 md:py-24">
        <div className="container mx-auto px-4 text-center md:px-6">
          <h2 className="font-headline text-3xl font-bold">
            Our Mission & Values
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
            To create unforgettable dining experiences by serving authentic
            Italian cuisine with genuine hospitality, celebrating food, family,
            and community in every dish.
          </p>
        </div>
      </section>

      {/* Chef Profile */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto flex flex-col items-center gap-8 px-4 text-center md:px-6">
          <h2 className="font-headline text-3xl font-bold">
            Meet Our Head Chef
          </h2>
          <Card className="max-w-md overflow-hidden">
            <CardContent className="p-0">
              <Image
                src={chefImage.imageUrl}
                alt={chefImage.description}
                data-ai-hint={chefImage.imageHint}
                width={500}
                height={500}
                className="w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-headline text-2xl font-bold">
                  Chef Isabella Rossi
                </h3>
                <p className="mt-2 text-primary">Executive Chef</p>
                <p className="mt-4 text-muted-foreground">
                  With over 15 years of experience in Michelin-starred kitchens
                  across Italy, Chef Isabella brings a modern twist to
                  traditional dishes, creating a menu that is both innovative
                  and comforting.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-secondary py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">
              A Glimpse of Gusto
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Explore the ambiance, the dishes, and the moments that make us
              special.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className={`overflow-hidden rounded-lg shadow-lg ${
                  index === 1 || index === 4 ? "row-span-2" : ""
                }`}
              >
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  data-ai-hint={image.imageHint}
                  width={600}
                  height={index === 1 || index === 4 ? 800 : 400}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
