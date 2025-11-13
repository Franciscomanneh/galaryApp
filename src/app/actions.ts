
'use server';

import { suggestRelatedImages, type SuggestRelatedImagesOutput } from '@/ai/flows/suggest-related-images';

async function blobToDataURI(blob: Blob) {
    const buffer = await blob.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    return `data:${blob.type};base64,${base64}`;
}

export async function getSuggestedImages(imageUrl: string): Promise<SuggestRelatedImagesOutput> {
  try {
    const response = await fetch(imageUrl, { cache: 'no-store' });
    if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.statusText}`);
    }
    const blob = await response.blob();
    const imageDataUri = await blobToDataURI(blob);
    
    const suggestions = await suggestRelatedImages({
      imageDataUri,
      numberOfSuggestions: 3,
    });

    return suggestions;
  } catch (error) {
    console.error("Error suggesting related images:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get image suggestions: ${error.message}`);
    }
    throw new Error("An unknown error occurred while getting image suggestions.");
  }
}
