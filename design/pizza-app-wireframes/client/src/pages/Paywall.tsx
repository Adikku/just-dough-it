import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";

export default function Paywall() {
  const [, setLocation] = useLocation();

  const premiumPizzas = [
    "Burrata & Prosciutto",
    "Fig & Goat Cheese",
    "Truffle & Mushroom",
    "Smoked Salmon & Dill",
    "Butternut Squash & Sage",
    "Duck Confit & Orange",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b border-gray-300 bg-white">
        <div className="container py-4 flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => setLocation("/gallery")}>
            ← Back
          </Button>
          <div className="font-bold text-lg">Unlock Premium</div>
        </div>
      </div>

      <div className="container py-6 max-w-2xl">
        {/* Hero */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🍕✨</div>
          <h1 className="text-3xl font-bold mb-3">Unlock More Dream Pizzas</h1>
          <p className="text-gray-600">
            Get access to 15+ premium recipes, including seasonal specials and advanced techniques
          </p>
        </div>

        {/* Preview Grid */}
        <Card className="p-6 mb-6">
          <h3 className="font-bold mb-4">Premium Pizzas Include:</h3>
          <div className="grid grid-cols-2 gap-3">
            {premiumPizzas.map((pizza, i) => (
              <div key={i} className="border border-gray-300 rounded overflow-hidden relative">
                <div className="bg-gray-200 aspect-video flex items-center justify-center text-gray-400 text-xs">
                  [Photo]
                </div>
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-white text-2xl">🔒</div>
                </div>
                <div className="p-2 bg-white">
                  <div className="font-medium text-sm">{pizza}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Features */}
        <Card className="p-6 mb-6">
          <h3 className="font-bold mb-4">What You Get:</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="text-xl">✅</div>
              <div>
                <div className="font-medium">15+ Premium Pizzas</div>
                <div className="text-sm text-gray-600">Seasonal specials and advanced recipes</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-xl">✅</div>
              <div>
                <div className="font-medium">All Calculator Features</div>
                <div className="text-sm text-gray-600">Full access to advanced dough controls</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-xl">✅</div>
              <div>
                <div className="font-medium">Future Updates</div>
                <div className="text-sm text-gray-600">New recipes added regularly</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-xl">✅</div>
              <div>
                <div className="font-medium">No Ads, Ever</div>
                <div className="text-sm text-gray-600">Clean, joyful experience</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Pricing */}
        <Card className="p-6 mb-6 border-2 border-blue-500 bg-blue-50">
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">$3.99</div>
            <div className="text-sm text-gray-600 mb-4">One-time purchase • Yours forever</div>
            <Button className="w-full py-6 text-lg">
              Unlock Now
            </Button>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center space-y-2">
          <Button variant="link" className="text-sm text-gray-500">
            Restore Purchase
          </Button>
          <div className="text-xs text-gray-400">
            Secure payment • Cancel anytime
          </div>
        </div>
      </div>
    </div>
  );
}
