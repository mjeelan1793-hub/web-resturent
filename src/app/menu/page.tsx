import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { GlutenFreeIcon, SpicyIcon, VeganIcon } from "@/components/icons";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Menu - Gusto Site",
  description:
    "Explore our delicious menu of authentic Italian starters, main courses, desserts, and beverages.",
};

const menu = {
  starters: [
    {
      name: "Bruschetta al Pomodoro",
      description:
        "Toasted bread with fresh tomatoes, garlic, basil, and olive oil.",
      price: "450",
      tags: ["vegan"],
    },
    {
      name: "Arancini",
      description: "Fried risotto balls stuffed with mozzarella and saffron.",
      price: "550",
      tags: [],
    },
    {
      name: "Caprese Salad",
      description:
        "Fresh mozzarella, tomatoes, and sweet basil with a balsamic glaze.",
      price: "600",
      tags: ["gluten-free"],
    },
  ],
  mainCourse: [
    {
      name: "Spaghetti Carbonara",
      description:
        "Classic pasta with pancetta, egg yolk, pecorino cheese, and black pepper.",
      price: "850",
      tags: [],
    },
    {
      name: "Margherita Pizza",
      description:
        "Traditional pizza with San Marzano tomatoes, fresh mozzarella, basil.",
      price: "750",
      tags: [],
    },
    {
      name: "Risotto ai Funghi",
      description: "Creamy risotto with wild mushrooms and parmesan cheese.",
      price: "900",
      tags: ["gluten-free"],
    },
    {
      name: "Penne all'Arrabbiata",
      description: "Spicy tomato sauce with garlic and red chili peppers.",
      price: "800",
      tags: ["vegan", "spicy"],
    },
  ],
  desserts: [
    {
      name: "Tiramisu",
      description:
        "Coffee-flavoured Italian dessert with ladyfingers and mascarpone cheese.",
      price: "500",
      tags: [],
    },
    {
      name: "Panna Cotta",
      description: "Silky smooth cooked cream with a berry coulis.",
      price: "450",
      tags: ["gluten-free"],
    },
    {
      name: "Chocolate Lava Cake",
      description:
        "Warm chocolate cake with a molten center, served with vanilla gelato.",
      price: "550",
      tags: [],
    },
  ],
  beverages: [
    {
      name: "Espresso",
      description: "Strong, concentrated coffee.",
      price: "200",
      tags: ["vegan", "gluten-free"],
    },
    {
      name: "Fresh Lime Soda",
      description: "Sweet or salted, a refreshing classic.",
      price: "250",
      tags: ["vegan", "gluten-free"],
    },
    {
      name: "Italian Red Wine (Glass)",
      description: "A glass of our house Chianti.",
      price: "600",
      tags: [],
    },
  ],
};

const tagIcons: { [key: string]: React.ReactNode } = {
  vegan: <VeganIcon className="h-5 w-5 text-green-600" title="Vegan" />,
  "gluten-free": (
    <GlutenFreeIcon className="h-5 w-5 text-blue-600" title="Gluten-Free" />
  ),
  spicy: <SpicyIcon className="h-5 w-5 text-red-600" title="Spicy" />,
};

export default function MenuPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-20">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">
          Our Menu
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Crafted with passion, our menu features authentic Italian dishes made
          from the freshest ingredients.
        </p>
      </div>

      <Tabs defaultValue="starters" className="mt-12 w-full">
        <TabsList className="grid h-auto w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="starters" className="py-3 text-base">
            Starters
          </TabsTrigger>
          <TabsTrigger value="mainCourse" className="py-3 text-base">
            Main Course
          </TabsTrigger>
          <TabsTrigger value="desserts" className="py-3 text-base">
            Desserts
          </TabsTrigger>
          <TabsTrigger value="beverages" className="py-3 text-base">
            Beverages
          </TabsTrigger>
        </TabsList>

        {Object.entries(menu).map(([category, items]) => (
          <TabsContent key={category} value={category}>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {items.map((item, index) => (
                <Card key={index} className="flex flex-col">
                  <CardContent className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between">
                        <h3 className="pr-4 font-headline text-2xl font-bold">
                          {item.name}
                        </h3>
                        <p className="whitespace-nowrap text-xl font-bold text-primary">
                          ₹{item.price}
                        </p>
                      </div>
                      <p className="mt-2 text-muted-foreground italic">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                      {item.tags.map((tag) => (
                        <div key={tag} className="flex items-center gap-1">
                          {tagIcons[tag]}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
