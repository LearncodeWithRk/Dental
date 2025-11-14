
import Footer from "@/components/footer";
import Header from "@/components/header";
import { newsArticles } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Cta from "@/components/sections/cta";

// We are defining and accepting the props but not using them.
// This is the correct way to handle this in Next.js to avoid the "params are being enumerated" error.
type NewsPageProps = {
  params: Record<string, string>;
  searchParams: Record<string, string | string[] | undefined>;
};
export default function NewsPage(props: NewsPageProps) {
  return (
    <>
      <Header />
      <main>
        <div className="py-12 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-secondary">Our News</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">Stay updated with the latest news and articles from our clinic.</p>
          </div>
        </div>
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.map((article) => {
              const articleImage = PlaceHolderImages.find(img => img.id === article.imageId);
              return (
                <Card key={article.title} className="group overflow-hidden">
                  {articleImage && (
                    <div className="relative h-60">
                      <Image
                        src={articleImage.imageUrl}
                        alt={`Image for ${article.title}`}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={articleImage.imageHint}
                      />
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center text-sm text-muted-foreground mb-2">
                        <span>{article.date}</span>
                        <Badge variant="outline">{article.category}</Badge>
                    </div>
                    <h3 className="text-xl font-bold text-secondary mb-2 h-14">{article.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">By {article.author}</p>
                    <Link href="#" className="font-semibold text-primary flex items-center gap-2">
                        Read More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
        <Cta />
      </main>
      <Footer />
    </>
  );
}
