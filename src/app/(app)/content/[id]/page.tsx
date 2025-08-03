"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bot, BrainCircuit, Clapperboard, BarChart2, Send, Wand2, Youtube, Code, Loader2 } from "lucide-react";
import Image from "next/image";

import { generatePlatformOptimizedMetadata, GeneratePlatformOptimizedMetadataOutput } from "@/ai/flows/generate-platform-optimized-metadata";
import { determineOptimalCrop, DetermineOptimalCropOutput } from "@/ai/flows/determine-optimal-crop";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

const videoData = {
  id: "1",
  projectName: "Summer Vlog Episode 1",
  originalUrl: "https://placehold.co/1920x1080.mp4",
  thumbnailUrl: "https://placehold.co/1920x1080.png",
};

type AIFlows = 'metadata' | 'cropYoutube' | 'cropTiktok';

export default function VideoDetailPage({ params }: { params: { id: string } }) {
  const [metadata, setMetadata] = useState<GeneratePlatformOptimizedMetadataOutput | null>(null);
  const [cropResult, setCropResult] = useState<{youtube?: string, tiktok?: string}>({});
  const [loading, setLoading] = useState<Record<AIFlows, boolean>>({
      metadata: false,
      cropYoutube: false,
      cropTiktok: false
  });
  const { toast } = useToast();

  const handleGenerateMetadata = async () => {
    setLoading(prev => ({...prev, metadata: true}));
    try {
      const result = await generatePlatformOptimizedMetadata({
        projectName: videoData.projectName,
        videoDescription: "A vlog about a summer trip to the coast, featuring drone shots and beach activities.",
        keywords: "summer, vlog, travel, beach, drone",
      });
      setMetadata(result);
      toast({ title: "AI Metadata Generated", description: "Review the suggestions from Huro AI." });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to generate AI metadata." });
    } finally {
      setLoading(prev => ({...prev, metadata: false}));
    }
  };
  
  const handleDetermineCrop = async (platform: 'youtube' | 'tiktok') => {
      const flow: AIFlows = platform === 'youtube' ? 'cropYoutube' : 'cropTiktok';
      setLoading(prev => ({...prev, [flow]: true}));
      try {
        const result = await determineOptimalCrop({
            // In a real app, you'd get the data URI from the video file.
            videoDataUri: 'data:video/mp4;base64,AAAA...', 
            platform,
            projectTopic: videoData.projectName
        });
        setCropResult(prev => ({...prev, [platform]: result.cropInstructions}));
        toast({ title: `Optimal ${platform} crop determined`, description: "Review the cropping instructions." });
      } catch (error) {
          toast({ variant: "destructive", title: "Error", description: `Failed to determine crop for ${platform}.` });
      } finally {
        setLoading(prev => ({...prev, [flow]: false}));
      }
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center gap-4">
        <Link href="/content">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h2 className="text-3xl font-bold tracking-tight font-headline">{videoData.projectName}</h2>
      </div>

      <Tabs defaultValue="ai-tools">
        <TabsList>
          <TabsTrigger value="ai-tools"><Bot className="mr-2 h-4 w-4" /> AI Tools</TabsTrigger>
          <TabsTrigger value="versions"><Clapperboard className="mr-2 h-4 w-4" /> Versions & Publishing</TabsTrigger>
          <TabsTrigger value="analytics"><BarChart2 className="mr-2 h-4 w-4" /> Analytics</TabsTrigger>
        </TabsList>
        <TabsContent value="ai-tools" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2"><Wand2 className="text-primary"/> AI Metadata Generation</CardTitle>
              <CardDescription>Use Huro AI to generate optimized titles, descriptions, and tags for your video.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {!metadata && (
                    <div className="flex justify-center">
                        <Button onClick={handleGenerateMetadata} disabled={loading.metadata}>
                            {loading.metadata ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Bot className="mr-2 h-4 w-4"/>}
                            {loading.metadata ? 'Generating...' : 'Generate with AI'}
                        </Button>
                    </div>
                )}
              
                {loading.metadata && !metadata && <MetadataSkeleton />}

                {metadata && (
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg flex items-center gap-2"><Youtube className="text-red-500"/> YouTube</h3>
                        <div className="space-y-1">
                            <Label htmlFor="yt-title">Title</Label>
                            <Input id="yt-title" value={metadata.youtubeTitle} />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="yt-desc">Description</Label>
                            <Textarea id="yt-desc" value={metadata.youtubeDescription} className="h-32" />
                        </div>
                        <div className="space-y-1">
                            <Label>Tags</Label>
                            <div className="flex flex-wrap gap-2">
                                {metadata.youtubeTags.map(tag => <Badge key={tag}>{tag}</Badge>)}
                            </div>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">TikTok</h3>
                        <div className="space-y-1">
                            <Label htmlFor="tt-caption">Caption</Label>
                            <Textarea id="tt-caption" value={metadata.tiktokCaption} className="h-32"/>
                        </div>
                         <div className="space-y-1">
                            <Label>Hashtags</Label>
                            <div className="flex flex-wrap gap-2">
                                {metadata.tiktokHashtags.map(tag => <Badge variant="secondary" key={tag}>{tag}</Badge>)}
                            </div>
                        </div>
                    </div>
                </div>
                )}
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2"><BrainCircuit className="text-primary"/> Agentic Crop Selection</CardTitle>
              <CardDescription>Let Huro AI determine the optimal framing for each platform to maximize engagement.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <h3 className="font-semibold text-lg flex items-center gap-2"><Youtube className="text-red-500"/> YouTube Crop</h3>
                        {!cropResult.youtube && (
                            <Button size="sm" onClick={() => handleDetermineCrop('youtube')} disabled={loading.cropYoutube}>
                                {loading.cropYoutube ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Wand2 className="mr-2 h-4 w-4"/>}
                                {loading.cropYoutube ? 'Analyzing...' : 'Determine Optimal Crop'}
                            </Button>
                        )}
                        {loading.cropYoutube && !cropResult.youtube && <CropSkeleton />}
                        {cropResult.youtube && <pre className="p-4 bg-muted rounded-lg text-sm whitespace-pre-wrap font-code">{cropResult.youtube}</pre>}
                    </div>
                     <div className="space-y-2">
                        <h3 className="font-semibold text-lg">TikTok Crop</h3>
                         {!cropResult.tiktok && (
                            <Button size="sm" onClick={() => handleDetermineCrop('tiktok')} disabled={loading.cropTiktok}>
                                {loading.cropTiktok ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Wand2 className="mr-2 h-4 w-4"/>}
                                {loading.cropTiktok ? 'Analyzing...' : 'Determine Optimal Crop'}
                            </Button>
                        )}
                        {loading.cropTiktok && !cropResult.tiktok && <CropSkeleton />}
                        {cropResult.tiktok && <pre className="p-4 bg-muted rounded-lg text-sm whitespace-pre-wrap font-code">{cropResult.tiktok}</pre>}
                    </div>
                </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="versions" className="space-y-4">
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Video Versions</CardTitle>
                    <CardDescription>Manage different formats of your video for each platform.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <VersionCard title="Original" format="16:9" resolution="4K" url={videoData.thumbnailUrl} dataAiHint="coast drone" />
                    <VersionCard title="YouTube Version" format="16:9" resolution="1080p" url="https://placehold.co/1280x720.png" dataAiHint="beach landscape" />
                    <VersionCard title="TikTok Version" format="9:16" resolution="1080p" url="https://placehold.co/720x1280.png" dataAiHint="vertical video" />
                </CardContent>
             </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Publishing</CardTitle>
                    <CardDescription>Distribute your content and view publishing history.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex gap-4">
                        <Button><Youtube className="mr-2 h-4 w-4"/> Publish to YouTube</Button>
                        <Button><svg role="img" viewBox="0 0 24 24" className="mr-2 h-4 w-4 fill-current"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-2.14.03 1.49-.01 2.99-.01 4.48s.01.01 0 0c-.33.01-.66.04-1.01.07-1.02.08-2.04.22-2.98.63-1.43.61-2.5 1.72-2.96 3.04-1.29 1.63-1.11 4.09.41 5.62 1.05 1.06 2.65 1.66 4.23 1.51 1.8-.18 3.25-1.21 4.23-2.55.9-1.21 1.23-2.76.91-4.26-.2-1.1-.79-2.16-1.63-2.95-.57-.55-1.21-.95-1.89-1.18l-.02-3.4c.6-.24 1.18-.56 1.71-.96 1.1-1.01 1.69-2.51 1.77-4.01z"/></svg> Publish to TikTok</Button>
                    </div>
                    {/* Publishing history timeline would go here */}
                </CardContent>
             </Card>
        </TabsContent>
        <TabsContent value="analytics">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Video Analytics</CardTitle>
                    <CardDescription>Performance metrics for "{videoData.projectName}".</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Analytics for this specific video will be displayed here.</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

const MetadataSkeleton = () => (
    <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
            <Skeleton className="h-8 w-32" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-10 w-full" />
            </div>
            <div className="space-y-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-32 w-full" />
            </div>
            <div className="space-y-2">
                <Skeleton className="h-4 w-16" />
                <div className="flex flex-wrap gap-2">
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-24" />
                    <Skeleton className="h-6 w-16" />
                </div>
            </div>
        </div>
        <div className="space-y-4">
            <Skeleton className="h-8 w-24" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-32 w-full" />
            </div>
            <div className="space-y-2">
                <Skeleton className="h-4 w-16" />
                <div className="flex flex-wrap gap-2">
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-24" />
                    <Skeleton className="h-6 w-16" />
                </div>
            </div>
        </div>
    </div>
)

const CropSkeleton = () => (
    <div className="space-y-2 mt-2">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-5/6" />
        <Skeleton className="h-6 w-3/4" />
    </div>
)


const VersionCard = ({ title, format, resolution, url, dataAiHint }: { title: string, format: string, resolution: string, url: string, dataAiHint: string }) => (
    <Card className="overflow-hidden">
        <CardContent className="p-0">
            <div className="aspect-video relative">
                <Image src={url} alt={title} layout="fill" objectFit="cover" data-ai-hint={dataAiHint}/>
            </div>
            <div className="p-4">
                <h4 className="font-semibold">{title}</h4>
                <p className="text-sm text-muted-foreground">{format} &middot; {resolution}</p>
                 <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm">Preview</Button>
                    <Button variant="secondary" size="sm">Download</Button>
                </div>
            </div>
        </CardContent>
    </Card>
)
