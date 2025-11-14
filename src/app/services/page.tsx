import Footer from "@/components/footer";
import Header from "@/components/header";
import ServicesSection from "@/components/sections/services";

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <div className="py-12 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-secondary">Our Services</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">We offer a wide range of dental services to meet your needs.</p>
          </div>
        </div>
        <ServicesSection />
      </main>
      <Footer />
    </>
  );
}
