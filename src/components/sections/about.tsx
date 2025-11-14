import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle } from "lucide-react";

export default function About() {
    const aboutImage = PlaceHolderImages.find(img => img.id === 'about-equipment');
    
    const features = [
        "Professional Staff",
        "Professional Staff",
        "Professional Staff",
    ];

    return (
        <section id="about" className="py-12 md:py-24 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold">WE'RE THE BEST IN MODERN DENTISTRY</h2>
                    <p className="text-muted-foreground mt-4 text-lg">We Provide Most Professional Service Since 1978</p>
                    <p className="mt-4 text-muted-foreground">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                </div>

                <div className="relative flex justify-center items-center">
                    <div className="absolute w-full h-px bg-gray-300"></div>
                    <div className="absolute w-full flex justify-around">
                        {features.map((feature, index) => (
                           <div key={index} className="relative flex flex-col items-center">
                                <div className="absolute -top-16 text-center">
                                    <h4 className="font-bold">{feature}</h4>
                                    <p className="text-sm text-muted-foreground">Lorem ipsum dolor sit amet</p>
                                </div>
                               <div className="mt-4 w-4 h-4 bg-primary rounded-full z-10"></div>
                           </div>
                        ))}
                    </div>
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border-2 border-primary flex items-center justify-center">
                        <div className="w-32 h-32 rounded-full border border-dashed border-primary flex items-center justify-center">
                           <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M16.5 3.5c-1.2-1.2-2.8-2-4.5-2s-3.3.8-4.5 2"/><path d="M7 3h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/></svg>
                        </div>
                    </div>
                </div>

                <div className="mt-48 grid md:grid-cols-2 gap-12 items-center">
                    {aboutImage && (
                        <Image
                            src={aboutImage.imageUrl}
                            alt={aboutImage.description}
                            width={600}
                            height={400}
                            className="rounded-lg object-cover"
                            data-ai-hint={aboutImage.imageHint}
                        />
                    )}
                     <div>
                        <h3 className="text-2xl font-bold">SOME WORDS ABOUT US</h3>
                        <p className="mt-4 text-muted-foreground">
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    )
}
