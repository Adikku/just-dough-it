import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";

export default function PizzaDetail() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b border-gray-300 bg-white">
        <div className="container py-4 flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => setLocation("/gallery")}>
            ← Back
          </Button>
          <div className="font-bold text-lg">Margherita Classica</div>
        </div>
      </div>

      <div className="container py-6 max-w-2xl">
        {/* Hero Image */}
        <div className="bg-gray-200 aspect-video rounded-lg mb-6 flex items-center justify-center text-gray-400 text-lg">
          [Large Pizza Photo]
        </div>

        {/* Pizza Info */}
        <Card className="p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold mb-2">Margherita Classica</h1>
              <p className="text-gray-600 mb-2">
                The timeless Italian classic. Simple ingredients, perfect technique, unforgettable flavor.
              </p>
            </div>
            <Button variant="ghost" size="icon">❤️</Button>
          </div>

          <div className="flex gap-4 mb-6">
            <div className="flex items-center gap-2 text-sm">
              <span>🌱</span>
              <span>Novice</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span>☀️</span>
              <span>Summer evenings</span>
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-bold mb-3">The Vision:</h3>
            <ul className="space-y-2 text-sm">
              <li>• San Marzano tomatoes</li>
              <li>• Fresh mozzarella</li>
              <li>• Fresh basil</li>
              <li>• Extra virgin olive oil</li>
              <li>• Sea salt</li>
            </ul>
          </div>
        </Card>

        {/* CTA */}
        <Button 
          className="w-full py-6 text-lg" 
          onClick={() => setLocation("/calculator")}
        >
          Make This Pizza →
        </Button>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-500">
            We'll calculate the perfect dough and plan your timing
          </p>
        </div>
      </div>
    </div>
  );
}
