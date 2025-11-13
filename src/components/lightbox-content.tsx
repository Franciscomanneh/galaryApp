'use client';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getSuggestedImages } from '@/app/actions';
import { Loader2, Sparkles } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { SuggestRelatedImagesOutput } from '@/ai/flows/suggest-related-images';

interface LightboxContentProps {
  image: ImagePlaceholder;
}

export default function LightboxContent({ image }: LightboxContentProps) {
  const [suggestions, setSuggestions] = useState<SuggestRelatedImagesOutput['suggestions']>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSuggest = async () => {
    setIsLoading(true);
    setSuggestions([]);
    try {
      const result = await getSuggestedImages(image.imageUrl);
      setSuggestions(result.suggestions);
       if (result.suggestions.length === 0) {
        toast({
          title: "No suggestions found",
          description: "The AI couldn't find any related images.",
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      toast({
        variant: 'destructive',
        title: 'Error generating suggestions',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 max-h-[90dvh] h-full">
      <div className="md:col-span-2 bg-black/80 flex items-center justify-center overflow-hidden">
         <Image
            src={image.imageUrl}
            alt={image.description}
            width={1200}
            height={900}
            className="w-full h-auto object-contain max-h-[90dvh]"
          />
      </div>
      <ScrollArea className="md:col-span-1 bg-card">
        <div className="p-6 flex flex-col h-full space-y-4">
          <div>
            <p className="text-sm font-semibold text-primary">{image.category}</p>
            <h2 className="text-xl font-bold font-headline mt-1">{image.description}</h2>
          </div>
          <Separator />
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-muted-foreground">Find Similar Images</h3>
            <Button onClick={handleSuggest} disabled={isLoading} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Suggest with AI
            </Button>
          </div>
          <div className="flex-1 space-y-4 pt-2">
            {isLoading && (
                 <div className="space-y-2 animate-pulse">
                    <div className="bg-muted-foreground/20 h-20 w-full rounded-md"></div>
                    <div className="bg-muted-foreground/20 h-20 w-full rounded-md"></div>
                    <div className="bg-muted-foreground/20 h-20 w-full rounded-md"></div>
                 </div>
            )}
            {suggestions.length > 0 && (
                <div className="space-y-2">
                    {suggestions.map((suggestion, index) => (
                        <a key={index} href={suggestion.url} target="_blank" rel="noopener noreferrer" className="block group">
                            <div className="border rounded-lg overflow-hidden flex items-center gap-4 group-hover:bg-secondary transition-colors">
                                <Image 
                                    src={suggestion.url} 
                                    alt={suggestion.description || 'Suggested image'} 
                                    width={80} 
                                    height={80} 
                                    className="object-cover h-20 w-20"
                                />
                                <p className="text-sm pr-4 text-muted-foreground group-hover:text-secondary-foreground flex-1">
                                    {suggestion.description}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            )}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
