interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  light = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""} ${className}`}>
      <h2
        className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
          light ? "text-white" : "text-text-heading"
        }`}
        style={light ? { color: "#FFFFFF" } : undefined}
      >
        {title}
      </h2>
      <div
        className={`w-20 h-1 rounded-full ${centered ? "mx-auto" : ""} mb-4`}
        style={{
          background: "linear-gradient(90deg, var(--color-primary), var(--color-secondary))",
        }}
      />
      {subtitle && (
        <p
          className={`text-lg max-w-2xl ${centered ? "mx-auto" : ""} ${
            light ? "text-text-on-dark/70" : "text-text-body"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
