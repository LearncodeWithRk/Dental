import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "../ui/button";
import Link from "next/link";
import { PlayCircle } from "lucide-react";
import Logo from "../logo";

export default function About() {
    const aboutImage = PlaceHolderImages.find(img => img.id === 'about-patient-care');
    
    return (
        <section id="about" className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <p className="text-primary font-semibold mb-2">Friendly & Modern</p>
                        <h2 className="text-4xl md:text-5xl font-bold text-secondary leading-tight">The Bright DIGITAL &<br /> Physical Smiles</h2>
                        <p className="mt-6 text-muted-foreground text-lg">
                            We provide advanced digital and physical dental solutions. Our expert team is dedicated to delivering top-tier care, ensuring your smile is both beautiful and healthy. We are committed to offering our patients great dentistry in a caring and gentle way.
                        </p>
                        <div className="mt-8 flex items-center gap-6">
                            <Button asChild size="lg" className="bg-teal-500 hover:bg-teal-600">
                                <Link href="/about">Get Started</Link>
                            </Button>
                            <div className="flex items-center gap-2">
                                <Logo className="h-8"/>
                                <span className="font-semibold text-secondary">Dentistry is Ours</span>
                            </div>
                        </div>
                    </div>
                     <div className="relative group">
                        {aboutImage && (
                            <Image
                                src={aboutImage.imageUrl}
                                alt={aboutImage.description}
                                width={600}
                                height={400}
                                className="rounded-xl object-cover aspect-video"
                                data-ai-hint={aboutImage.imageHint}
                            />
                        )}
                        <div className="absolute inset-0 bg-black/20 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <PlayCircle className="h-20 w-20 text-white/80" />
                        </div>
                        <div className="absolute -inset-2 border-2 border-teal-500/50 rounded-xl -z-10 transform rotate-2"></div>
                    </div>
                </div>

            </div>
        </section>
    )
}
