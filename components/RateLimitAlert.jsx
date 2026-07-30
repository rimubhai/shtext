"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Clock } from "lucide-react";

export default function RateLimitAlert({ resetTime, onExpire }) {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!resetTime) return;
    let called = false;

    const update = () => {
      const now = Date.now();
      const distance = resetTime - now;
      if (distance <= 0) {
        setTimeLeft(0);
        if (!called) {
          called = true;
          if (onExpire) {
            onExpire();
          }
          window.location.reload();
        }
      } else {
        setTimeLeft(Math.ceil(distance / 1000));
      }
    };

    update();
    const interval = setInterval(update, 250);
    return () => clearInterval(interval);
  }, [resetTime, onExpire]);

  if (!resetTime || timeLeft <= 0) return null;

  return (
    <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive shadow-sm animate-in fade-in slide-in-from-top-1 w-full text-center">
      <div className="flex flex-col items-center justify-center gap-1.5">
        <AlertTriangle className="h-6 w-6 text-destructive" />
        <h3 className="font-semibold text-sm tracking-tight text-destructive">
          Rate Limit Exceeded
        </h3>
        <p className="text-xs text-muted-foreground">
          Too many requests. Please wait before trying again.
        </p>
        <div className="flex items-center justify-center gap-1.5 bg-background border px-3 py-1.5 rounded-md mt-1">
          <Clock className="w-4 h-4 text-destructive animate-pulse" />
          <span className="font-mono font-medium text-xs text-foreground">
            {timeLeft} {timeLeft === 1 ? "second" : "seconds"}
          </span>
        </div>
      </div>
    </div>
  );
}
