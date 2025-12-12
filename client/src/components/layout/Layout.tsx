import MobileNav from "./MobileNav";
import Header from "./Header";
import { Toaster } from "@/components/ui/toaster";

interface LayoutProps {
  children: React.ReactNode;
  headerTitle?: string;
  headerSubtitle?: string;
  hideHeader?: boolean;
}

export default function Layout({ 
  children, 
  headerTitle, 
  headerSubtitle,
  hideHeader = false 
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-background font-sans pb-20">
      {!hideHeader && <Header title={headerTitle} subtitle={headerSubtitle} />}
      <main className="container px-4 py-6 md:px-6 md:py-8 max-w-4xl mx-auto animate-in fade-in duration-500">
        {children}
      </main>
      <MobileNav />
      <Toaster />
    </div>
  );
}
