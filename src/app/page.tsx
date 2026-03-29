"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowDown,
  Zap,
  TrendingUp,
  Clock,
  DollarSign,
  Mail,
  ExternalLink,
} from "lucide-react";
import ParticleBackground from "@/components/ParticleBackground";
import ScrollReveal from "@/components/ScrollReveal";
import InfiniteMarquee from "@/components/InfiniteMarquee";
import VideoCard from "@/components/VideoCard";

const videos = [
  { youtubeId: "l-AJdS4G8cg", title: "Ad Creative 1", client: "BPC" },
  { youtubeId: "fcZpp7kivs4", title: "Ad Creative 2", client: "BPC" },
  { youtubeId: "bjoJsSqCv60", title: "Ad Creative 3", client: "BPC" },
  { youtubeId: "zIYC8ZhBzkc", title: "Ad Creative 1", client: "Natural Healing Handbook" },
  { youtubeId: "U9YPGy2D958", title: "Ad Creative 2", client: "Natural Healing Handbook" },
  { youtubeId: "4ww2WEVnRAY", title: "Ad Creative 3", client: "Natural Healing Handbook" },
  { youtubeId: "kfrxJc4kzYU", title: "Ad Creative 1", client: "YUMI" },
  { youtubeId: "cdd-9RFIaXY", title: "Ad Creative 2", client: "YUMI" },
  { youtubeId: "CKjZFPPzPto", title: "Ad Creative 3", client: "YUMI" },
];

const stats = [
  { value: "80%", label: "Faster Turnaround", icon: Clock },
  { value: "3x", label: "ROAS Improvement", icon: TrendingUp },
  { value: "60%", label: "Lower Per-Creative Cost", icon: DollarSign },
];

