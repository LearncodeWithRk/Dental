import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "../ui/button";
import Link from "next/link";

export default function About() {
    const aboutImage = PlaceHolderImages.find(img => img.id === 'about-patient-care');
    
    return (
        <section id="about" className="py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative">
                        {aboutImage && (
                            <Image
                                src={aboutImage.imageUrl}
                                alt={aboutImage.description}
                                width={500}
                                height={500}
                                className="rounded-full object-cover aspect-square mx-auto"
                                data-ai-hint={aboutImage.imageHint}
                            />
                        )}
                         <div className="absolute inset-0 -z-10">
                            <div className="absolute left-0 top-0 h-48 w-48 bg-blue-100/50 rounded-full blur-2xl"></div>
                            <div className="absolute right-10 bottom-10 h-48 w-48 bg-teal-100/50 rounded-full blur-2xl"></div>
                        </div>
                         <div className="absolute -left-10 -bottom-10 w-48 h-48 -z-10">
                            <div className="grid grid-cols-10 gap-2">
                                {Array.from({ length: 100 }).map((_, i) => (
                                    <div key={i} className="w-2 h-2 bg-primary/20 rounded-full"></div>
                                ))}
                            </div>
                        </div>
                    </div>
                     <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-secondary">We Care For Your Dental Health</h2>
                        <p className="mt-4 text-muted-foreground">
                            We will probably instruct and teach the exceptionally imperative estimation of oral wellbeing and what every single patient can do to keep his or her teeth solid during their lifetime. We are committed to offering our patients great dentistry in a minding and delicate way.
                        </p>
                        <p className="mt-4 text-muted-foreground">
                            Our best-in-class dental innovation, and in particular our proceeding with an expert training program for every one of the individuals from our dental group has a noteworthy influence in achieving that objective.
                        </p>
                        <Button asChild className="mt-6" size="lg">
                            <Link href="/about">Read More</Link>
                        </Button>
                    </div>
                </div>

            </div>
        </section>
    )
}
