import Footer from "@/components/footer";
import Header from "@/components/header";

export default function TestimonialsPage() {
  return (
    <>
      <Header />
      <main>
        <div className="py-12 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-secondary">Testimonials</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">See what our happy patients are saying about their experience at TRUSMILE.</p>
          </div>
        </div>
        <div className="py-12 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {/* Placeholder for testimonials */}
                    <div className="p-6 border rounded-lg">
                        <p className="text-muted-foreground">"The best dental care I have ever experienced! Professional, courteous, and friendly staff made me feel like family... would highly recommend to anyone!"</p>
                        <p className="mt-4 font-bold">- John Doe</p>
                    </div>
                    <div className="p-6 border rounded-lg">
                        <p className="text-muted-foreground">"I was so nervous about my dental procedure, but the team at TRUSMILE was so supportive and made me feel at ease. The results are amazing!"</p>
                        <p className="mt-4 font-bold">- Jane Smith</p>
                    </div>
                    <div className="p-6 border rounded-lg">
                        <p className="text-muted-foreground">"My kids love going to the dentist now! The team is fantastic with children and makes the experience fun and stress-free."</p>
                        <p className="mt-4 font-bold">- Sarah Johnson</p>
                    </div>
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
