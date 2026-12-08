import { Shield, Lock, Award, Headphones } from "lucide-react";

const badges = [
  { icon: Shield, label: "Secure Development" },
  { icon: Lock, label: "Data Protection" },
  { icon: Award, label: "Quality Assured" },
  { icon: Headphones, label: "Dedicated Support" },
];

export default function TrustBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
      {badges.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-2 text-slate-400">
          <Icon className="h-5 w-5 text-violet-400" />
          <span className="text-sm font-medium">{label}</span>
        </div>
      ))}
    </div>
  );
}
