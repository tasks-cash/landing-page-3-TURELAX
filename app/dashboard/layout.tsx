export default function DashboardRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-[#111827] text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div className="relative">{children}</div>
    </div>
  );
}
