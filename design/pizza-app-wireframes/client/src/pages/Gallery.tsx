import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";

export default function Gallery() {
  const [, setLocation] = useLocation();

  const pizzas = [
    { name: "Margherita", level: "Novice", locked: false },
    { name: "Pepperoni", level: "Novice", locked: false },
    { name: "Mushroom", level: "Intermediate", locked: false },
    { name: "BBQ Chicken", level: "Novice", locked: false },
    { name: "Veggie Supreme", level: "Intermediate", locked: false },
    { name: "White Pizza", level: "Intermediate", locked: false },
    { name: "Burrata & Prosciutto", level: "Pro", locked: true },
    { name: "Fig & Goat Cheese", level: "Pro", locked: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b border-gray-300 bg-white">
        <div className="container py-4 flex items-center justify-between">
          <div className="font-bold text-lg">🍕 PizzaApp</div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm">❤️ Favorites</Button>
            <Button variant="ghost" size="sm">⚙️</Button>
          </div>
        </div>
      </div>

      <div className="container py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">What pizza do you dream about?</h1>
          <p className="text-gray-600 mb-4">Browse our gallery and start with the end in mind</p>
          
          {/* Search & Filters */}
          <div className="flex gap-2 mb-4">
            <Input placeholder="Search pizzas..." className="flex-1" />
            <Button variant="outline">🔍</Button>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm">All</Button>
            <Button variant="outline" size="sm">Novice</Button>
            <Button variant="outline" size="sm">Intermediate</Button>
            <Button variant="outline" size="sm">Pro</Button>
          </div>
        </div>

        {/* Pizza Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {pizzas.map((pizza, i) => (
            <Card 
              key={i} 
              className={`overflow-hidden cursor-pointer hover:shadow-lg transition-shadow ${pizza.locked ? 'opacity-60' : ''}`}
              onClick={() => pizza.locked ? setLocation("/paywall") : setLocation("/detail")}
            >
              <div className="bg-gray-200 aspect-square flex items-center justify-center text-gray-400 relative">
                [Pizza Photo]
                {pizza.locked && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="text-white text-2xl">🔒</div>
                  </div>
                )}
              </div>
              <div className="p-3">
                <div className="font-medium">{pizza.name}</div>
                <div className="text-xs text-gray-500">{pizza.level}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-300 py-3">
          <div className="container flex justify-around">
            <Button variant="ghost" className="flex flex-col items-center gap-1">
              <div>🍕</div>
              <div className="text-xs">Gallery</div>
            </Button>
            <Button variant="ghost" className="flex flex-col items-center gap-1" onClick={() => setLocation("/calculator")}>
              <div>🧮</div>
              <div className="text-xs">Calculator</div>
            </Button>
            <Button variant="ghost" className="flex flex-col items-center gap-1">
              <div>❤️</div>
              <div className="text-xs">Favorites</div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
