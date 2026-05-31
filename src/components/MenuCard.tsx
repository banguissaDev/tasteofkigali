import Image from "next/image";
import { MenuItem } from "@/data/menu-data";
import { formatPrice } from "@/data/menu-data";
import { siteConfig } from "@/data/site-config";

interface MenuCardProps {
  item: MenuItem;
  index?: number;
}

export default function MenuCard({ item }: MenuCardProps) {
  const orderMessage = `Hi! I'd like to order ${item.name} (${formatPrice(item.price)}) from Taste of Kigali`;
  const orderLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(orderMessage)}`;

  return (
    <a 
      href={orderLink}
      target="_blank"
      rel="noopener noreferrer"
      className="block group bg-primary rounded-[1.5rem] overflow-hidden transition-transform duration-300 hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-secondary/50"
    >
      {/* Image container: ~60% of the card height. Let's use an aspect ratio. */}
      <div className="relative aspect-[4/3] w-full overflow-hidden p-2 pb-0">
        <div className="relative w-full h-full rounded-t-[1.2rem] overflow-hidden bg-white/10">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 text-left">
        <h4 className="font-heading text-secondary text-sm sm:text-base uppercase tracking-wider mb-1">
          {item.category}
        </h4>
        <h3 className="font-heading text-white text-2xl sm:text-3xl uppercase tracking-tight leading-tight mb-2">
          {item.name}
        </h3>
        <p className="text-white/80 text-sm leading-snug mb-4 line-clamp-3">
          Enjoy a satisfying dish with traditional flavors, prepared fresh for you. {item.description}
        </p>
        
        <div className="font-heading text-secondary text-xl border-t border-white/20 pt-4">
          {formatPrice(item.price)}
        </div>
      </div>
    </a>
  );
}
