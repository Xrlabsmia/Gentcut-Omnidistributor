// src/ai/flows/determine-optimal-crop.ts
'use server';

/**
 * @fileOverview An AI agent that determines the optimal crop or framing for a video for different platforms.
 *
 * - determineOptimalCrop - A function that determines the optimal crop for a video.
 * - DetermineOptimalCropInput - The input type for the determineOptimalCrop function.
 * - DetermineOptimalCropOutput - The return type for the determineOptimalCrop function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetermineOptimalCropInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      "A video file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  platform: z
    .enum(['youtube', 'tiktok'])
    .describe('The platform for which the optimal crop is to be determined.'),
  projectTopic: z.string().describe('The topic of the video project.'),
});
export type DetermineOptimalCropInput = z.infer<typeof DetermineOptimalCropInputSchema>;

const DetermineOptimalCropOutputSchema = z.object({
  cropInstructions: z
    .string()
    .describe(
      'Instructions on how to crop the video for the specified platform.'
    ),
});
export type DetermineOptimalCropOutput = z.infer<typeof DetermineOptimalCropOutputSchema>;

export async function determineOptimalCrop(
  input: DetermineOptimalCropInput
): Promise<DetermineOptimalCropOutput> {
  return determineOptimalCropFlow(input);
}

const prompt = ai.definePrompt({
  name: 'determineOptimalCropPrompt',
  input: {schema: DetermineOptimalCropInputSchema},
  output: {schema: DetermineOptimalCropOutputSchema},
  prompt: `You are an expert video editor who knows the best video crops for social media platforms.

  Given the following video, determine the best crop for the given platform.

  Video: {{media url=videoDataUri}}
  Platform: {{platform}}
  Topic: {{projectTopic}}

  Respond with instructions on how to crop the video for the specified platform. Be specific about the aspect ratio, and where to focus the crop.
  `,
});

const determineOptimalCropFlow = ai.defineFlow(
  {
    name: 'determineOptimalCropFlow',
    inputSchema: DetermineOptimalCropInputSchema,
    outputSchema: DetermineOptimalCropOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

