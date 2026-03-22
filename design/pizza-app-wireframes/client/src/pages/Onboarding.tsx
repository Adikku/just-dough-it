import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";

export default function Onboarding() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Pizza App Wireframes</h1>
          <p className="text-gray-600">Low-Fidelity User Flow Mockups</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Screen 1: Welcome */}
          <Card className="p-6 border-2 border-gray-300">
            <div className="text-xs text-gray-500 mb-4">SCREEN 1/3</div>
            <div className="border-2 border-dashed border-gray-300 aspect-square mb-4 flex items-center justify-center text-gray-400">
              [Illustration: End to Beginning]
            </div>
            <h2 className="text-lg font-bold mb-2">Start with the end in mind</h2>
            <p className="text-sm text-gray-600 mb-4">
              Most pizza apps start with flour. We start with the pizza you want to make.
            </p>
            <div className="border-2 border-gray-800 rounded px-4 py-2 text-center font-medium">
              Let's Go →
            </div>
          </Card>

          {/* Screen 2: Skill Level */}
          <Card className="p-6 border-2 border-gray-300">
            <div className="text-xs text-gray-500 mb-4">SCREEN 2/3</div>
            <h2 className="text-lg font-bold mb-4">What's your pizza experience?</h2>
            <div className="space-y-3">
              <div className="border-2 border-gray-300 rounded p-3 text-center hover:border-gray-800 cursor-pointer">
                <div className="font-medium">🌱 Novice</div>
                <div className="text-xs text-gray-500">Just starting out</div>
              </div>
              <div className="border-2 border-gray-300 rounded p-3 text-center hover:border-gray-800 cursor-pointer">
                <div className="font-medium">🍕 Intermediate</div>
                <div className="text-xs text-gray-500">Made a few pizzas</div>
              </div>
              <div className="border-2 border-gray-300 rounded p-3 text-center hover:border-gray-800 cursor-pointer">
                <div className="font-medium">👨‍🍳 Pro</div>
                <div className="text-xs text-gray-500">Home pizza master</div>
              </div>
            </div>
          </Card>

          {/* Screen 3: First Impressions */}
          <Card className="p-6 border-2 border-gray-300">
            <div className="text-xs text-gray-500 mb-4">SCREEN 3/3</div>
            <h2 className="text-lg font-bold mb-4">Here are 3 pizzas perfect for you</h2>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border border-gray-300 rounded overflow-hidden">
                  <div className="bg-gray-200 aspect-video flex items-center justify-center text-gray-400 text-xs">
                    [Pizza Photo {i}]
                  </div>
                  <div className="p-2">
                    <div className="font-medium text-sm">Pizza Name</div>
                    <div className="text-xs text-gray-500">Novice</div>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4" onClick={() => setLocation("/gallery")}>
              Explore More
            </Button>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" onClick={() => setLocation("/gallery")}>
            Skip to Gallery Flow →
          </Button>
        </div>
      </div>
    </div>
  );
}
