import Footer from "@/components/footer";
import Header from "@/components/header";
import Cta from "@/components/sections/cta";

export default function BookingPage() {
  return (
    <>
      <Header />
      <main>
         <div className="py-12 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-secondary">Book an Appointment</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">Ready to schedule your visit? Use the information below to book your appointment.</p>
          </div>
        </div>
        <Cta />
      </main>
      <Footer />
    </>
  );
}
