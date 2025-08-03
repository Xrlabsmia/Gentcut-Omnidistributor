"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Youtube, Wallet } from "lucide-react";

const profileFormSchema = z.object({
  displayName: z.string().min(2, "Display name must be at least 2 characters."),
  email: z.string().email(),
});

const payoutFormSchema = z.object({
    walletAddress: z.string().optional(),
})

export default function SettingsPage() {
  const profileForm = useForm<z.infer<typeof profileFormSchema>>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      displayName: "Content Creator",
      email: "creator@example.com",
    },
  });

  const payoutForm = useForm<z.infer<typeof payoutFormSchema>>({
      resolver: zodResolver(payoutFormSchema),
      defaultValues: {
          walletAddress: "0xAbCd...EfGh"
      }
  })

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <h2 className="text-3xl font-bold tracking-tight font-headline">Settings</h2>
      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">User Profile</CardTitle>
            <CardDescription>Manage your account settings.</CardDescription>
          </CardHeader>
          <Form {...profileForm}>
            <form onSubmit={profileForm.handleSubmit((d) => console.log(d))}>
              <CardContent className="space-y-4">
                <FormField
                  control={profileForm.control}
                  name="displayName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Display Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={profileForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="your@email.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button type="submit">Save Changes</Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Connected Accounts</CardTitle>
            <CardDescription>Connect your social media accounts for automated publishing.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-3">
                <Youtube className="h-6 w-6 text-red-500" />
                <div>
                  <p className="font-medium">YouTube</p>
                  <p className="text-sm text-muted-foreground">Connected as "MyChannel"</p>
                </div>
              </div>
              <Button variant="destructive">Disconnect</Button>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-3">
                <svg role="img" viewBox="0 0 24 24" className="h-6 w-6 fill-current"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-2.14.03 1.49-.01 2.99-.01 4.48s.01.01 0 0c-.33.01-.66.04-1.01.07-1.02.08-2.04.22-2.98.63-1.43.61-2.5 1.72-2.96 3.04-1.29 1.63-1.11 4.09.41 5.62 1.05 1.06 2.65 1.66 4.23 1.51 1.8-.18 3.25-1.21 4.23-2.55.9-1.21 1.23-2.76.91-4.26-.2-1.1-.79-2.16-1.63-2.95-.57-.55-1.21-.95-1.89-1.18l-.02-3.4c.6-.24 1.18-.56 1.71-.96 1.1-1.01 1.69-2.51 1.77-4.01z"/></svg>
                <div>
                  <p className="font-medium">TikTok</p>
                   <p className="text-sm text-muted-foreground">Not connected</p>
                </div>
              </div>
              <Button>Connect</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Payout & Monetization</CardTitle>
            <CardDescription>Configure how you receive earnings.</CardDescription>
          </CardHeader>
           <Form {...payoutForm}>
            <form onSubmit={payoutForm.handleSubmit((d) => console.log(d))}>
              <CardContent className="space-y-4">
                 <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex items-center gap-3">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-6 bg-white p-1 rounded" />
                    <div>
                      <p className="font-medium">Stripe</p>
                      <p className="text-sm text-muted-foreground">Connect for bank payouts.</p>
                    </div>
                  </div>
                  <Button variant="outline">Connect Stripe</Button>
                </div>
                <FormField
                  control={payoutForm.control}
                  name="walletAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><Wallet className="h-4 w-4"/> WiKey Wallet Address</FormLabel>
                      <FormControl>
                        <Input placeholder="0x..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button type="submit">Save Payout Info</Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
}
