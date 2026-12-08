type SectionTitleProps = {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  width?: "immersive" | "balanced";
};

export default function SectionTitle({
  label,
  title,
  description,
  align = "center",
  width = "immersive",
}: SectionTitleProps) {
  const widthClass =
    align === "center"
      ? width === "balanced"
        ? "text-center mx-auto max-w-4xl"
        : "text-center mx-auto max-w-none"
      : "text-left max-w-none";
  const alignClass = widthClass;

  return (
    <div className={alignClass}>
      <span className="section-label">{label}</span>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
