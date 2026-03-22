import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Calculator() {
  const [, setLocation] = useLocation();
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="border-b border-gray-300 bg-white">
        <div className="container py-4 flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => setLocation("/detail")}>
            ← Back
          </Button>
          <div className="font-bold text-lg">Dough Calculator</div>
        </div>
      </div>

      <div className="container py-6 max-w-2xl">
        {/* Context Banner */}
        <Card className="p-4 mb-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <div className="text-2xl">🍕</div>
            <div>
              <div className="font-medium">Making: Margherita Classica</div>
              <div className="text-sm text-gray-600">Neapolitan style • 65% hydration</div>
            </div>
          </div>
        </Card>

        {/* Basic Inputs */}
        <Card className="p-6 mb-4">
          <h2 className="font-bold mb-4">Basic Settings</h2>
          
          <div className="space-y-4">
            <div>
              <Label>Number of Pizzas</Label>
              <div className="flex items-center gap-2 mt-2">
                <Button variant="outline" size="sm">-</Button>
                <Input type="number" value="4" className="text-center w-20" />
                <Button variant="outline" size="sm">+</Button>
              </div>
            </div>

            <div>
              <Label>Pizza Size</Label>
              <div className="grid grid-cols-4 gap-2 mt-2">
                <Button variant="outline" size="sm">10"</Button>
                <Button variant="outline" size="sm" className="border-2 border-gray-800">12"</Button>
                <Button variant="outline" size="sm">14"</Button>
                <Button variant="outline" size="sm">16"</Button>
              </div>
            </div>

            <div>
              <Label>When do you want to eat?</Label>
              <Input type="datetime-local" className="mt-2" />
            </div>
          </div>
        </Card>

        {/* Advanced Toggle */}
        <Button 
          variant="ghost" 
          className="w-full mb-4"
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          {showAdvanced ? "▼" : "▶"} Advanced Options
        </Button>

        {/* Advanced Inputs */}
        {showAdvanced && (
          <Card className="p-6 mb-6">
            <h2 className="font-bold mb-4">Advanced Settings</h2>
            
            <div className="space-y-4">
              <div>
                <Label>Hydration %</Label>
                <Input type="number" value="65" className="mt-2" />
              </div>

              <div>
                <Label>Fermentation Time (hours)</Label>
                <Input type="number" value="24" className="mt-2" />
              </div>

              <div>
                <Label>Yeast Type</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <Button variant="outline" size="sm">Fresh</Button>
                  <Button variant="outline" size="sm" className="border-2 border-gray-800">Dry</Button>
                  <Button variant="outline" size="sm">Sourdough</Button>
                </div>
              </div>

              <div>
                <Label>Room Temperature (°F)</Label>
                <Input type="number" value="70" className="mt-2" />
              </div>
            </div>
          </Card>
        )}

        {/* Results */}
        <Card className="p-6 mb-6 bg-green-50 border-green-200">
          <h2 className="font-bold mb-4">Your Dough Recipe</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Flour</span>
              <span className="font-bold text-lg">640g</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Water</span>
              <span className="font-bold text-lg">416g</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Salt</span>
              <span className="font-bold text-lg">19g</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Yeast</span>
              <span className="font-bold text-lg">2g</span>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="space-y-3">
          <Button className="w-full py-6" onClick={() => setLocation("/planner")}>
            Plan My Time →
          </Button>
          <Button variant="outline" className="w-full">
            Save Recipe
          </Button>
        </div>
      </div>
    </div>
  );
}
