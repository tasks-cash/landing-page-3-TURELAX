import { Quote } from "lucide-react";

type TestimonialCardProps = {
  quote: string;
  author: string;
  role: string;
  company: string;
};

export default function TestimonialCard({ quote, author, role, company }: TestimonialCardProps) {
  return (
    <blockquote className="flex h-full flex-col rounded-2xl border border-white/[0.07] bg-[#131A2B]/80 p-6">
      <Quote className="h-8 w-8 text-violet-500/40" />
      <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">&ldquo;{quote}&rdquo;</p>
      <footer className="mt-6 border-t border-white/[0.05] pt-4">
        <p className="font-semibold text-white">{author}</p>
        <p className="text-xs text-slate-500">
          {role}, {company}
        </p>
      </footer>
    </blockquote>
  );
}
