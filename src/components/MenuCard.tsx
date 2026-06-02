import Image from "next/image";
import { MenuItem } from "@/data/menu-data";
import { formatPrice } from "@/data/menu-data";
import { siteConfig } from "@/data/site-config";

interface MenuCardProps {
  item: MenuItem;
  index?: number;
}

export default function MenuCard({ item }: MenuCardProps) {
  const orderMessage = `Hi! I'd like to order ${item.name} (${formatPrice(item.price)}) from The Time Restaurant Kigali`;
  const orderLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(orderMessage)}`;

  return (
    <a 
      href={orderLink}
      target="_blank"
      rel="noopener noreferrer"
      className="block group bg-surface border border-border-light/40 rounded-[1.5rem] overflow-hidden transition-transform duration-300 hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-primary/30"
    >
      {/* Image container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden p-2 pb-0">
        <div className="relative w-full h-full rounded-t-[1.2rem] overflow-hidden bg-white/5">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary/10">
              <span className="text-primary font-heading font-bold text-lg uppercase tracking-wider">THE TIME</span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 text-left">
        <h4 className="font-heading text-secondary text-xs uppercase tracking-widest mb-1">
          {item.category}
        </h4>
        <h3 className="font-heading text-white text-2xl uppercase tracking-wider leading-tight mb-2 group-hover:text-primary transition-colors">
          {item.name}
        </h3>
        <p className="text-white/60 text-sm leading-snug mb-4 line-clamp-3">
          {item.description}
        </p>
        
        <div className="font-heading text-secondary text-lg border-t border-white/10 pt-4 flex items-center justify-between">
          <span>{formatPrice(item.price)}</span>
          <span className="text-xs text-white/40 group-hover:text-primary transition-colors uppercase tracking-widest font-heading font-medium">Order Now →</span>
        </div>
      </div>
    </a>
  );
}

