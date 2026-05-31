import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "whatsapp" | "directions" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface CTAButtonProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  icon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-dark shadow-none",
  secondary:
    "bg-secondary text-text-heading hover:bg-secondary-dark shadow-none",
  whatsapp:
    "bg-whatsapp text-white hover:bg-whatsapp-dark shadow-none",
  directions:
    "bg-text-heading text-white hover:bg-black shadow-none",
  outline:
    "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  ghost:
    "text-primary hover:bg-primary/10",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-2 text-sm",
  md: "px-6 py-2.5 text-base",
  lg: "px-8 py-3 text-lg",
};

export default function CTAButton({
  href,
  variant = "primary",
  size = "md",
  children,
  className = "",
  external = false,
  icon,
}: CTAButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-heading tracking-wide rounded-full transition-colors duration-200 cursor-pointer uppercase";

  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedStyles}
      >
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={combinedStyles}>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </Link>
  );
}
