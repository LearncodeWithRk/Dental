
import Footer from "@/components/footer";
import Header from "@/components/header";
import Cta from "@/components/sections/cta";

// We are defining and accepting the props but not using them.
// This is the correct way to handle this in Next.js to avoid the "params are being enumerated" error.
type TermsOfServicePageProps = {
  params: Record<string, string>;
  searchParams: Record<string, string | string[] | undefined>;
};
export default function TermsOfServicePage(props: TermsOfServicePageProps) {
  return (
    <>
      <Header />
      <main>
        <div className="py-12 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary">Terms of Service</h1>
            <div className="prose lg:prose-xl mt-8 max-w-none text-muted-foreground">
              <h2 className="text-2xl font-bold text-secondary mt-6">1. Terms</h2>
              <p>By accessing the website at [Your Website URL], you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>

              <h2 className="text-2xl font-bold text-secondary mt-6">2. Use License</h2>
              <p>Permission is granted to temporarily download one copy of the materials (information or software) on TRUSMILE's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>

              <h2 className="text-2xl font-bold text-secondary mt-6">3. Disclaimer</h2>
              <p>The materials on TRUSMILE's website are provided on an 'as is' basis. TRUSMILE makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>

              <h2 className="text-2xl font-bold text-secondary mt-6">4. Limitations</h2>
              <p>In no event shall TRUSMILE or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on TRUSMILE's website.</p>
              
              <h2 className="text-2xl font-bold text-secondary mt-6">5. Governing Law</h2>
              <p>These terms and conditions are governed by and construed in accordance with the laws of New York and you irrevocably submit to the aexclusive jurisdiction of the courts in that State or location.</p>
            </div>
          </div>
        </div>
        <Cta />
      </main>
      <Footer />
    </>
  );
}
