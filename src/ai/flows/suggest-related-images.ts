'use server';

/**
 * @fileOverview Suggests related images based on the content of a given image.
 *
 * - suggestRelatedImages - A function that suggests related images.
 * - SuggestRelatedImagesInput - The input type for the suggestRelatedImages function.
 * - SuggestRelatedImagesOutput - The return type for the suggestRelatedImages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelatedImagesInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      'The image to find related images for, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
  numberOfSuggestions: z
    .number()
    .default(3)
    .describe('The number of related images to suggest.'),
});
export type SuggestRelatedImagesInput = z.infer<typeof SuggestRelatedImagesInputSchema>;

const SuggestRelatedImagesOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      url: z.string().describe('The URL of the suggested image.'),
      description: z.string().optional().describe('A description of the suggested image.'),
    })
  ),
});
export type SuggestRelatedImagesOutput = z.infer<typeof SuggestRelatedImagesOutputSchema>;

export async function suggestRelatedImages(
  input: SuggestRelatedImagesInput
): Promise<SuggestRelatedImagesOutput> {
  return suggestRelatedImagesFlow(input);
}

const suggestRelatedImagesPrompt = ai.definePrompt({
  name: 'suggestRelatedImagesPrompt',
  input: {schema: SuggestRelatedImagesInputSchema},
  output: {schema: SuggestRelatedImagesOutputSchema},
  prompt: `Suggest {{numberOfSuggestions}} related images based on the content of the following image. Return only the URL and a short description of each image.\n\nImage: {{media url=imageDataUri}}\n\nFormat your response as a JSON array of objects, where each object has a "url" and a "description" field.\n\nExample:\n[{
  "url": "https://example.com/related-image1.jpg",
  "description": "A beautiful sunset over the ocean."
}, {
  "url": "https://example.com/related-image2.jpg",
  "description": "A field of wildflowers in the spring."
}]`,
});

const suggestRelatedImagesFlow = ai.defineFlow(
  {
    name: 'suggestRelatedImagesFlow',
    inputSchema: SuggestRelatedImagesInputSchema,
    outputSchema: SuggestRelatedImagesOutputSchema,
  },
  async input => {
    const {output} = await suggestRelatedImagesPrompt(input);
    return output!;
  }
);
