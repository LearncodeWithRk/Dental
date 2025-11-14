
import Footer from "@/components/footer";
import Header from "@/components/header";
import Cta from "@/components/sections/cta";

// We are defining and accepting the props but not using them.
// This is the correct way to handle this in Next.js to avoid the "params are being enumerated" error.
type PrivacyPolicyPageProps = {
  params: Record<string, string>;
  searchParams: Record<string, string | string[] | undefined>;
};
export default function PrivacyPolicyPage(props: PrivacyPolicyPageProps) {
  return (
    <>
      <Header />
      <main>
        <div className="py-12 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary">Privacy Policy</h1>
            <div className="prose lg:prose-xl mt-8 max-w-none text-muted-foreground">
              <p>Your privacy is important to us. It is TRUSMILE's policy to respect your privacy regarding any information we may collect from you across our website.</p>
              
              <h2 className="text-2xl font-bold text-secondary mt-6">1. Information we collect</h2>
              <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we’re collecting it and how it will be used.</p>

              <h2 className="text-2xl font-bold text-secondary mt-6">2. How we use your information</h2>
              <p>We only retain collected information for as long as necessary to provide you with your requested service. What data we store, we’ll protect within commercially acceptable means to prevent loss and theft, as well as unauthorized access, disclosure, copying, use or modification.</p>

              <h2 className="text-2xl font-bold text-secondary mt-6">3. Cookies</h2>
              <p>We use cookies to make our website work. These are small files that are stored on your computer. They help us to give you the best experience on our website.</p>

              <h2 className="text-2xl font-bold text-secondary mt-6">4. Links to other sites</h2>
              <p>Our website may link to external sites that are not operated by us. Please be aware that we have no control over the content and practices of these sites, and cannot accept responsibility or liability for their respective privacy policies.</p>
              
              <p className="mt-6">This policy is effective as of 1 January 2024.</p>
            </div>
          </div>
        </div>
        <Cta />
      </main>
      <Footer />
    </>
  );
}
