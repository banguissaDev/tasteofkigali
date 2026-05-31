import { Utensils, UtensilsCrossed, ChefHat } from "lucide-react";

export default function TickerTape() {
  const tickerItems = Array(6).fill([
    { text: "FRESH AND ORGANIC", icon: <Utensils className="w-5 h-5" /> },
    { text: "AUTHENTIC RECIPES", icon: <UtensilsCrossed className="w-5 h-5" /> },
    { text: "OPEN 24 HOURS", icon: <ChefHat className="w-5 h-5" /> },
  ]).flat();

  return (
    <div className="bg-secondary text-text-heading border-y border-text-heading/10 py-3 overflow-hidden relative flex whitespace-nowrap">
      <div className="animate-ticker flex items-center min-w-max">
        {tickerItems.map((item, index) => (
          <div key={index} className="flex items-center gap-4 mx-4">
            <span className="opacity-80">{item.icon}</span>
            <span className="font-heading font-bold text-lg md:text-xl tracking-wider">
              {item.text}
            </span>
          </div>
        ))}
        {/* Duplicate the items for seamless loop */}
        {tickerItems.map((item, index) => (
          <div key={`dup-${index}`} className="flex items-center gap-4 mx-4">
            <span className="opacity-80">{item.icon}</span>
            <span className="font-heading font-bold text-lg md:text-xl tracking-wider">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
