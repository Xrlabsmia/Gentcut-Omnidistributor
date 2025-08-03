'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating platform-optimized metadata (title, description, tags) for YouTube and TikTok using AI.
 *
 * - generatePlatformOptimizedMetadata - A function that orchestrates the metadata generation process.
 * - GeneratePlatformOptimizedMetadataInput - The input type for the generatePlatformOptimizedMetadata function.
 * - GeneratePlatformOptimizedMetadataOutput - The return type for the generatePlatformOptimizedMetadata function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlatformOptimizedMetadataInputSchema = z.object({
  projectName: z.string().describe('The name of the project or video.'),
  videoDescription: z.string().optional().describe('A description of the video content.'),
  keywords: z.string().optional().describe('Keywords related to the video content.'),
});
export type GeneratePlatformOptimizedMetadataInput = z.infer<typeof GeneratePlatformOptimizedMetadataInputSchema>;

const GeneratePlatformOptimizedMetadataOutputSchema = z.object({
  youtubeTitle: z.string().describe('Suggested title for YouTube.'),
  youtubeDescription: z.string().describe('Suggested description for YouTube.'),
  youtubeTags: z.array(z.string()).describe('Suggested tags for YouTube.'),
  tiktokCaption: z.string().describe('Suggested caption for TikTok.'),
  tiktokHashtags: z.array(z.string()).describe('Suggested hashtags for TikTok.'),
});
export type GeneratePlatformOptimizedMetadataOutput = z.infer<typeof GeneratePlatformOptimizedMetadataOutputSchema>;

export async function generatePlatformOptimizedMetadata(input: GeneratePlatformOptimizedMetadataInput): Promise<GeneratePlatformOptimizedMetadataOutput> {
  return generatePlatformOptimizedMetadataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePlatformOptimizedMetadataPrompt',
  input: {schema: GeneratePlatformOptimizedMetadataInputSchema},
  output: {schema: GeneratePlatformOptimizedMetadataOutputSchema},
  prompt: `You are an AI expert in creating engaging metadata for YouTube and TikTok videos.

  Based on the video's context (project name, description, keywords), generate platform-optimized metadata.

  Project Name: {{{projectName}}}
  Description: {{{videoDescription}}}
  Keywords: {{{keywords}}}

  Output a JSON object with the following fields:
  - youtubeTitle: A catchy YouTube title under 60 characters.
  - youtubeDescription: A YouTube description including a call-to-action and relevant keywords.
  - youtubeTags: An array of relevant tags for YouTube.
  - tiktokCaption: A short, engaging TikTok caption.
  - tiktokHashtags: An array of trending hashtags for TikTok.
  `,
});

const generatePlatformOptimizedMetadataFlow = ai.defineFlow(
  {
    name: 'generatePlatformOptimizedMetadataFlow',
    inputSchema: GeneratePlatformOptimizedMetadataInputSchema,
    outputSchema: GeneratePlatformOptimizedMetadataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
