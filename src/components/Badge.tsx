import { Flame, Sparkles } from "lucide-react";

interface BadgeProps {
  text: string;
  variant?: "primary" | "secondary" | "success" | "new" | "bestseller";
  pulse?: boolean;
  className?: string;
}

const variantStyles = {
  primary: "bg-primary/10 text-primary border-primary/20",
  secondary: "bg-secondary/10 text-secondary-dark border-secondary/20",
  success: "bg-whatsapp/10 text-whatsapp-dark border-whatsapp/20",
  new: "bg-accent/10 text-accent border-accent/20",
  bestseller: "bg-secondary/15 text-secondary-dark border-secondary/30",
};

export default function Badge({
  text,
  variant = "primary",
  pulse = false,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold font-heading
        rounded-full border uppercase tracking-wider
        ${variantStyles[variant]}
        ${pulse ? "animate-badge-pulse" : ""}
        ${className}
      `}
    >
      {variant === "bestseller" && <Flame className="w-3.5 h-3.5" />}
      {variant === "new" && <Sparkles className="w-3.5 h-3.5" />}
      {text}
    </span>
  );
}