const pinnedSkills = ["AI Video Editing", "AI UGC", "Performance Creative"];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center">
        <ParticleBackground />

        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#000_70%)]" />

        {/* Accent lines */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
          <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
          <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.04] to-transparent" />
          <div className="absolute right-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.04] to-transparent" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          {/* Profile Picture */}
          <motion.div
            className="mx-auto mb-8 relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-white/20 relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-white/20 via-transparent to-white/10 blur-sm" />
              <Image
                src="/profile.jpg"
                alt="John Paul Gonzales"
                width={112}
                height={112}
                className="w-full h-full object-cover relative z-10 rounded-full"
                priority
              />
            </div>
            {/* Glow ring */}
            <div
              className="absolute inset-0 w-28 h-28 mx-auto rounded-full"
              style={{
                boxShadow: "0 0 40px rgba(255,255,255,0.08), 0 0 80px rgba(255,255,255,0.04)",
              }}
            />
          </motion.div>

          {/* Kicker */}
          <motion.p
            className="text-xs uppercase tracking-[0.25em] text-white/40 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            AI Video Editor
          </motion.p>

          {/* Headline */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[0.95] mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
          >
            AI-Powered Ad Creative
            <br />
            <span className="text-white/40" style={{ textShadow: "0 0 20px rgba(255,255,255,0.3), 0 0 40px rgba(255,255,255,0.1)" }}>That Scales</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            className="text-base sm:text-lg text-white/50 max-w-xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Ecommerce Ads &middot; AI UGC &middot; VSLs &middot; Short-Form
            Video &middot; Performance Creative
          </motion.p>

          {/* Pinned Skills */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {pinnedSkills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full border border-white/20 bg-white/[0.04] text-sm text-white/80 backdrop-blur-sm"
              >
                <Zap className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />
                {skill}
              </span>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <a
              href="#showreel"
              className="group px-8 py-3.5 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              Watch Showreel
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a
              href="mailto:johnpaulgonzales2005@gmail.com"
              className="px-8 py-3.5 border border-white/20 text-white/80 rounded-full hover:border-white/40 hover:text-white transition-all duration-300 cursor-pointer"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-5 h-5 text-white/20" />
        </motion.div>
      </section>

      {/* ─── ABOUT & VALUE PROP ─── */}
      <section className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.25em] text-white/30 mb-4">
              About
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-12 max-w-3xl">
              I build performance-driven ad creative{" "}
              <span className="text-white/40" style={{ textShadow: "0 0 20px rgba(255,255,255,0.3), 0 0 40px rgba(255,255,255,0.1)" }}>that scales.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-lg text-white/50 leading-relaxed max-w-2xl mb-16">
              By blending AI tools like HeyGen, Kling, and ElevenLabs with
              direct-response video editing, I produce high-converting Meta and
              YouTube ads with 80% faster turnaround times than traditional
              shoots.
            </p>
          </ScrollReveal>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={0.1 * (i + 1)}>
                <div className="group relative p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500 cursor-pointer">
                  {/* Glow on hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/[0.03] via-transparent to-transparent" />
                  <stat.icon className="w-5 h-5 text-white/30 mb-4 relative z-10" />
                  <p className="text-4xl font-bold tracking-tight mb-2 relative z-10">
                    {stat.value}
                  </p>
                  <p className="text-sm text-white/40 relative z-10">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SHOWREEL GRID ─── */}
      <section id="showreel" className="relative py-32 px-6">
        {/* Section divider */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-white/10" />

        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.25em] text-white/30 mb-4">
              Selected Work
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Video Showreel
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="text-white/40 mb-16 max-w-lg">
              A curated selection of AI-powered ad creative for e-commerce
              brands. Click any video to view.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {videos.map((video, i) => (
              <ScrollReveal key={video.youtubeId} delay={0.08 * (i + 1)}>
                <VideoCard {...video} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SKILLS MARQUEE ─── */}
      <section className="relative py-32">
        <div className="max-w-6xl mx-auto px-6 mb-16">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.25em] text-white/30 mb-4">
              Skills & Tools
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Tech Stack & Expertise
            </h2>
          </ScrollReveal>
        </div>

        <div className="space-y-4">
          <InfiniteMarquee />
          <InfiniteMarquee reverse />
        </div>
      </section>

      {/* ─── EXPERIENCE ─── */}
      <section className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.25em] text-white/30 mb-4">
              Experience
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-16">
              Track Record
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="group relative p-8 sm:p-10 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] transition-all duration-500">
              {/* Glass glow */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-white/[0.06] via-transparent to-white/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">
                      AI Video Editor
                    </h3>
                    <p className="text-white/40 text-sm">
                      Freelance / Contract
                    </p>
                  </div>
                  <span className="text-sm text-white/30 mt-2 sm:mt-0 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
                    2024 — Present
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
                  {[
                    {
                      title: "Reduced Per-Creative Cost",
                      desc: "Leveraged AI tools to slash production budgets while maintaining premium quality output for e-commerce brands.",
                    },
                    {
                      title: "Improved CTR on Ads",
                      desc: "Data-driven creative iterations with rapid A/B testing yielded significantly higher click-through rates on Meta & YouTube.",
                    },
                    {
                      title: "Fast Turnaround Times",
                      desc: "Delivered finished ad creative 80% faster than traditional production methods, enabling rapid scaling of winning creatives.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="space-y-2">
                      <div className="w-8 h-px bg-white/20 mb-3" />
                      <h4 className="text-sm font-semibold text-white/80">
                        {item.title}
                      </h4>
                      <p className="text-sm text-white/40 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── FOOTER / CONTACT ─── */}
      <footer className="relative py-32 px-6">
        {/* Top divider */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <p className="text-xs uppercase tracking-[0.25em] text-white/30 mb-6">
              Let&apos;s Work Together
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Ready to scale your
              <br />
              <span className="text-white/40" style={{ textShadow: "0 0 20px rgba(255,255,255,0.3), 0 0 40px rgba(255,255,255,0.1)" }}>ad creative?</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-white/40 mb-10 max-w-md mx-auto">
              DM me &quot;REEL&quot; for a free sample or reach out to discuss
              your next campaign.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://www.linkedin.com/in/paulgonzales24/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-8 py-3.5 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-all duration-300 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                Connect on LinkedIn
                <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="mailto:johnpaulgonzales2005@gmail.com"
                className="flex items-center gap-2 px-8 py-3.5 border border-white/20 text-white/80 rounded-full hover:border-white/40 hover:text-white transition-all duration-300 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Send an Email
              </a>
            </div>
          </ScrollReveal>

          {/* Bottom */}
          <div className="mt-24 pt-8 border-t border-white/[0.06]">
            <p className="text-xs text-white/20">
              &copy; {new Date().getFullYear()} John Paul Gonzales. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
