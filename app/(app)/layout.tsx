import { TabBar } from "@/components/TabBar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-primary pb-20">
      {children}
      <TabBar />
    </div>
  );
}
