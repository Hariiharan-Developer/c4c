import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BookingProvider } from "@/hooks/useBookingState";

export default function MarketingLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <BookingProvider>
      <div className="flex min-h-screen flex-col overflow-x-clip">
        <Header />
        <main className="min-w-0 flex-1 overflow-x-clip">{children}</main>
        <Footer />
        <FloatingActions />
      </div>
    </BookingProvider>
  );
}
