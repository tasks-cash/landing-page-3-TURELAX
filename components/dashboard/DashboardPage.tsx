import DashboardHeader from "@/components/dashboard/DashboardHeader";

type DashboardPageProps = {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
};

export default function DashboardPage({ title, subtitle, children }: DashboardPageProps) {
  return (
    <>
      <DashboardHeader title={title} subtitle={subtitle} />
      <div className="flex-1 overflow-y-auto p-6">
        {children ?? (
          <div className="glass-card flex h-64 items-center justify-center">
            <p className="text-slate-500">This section is ready for integration with your backend.</p>
          </div>
        )}
      </div>
    </>
  );
}
