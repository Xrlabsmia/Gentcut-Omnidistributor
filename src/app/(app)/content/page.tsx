import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UploadDialog } from "@/components/upload-dialog";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const videos = [
  { id: '1', projectName: 'Summer Vlog Episode 1', status: 'Published', uploadedAt: '2023-10-28', platforms: ["youtube", "tiktok"] },
  { id: '2', projectName: 'AI in 2024: A Deep Dive', status: 'Processing', uploadedAt: '2023-10-27', platforms: [] },
  { id: '3', projectName: 'Ultimate Cooking Challenge', status: 'Ready', uploadedAt: '2023-10-26', platforms: ["youtube"] },
  { id: '4', projectName: 'My Minimalist Desk Setup Tour', status: 'Draft', uploadedAt: '2023-10-25', platforms: [] },
  { id: '5', projectName: 'How to build a Next.js app', status: 'Error', uploadedAt: '2023-10-24', platforms: [] },
];

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
  Published: "default",
  Processing: "secondary",
  Ready: "outline",
  Draft: "secondary",
  Error: "destructive",
};


export default function ContentPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Content</h2>
        <div className="flex items-center space-x-2">
          <UploadDialog />
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Platforms</TableHead>
              <TableHead>Uploaded At</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {videos.map((video) => (
              <TableRow key={video.id}>
                <TableCell className="font-medium">
                    <Link href={`/content/${video.id}`} className="hover:underline">
                        {video.projectName}
                    </Link>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[video.status] || "secondary"}>{video.status}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    {video.platforms.includes("youtube") && <Badge variant="destructive">YouTube</Badge>}
                    {video.platforms.includes("tiktok") && <Badge className="bg-black text-white border-black">TikTok</Badge>}
                  </div>
                </TableCell>
                <TableCell>{video.uploadedAt}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                       <DropdownMenuItem><Link href={`/content/${video.id}`} className="w-full text-left">View Details</Link></DropdownMenuItem>
                      <DropdownMenuItem>Publish</DropdownMenuItem>
                      <DropdownMenuItem>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
