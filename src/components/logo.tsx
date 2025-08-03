"use client";

import { Orbit } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Orbit className="h-7 w-7 text-primary" />
      <h1 className="text-xl font-bold font-headline text-foreground">
        Gencut OmniDestribute
      </h1>
    </div>
  );
}
