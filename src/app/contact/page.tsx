
import Footer from "@/components/footer";
import Header from "@/components/header";
import Cta from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// We are defining and accepting the props but not using them.
// This is the correct way to handle this in Next.js to avoid the "params are being enumerated" error.
type ContactPageProps = {
  params: Record<string, string>;
  searchParams: Record<string, string | string[] | undefined>;
};
export default function ContactPage(props: ContactPageProps) {
  return (
    <>
      <Header />
      <main>
        <div className="py-12 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-secondary">Contact Us</h1>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">We'd love to hear from you. Send us a message and we'll get back to you as soon as possible.</p>
            </div>
            <div className="max-w-xl mx-auto mt-12">
              <form className="space-y-4">
                <Input type="text" placeholder="Your Name" className="h-12"/>
                <Input type="email" placeholder="Your Email" className="h-12"/>
                <Textarea placeholder="Your Message" rows={6}/>
                <Button type="submit" size="lg" className="w-full">Send Message</Button>
              </form>
            </div>
          </div>
        </div>
        <Cta />
      </main>
      <Footer />
    </>
  );
}
