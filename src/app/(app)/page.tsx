"use client";

import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, DollarSign, Eye, Video, Lightbulb, Users } from "lucide-react";
import { ChartConfig, ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

const analyticsData = [
  { name: "Jan", views: Math.floor(Math.random() * 5000) + 1000, earnings: Math.floor(Math.random() * 100) + 50 },
  { name: "Feb", views: Math.floor(Math.random() * 5000) + 1000, earnings: Math.floor(Math.random() * 100) + 50 },
  { name: "Mar", views: Math.floor(Math.random() * 5000) + 1000, earnings: Math.floor(Math.random() * 100) + 50 },
  { name: "Apr", views: Math.floor(Math.random() * 5000) + 1000, earnings: Math.floor(Math.random() * 100) + 50 },
  { name: "May", views: Math.floor(Math.random() * 5000) + 1000, earnings: Math.floor(Math.random() * 100) + 50 },
  { name: "Jun", views: Math.floor(Math.random() * 5000) + 1000, earnings: Math.floor(Math.random() * 100) + 50 },
];

const chartConfig: ChartConfig = {
  views: {
    label: "Views",
    color: "hsl(var(--accent))",
  },
  earnings: {
    label: "Earnings",
    color: "hsl(var(--primary))",
  },
};

const topVideos = [
  { id: '1', title: "Summer Vlog Episode 1", views: "102k", earnings: "$1,230", platforms: ["youtube", "tiktok"] },
  { id: '2', title: "AI in 2024", views: "88k", earnings: "$970", platforms: ["youtube"] },
  { id: '3', title: "Cooking Challenge", views: "75k", earnings: "$810", platforms: ["youtube", "tiktok"] },
  { id: '4', title: "My Desk Setup", views: "61k", earnings: "$650", platforms: ["youtube"] },
];

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <h2 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.2M</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estimated Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$14,231.89</div>
            <p className="text-xs text-muted-foreground">+180.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Videos</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+573</div>
            <p className="text-xs text-muted-foreground">+201 since last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Follower Growth</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+2350</div>
            <p className="text-xs text-muted-foreground">+22.1% from last month</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Performance Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <LineChart data={analyticsData}>
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line type="monotone" dataKey="views" stroke="hsl(var(--accent))" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="earnings" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <div className="col-span-3 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Top Performing Videos</CardTitle>
              <CardDescription>Your most viewed content this month.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Video</TableHead>
                    <TableHead>Views</TableHead>
                    <TableHead>Earnings</TableHead>
                    <TableHead>Platforms</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topVideos.map((video) => (
                    <TableRow key={video.id}>
                      <TableCell className="font-medium">{video.title}</TableCell>
                      <TableCell>{video.views}</TableCell>
                      <TableCell className="text-right">{video.earnings}</TableCell>
                      <TableCell className="flex gap-1">
                          {video.platforms.includes("youtube") && <Badge variant="destructive">YT</Badge>}
                          {video.platforms.includes("tiktok") && <Badge variant="secondary">TT</Badge>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                <Lightbulb className="h-6 w-6 text-accent" />
                <div>
                    <CardTitle className="font-headline">Huro AI Insights</CardTitle>
                    <CardDescription>AI-powered suggestions to boost your growth.</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <ArrowUpRight className="h-4 w-4 mt-1 shrink-0 text-primary" />
                  <span>Post your next YouTube Short on Monday at 3 PM for maximum reach.</span>
                </li>
                 <li className="flex items-start gap-2">
                  <ArrowUpRight className="h-4 w-4 mt-1 shrink-0 text-primary" />
                  <span>Consider adding the #TechReview hashtag to your "My Desk Setup" video on TikTok.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
