"use client";

import { cn } from "@/lib/utils";

const skills = [
  "AI Video Editing",
  "AI UGC",
  "Performance Creative",
  "Video Editing",
  "Short-Form Video",
  "VSLs",
  "Ecommerce Ads",
  "Meta Ads",
  "YouTube Ads",
  "AppLovin",
  "Creative Strategy",
  "Ad Creative Testing",
  "HeyGen",
  "Kling AI",
  "ElevenLabs",
  "CapCut",
  "Veo3",
  "Motion Graphics",
  "Direct Response Marketing",
];

interface InfiniteMarqueeProps {
  reverse?: boolean;
  className?: string;
}

export default function InfiniteMarquee({
  reverse = false,
  className,
}: InfiniteMarqueeProps) {
  return (
    <div
      className={cn("overflow-hidden", className)}
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <div
        className={cn(
          "flex w-max gap-4",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        {[...skills, ...skills].map((skill, i) => (
          <div
            key={`${skill}-${i}`}
            className="flex-shrink-0 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm text-sm text-white/70 hover:text-white hover:border-white/30 hover:bg-white/[0.08] transition-all duration-300 cursor-pointer whitespace-nowrap"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}
