import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";

export default function Planner() {
  const [, setLocation] = useLocation();

  const steps = [
    { time: "2:00 PM", title: "Start making dough", desc: "Mix flour, water, salt, and yeast" },
    { time: "2:15 PM", title: "Knead dough", desc: "Knead for 10 minutes until smooth" },
    { time: "2:30 PM", title: "First rise", desc: "Cover and let rest for 24 hours" },
    { time: "2:30 PM (Next Day)", title: "Ball dough", desc: "Divide into 4 balls and shape" },
    { time: "6:00 PM", title: "Final rise", desc: "Let balls rest for 1 hour" },
    { time: "6:45 PM", title: "Preheat oven", desc: "Heat to 500°F (or max temp)" },
    { time: "7:00 PM", title: "Bake pizzas!", desc: "Stretch, top, and bake 8-10 min" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="border-b border-gray-300 bg-white">
        <div className="container py-4 flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => setLocation("/calculator")}>
            ← Back
          </Button>
          <div className="font-bold text-lg">Your Pizza Plan</div>
        </div>
      </div>

      <div className="container py-6 max-w-2xl">
        {/* Summary */}
        <Card className="p-6 mb-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3 mb-4">
            <div className="text-3xl">🎯</div>
            <div>
              <div className="font-bold text-lg">Ready to eat: Tomorrow at 7:00 PM</div>
              <div className="text-sm text-gray-600">Total time: 28.5 hours (mostly waiting!)</div>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            We've worked backwards from your target time. Follow these steps:
          </div>
        </Card>

        {/* Timeline */}
        <div className="space-y-4 mb-6">
          {steps.map((step, i) => (
            <Card key={i} className="p-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full border-2 border-gray-800 flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-500 mb-1">{step.time}</div>
                  <div className="font-bold mb-1">{step.title}</div>
                  <div className="text-sm text-gray-600">{step.desc}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button className="w-full py-6">
            🔔 Set Reminder for First Step
          </Button>
          <Button variant="outline" className="w-full">
            Save This Plan
          </Button>
          <Button variant="ghost" className="w-full" onClick={() => setLocation("/gallery")}>
            Back to Gallery
          </Button>
        </div>
      </div>
    </div>
  );
}
