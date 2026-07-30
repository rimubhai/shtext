"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "next-toast";
import { createSnippet } from "@/utils/action";
import {
  Loader2,
  Lock,
  Clock,
  Hash,
  Shield,
  FileText,
  Globe,
  SlidersHorizontal,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import Container from "./container";
import RateLimitAlert from "./ratelimit-alert";

export default function Hero() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [resetTime, setResetTime] = useState(null);
  const [formData, setFormData] = useState({
    text: "",
    customSlug: "",
    duration: "15m",
    protection: "public",
    password: "",
  });

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const activeOptionsCount = [
    Boolean(formData.customSlug.trim()),
    formData.duration !== "15m",
    formData.protection === "password",
  ].filter(Boolean).length;

  const handleResetOptions = () => {
    setFormData((prev) => ({
      ...prev,
      customSlug: "",
      duration: "15m",
      protection: "public",
      password: "",
    }));
    toast.success("Options reset to default");
  };

  const handleClearText = () => {
    setFormData((prev) => ({ ...prev, text: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("text", formData.text);
      payload.append("duration", formData.duration);
      payload.append("customSlug", formData.customSlug);
      payload.append("protection", formData.protection);

      if (formData.protection === "password") {
        payload.append("password", formData.password);
      }

      const result = await createSnippet(null, payload);

      if (result && !result.success) {
        toast.error(result.message || "Failed to create snippet");
        setLoading(false);
      }
    } catch (error) {
      if (error.message === "NEXT_REDIRECT") {
        throw error;
      }
      toast.error("Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <Container>
      <div className="w-full py-8 sm:py-12">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Text Area Header & Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label
                htmlFor="text"
                className="text-sm font-semibold flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-muted-foreground" /> Content
              </Label>
              <div className="flex items-center gap-3">
                {formData.text.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearText}
                    className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1 font-mono transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                    Clear Text
                  </button>
                )}
                <span className="text-xs text-muted-foreground font-mono">
                  {formData.text.length} chars
                </span>
              </div>
            </div>
            <Textarea
              id="text"
              required
              value={formData.text}
              onChange={(e) => handleChange("text", e.target.value)}
              placeholder="Paste sensitive data here..."
              className="min-h-[260px] sm:min-h-[320px] font-mono text-sm leading-relaxed p-4 resize-y"
            />
          </div>

          {/* Rate Limit Alert */}
          {resetTime > 0 && (
            <RateLimitAlert
              resetTime={resetTime}
              onExpire={() => setResetTime(null)}
            />
          )}

          {/* Action Bar */}
          {!resetTime && (
            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              {/* Options Dialog Trigger */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="default"
                    className="h-10 px-4 gap-2 font-medium"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>Options</span>
                    {activeOptionsCount > 0 && (
                      <Badge
                        variant="secondary"
                        className="ml-1 px-1.5 py-0 text-[11px] font-mono"
                      >
                        {activeOptionsCount}
                      </Badge>
                    )}
                  </Button>
                </DialogTrigger>

                <DialogContent className="sm:max-w-md">
                  <DialogHeader className="space-y-1 text-left">
                    <DialogTitle className="text-lg font-semibold flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
                      Snippet Options
                    </DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground">
                      Configure link customization, expiration, and password
                      security.
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4 py-3">
                    {/* Custom Link */}
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold flex items-center gap-1.5">
                        <Hash className="w-3.5 h-3.5 text-muted-foreground" />{" "}
                        Custom Link
                      </Label>
                      <Input
                        value={formData.customSlug}
                        onChange={(e) =>
                          handleChange("customSlug", e.target.value)
                        }
                        placeholder="e.g. project-x"
                        className="font-mono text-sm"
                      />
                    </div>

                    {/* Auto-Delete Duration */}
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-muted-foreground" />{" "}
                        Auto-Delete
                      </Label>
                      <Select
                        value={formData.duration}
                        onValueChange={(val) => handleChange("duration", val)}
                      >
                        <SelectTrigger className="w-full font-mono text-sm">
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15m">15 Minutes</SelectItem>
                          <SelectItem value="30m">30 Minutes</SelectItem>
                          <SelectItem value="1h">1 Hour</SelectItem>
                          <SelectItem value="2h">2 Hours</SelectItem>
                          <SelectItem value="6h">6 Hours</SelectItem>
                          <SelectItem value="12h">12 Hours</SelectItem>
                          <SelectItem value="24h">24 Hours</SelectItem>
                          <SelectItem value="7d">7 Days</SelectItem>
                          <SelectItem value="15d">15 Days</SelectItem>
                          <SelectItem value="30d">30 Days</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Security Level */}
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-muted-foreground" />{" "}
                        Security Level
                      </Label>
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          type="button"
                          variant={
                            formData.protection === "public"
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          onClick={() => handleChange("protection", "public")}
                          className="w-full gap-2 justify-center"
                        >
                          <Globe className="w-4 h-4" />
                          Public
                        </Button>
                        <Button
                          type="button"
                          variant={
                            formData.protection === "password"
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          onClick={() => handleChange("protection", "password")}
                          className="w-full gap-2 justify-center"
                        >
                          <Lock className="w-4 h-4" />
                          Password
                        </Button>
                      </div>
                    </div>

                    {/* Password Field */}
                    {formData.protection === "password" && (
                      <div className="space-y-2 animate-in fade-in slide-in-from-top-1">
                        <Label className="text-xs font-semibold flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-muted-foreground" />{" "}
                          Access Password
                        </Label>
                        <Input
                          type="password"
                          required
                          value={formData.password}
                          onChange={(e) =>
                            handleChange("password", e.target.value)
                          }
                          placeholder="Enter password..."
                          className="font-mono text-sm"
                        />
                      </div>
                    )}
                  </div>

                  <DialogFooter className="flex flex-col-reverse sm:flex-row items-center sm:justify-between gap-2 border-t pt-3">
                    {activeOptionsCount > 0 ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleResetOptions}
                        className="text-xs text-muted-foreground hover:text-destructive gap-1.5 w-full sm:w-auto justify-center"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reset Options
                      </Button>
                    ) : (
                      <div />
                    )}
                    <DialogClose asChild>
                      <Button
                        type="button"
                        variant="secondary"
                        className="w-full sm:w-auto"
                      >
                        Done
                      </Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="h-10 px-6 font-semibold gap-2"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Create Snippet
                  </>
                )}
              </Button>
            </div>
          )}
        </form>
      </div>
    </Container>
  );
}
