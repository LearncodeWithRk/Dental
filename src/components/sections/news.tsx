import Image from 'next/image';
import { newsArticles } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '../ui/button';
import Link from 'next/link';
import { MessageSquare } from 'lucide-react';

export default function News() {
  return (
    <section id="news" className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mt-2">NEWS & BLOG</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsArticles.map((article) => {
            const articleImage = PlaceHolderImages.find(img => img.id === article.imageId);
            return (
              <Card key={article.title} className="overflow-hidden group border-none shadow-none">
                <div className="relative">
                  {articleImage && (
                    <Image
                      src={articleImage.imageUrl}
                      alt={article.title}
                      width={400}
                      height={300}
                      className="w-full h-auto object-cover"
                      data-ai-hint={articleImage.imageHint}
                    />
                  )}
                  <div className='absolute bottom-2 right-2 bg-primary text-primary-foreground p-2 rounded-full'>
                      <MessageSquare className='h-5 w-5' />
                  </div>
                </div>
                <CardContent className="p-6 bg-muted/30">
                  <h3 className="text-xl font-bold mb-2 h-16">{article.title}</h3>
                  <div className="text-sm text-muted-foreground flex justify-between mb-4">
                    <span>By {article.author}</span>
                    <span>{article.date}</span>
                  </div>
                  <Button asChild variant="link" className="p-0 text-primary">
                    <Link href="#">Read More</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className='text-center mt-12'>
          <Button asChild size="lg" variant="accent">
            <Link href="#">View all news</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
