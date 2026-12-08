import Footer from "@/component/footerComponent";
import Header from "@/component/headerComponent";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col">
      <Header />

      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

      <Footer />
    </div>
  );
}