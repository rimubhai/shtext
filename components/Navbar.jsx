"use client";

import { accessSnippet } from "@/utils/action";
import { Loader2, Plus, Search } from "lucide-react";
import { toast } from "next-toast";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { ModeToggle } from "./mode-toggle";
import RateLimitAlert from "./ratelimit-alert";

// Shadcn imports
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Brand from "./Brand";
import Container from "./Container";

function SearchButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="ghost"
      size="icon"
      aria-label="Search snippet"
      className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground hover:text-foreground"
      disabled={pending}
    >
      {pending ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Search className="h-3.5 w-3.5" />
      )}
      <span className="sr-only">Search</span>
    </Button>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [state, action] = useActionState(accessSnippet, null);
  const [resetTime, setResetTime] = useState(null);

  useEffect(() => {
    if (state && !state.success) {
      if (state.reset) {
        setResetTime(state.reset);
      }
      toast.error(state.message);
    }
  }, [state]);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <Container>
        <div className="h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Brand />

          {/* Search Bar */}
          <div className="flex-1 max-w-xs sm:max-w-sm mx-2 relative">
            <form action={action} className="relative w-full">
              <Input
                type="text"
                name="accessCode"
                placeholder="Enter PIN..."
                aria-label="Enter PIN or snippet code"
                className="pr-9 h-9 text-xs sm:text-sm font-mono"
                required
              />
              <SearchButton />
            </form>
            {resetTime > 0 && (
              <div className="absolute top-11 left-0 w-full z-50">
                <RateLimitAlert resetTime={resetTime} onExpire={() => setResetTime(null)} />
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {pathname !== "/" && (
              <Link href="/" aria-label="Create New Snippet">
                <Button
                  variant="default"
                  size="sm"
                  aria-label="Create New Snippet"
                  className="h-9 px-3 text-xs sm:text-sm gap-1.5 font-medium"
                >
                  <Plus className="h-4 w-4" />
                  <span className="sr-only sm:not-sr-only sm:inline">New Snippet</span>
                </Button>
              </Link>
            )}
            <ModeToggle />
          </div>
        </div>
      </Container>
    </nav>
  );
}
