import { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import MotionSection from "@/components/motion/MotionSection";

type SectionHeaderProps = {
  label: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeader({
  label,
  title,
  description,
  align = "center",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <MotionSection className={`mb-16 md:mb-20 ${alignClass}`}>
      <span className="section-label">
        <Sparkles className="h-3 w-3" />
        {label}
      </span>
      <h2 className="section-title mt-6 text-white">{title}</h2>
      {description && (
        <p className="mt-5 text-lg leading-relaxed text-slate-400 md:text-xl">{description}</p>
      )}
    </MotionSection>
  );
}
