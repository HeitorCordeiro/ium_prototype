import Header from "@/components/common/header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 size-full max-w-7xl mx-auto">
      <Header />
      <div className="mt-20">{children}</div>
    </div>
  );
}
