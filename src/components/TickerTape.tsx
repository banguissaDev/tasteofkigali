import { Utensils, Sparkles, Flame, Music, GlassWater } from "lucide-react";

export default function TickerTape() {
  const tickerItems = Array(3).fill([
    { text: "EAST TO WEST FUSION", icon: <Utensils className="w-5 h-5" /> },
    { text: "AUTHENTIC CHINESE CUISINE", icon: <Sparkles className="w-5 h-5" /> },
    { text: "ARTISANAL PIZZAS", icon: <Flame className="w-5 h-5" /> },
    { text: "PREMIUM CHARCOAL GRILLS", icon: <Flame className="w-5 h-5" /> },
    { text: "VIBRANT SALSA NIGHTS", icon: <Music className="w-5 h-5" /> },
    { text: "SIGNATURE MIXOLOGY", icon: <GlassWater className="w-5 h-5" /> },
  ]).flat();

  return (
    <div className="bg-secondary text-bg-dark border-y border-secondary-dark/10 py-3 overflow-hidden relative flex whitespace-nowrap">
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

