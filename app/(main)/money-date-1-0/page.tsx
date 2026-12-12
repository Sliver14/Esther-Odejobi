"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  ExternalLink,
  Quote,
  X,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Sparkles,
  Users,
  Lightbulb,
  Heart,
  MessageCircle,
  Play,
  Film,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";

const galleryPhotos = [
  {
    src: "https://images.pixieset.com/12171969/58b8761618e3dab84e446c78312f9fbd-large.jpg",
    alt: "Money Date 1.0 official gallery cover",
    caption: "The Inaugural Money Date Experience",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1mDR5lRhMtSNmo8bm3ZmLX7MHARQlVSwB",
    alt: "Money Date 1.0 session overview",
    caption: "Empowering Mindsets",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1oTJzajavIeYoWql-6uEtL0jIoajoCS44",
    alt: "Money Date 1.0 interactive wealth coaching",
    caption: "Interactive Wealth Coaching",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1kOjgoLNW63z9DLyOu7G-WEvwKMVy0z3N",
    alt: "Money Date 1.0 curated networking moments",
    caption: "Curated Networking Moments",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1FT9riX5i7HsughYxr7xOBqoHvISC7_K3",
    alt: "Money Date 1.0 community interaction",
    caption: "Intelligent Conversations",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1azelFIbTRyjO4c2a1jGJTyOgKF_ailPC",
    alt: "Money Date 1.0 wellness and finance panel",
    caption: "Holistic Wealth & Wellness",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1s0ZDt8rn3jLg2ubpa71rdAjDEwNKiCLT",
    alt: "Money Date 1.0 registration and welcome",
    caption: "A Warm Welcome",
  },
  {
    src: "/events/Screenshot 2026-01-07 205442.png",
    alt: "Money Date 1.0 event highlight",
    caption: "Money Date 1.0 Feature",
  },
];

const eventVideos = [
  {
    id: "1D40iLb6ubE1LX1RbMlopmA-j_bIcQIHz",
    title: "Red Carpet Moments",
    category: "Arrivals & Atmosphere",
  },
  {
    id: "1-PWOZTwDN3kt5LzvakUl4dguQ8WBNC7_",
    title: "Host & Attendee Feedback",
    category: "Highlights & Reactions",
  },
];

const testimonials = [
  {
    quote:
      "My expectation was to learn about investing, especially money market funds, mutual funds, and stocks, and to understand which investment option best suited my current financial level. Money Date gave me the clarity I was looking for.",
    tag: "Money Date 1.0 Attendee",
  },
  {
    quote:
      "It was such a beautiful experience! Thank you, Esther, for the mindset shift. It was timely, wholesome, and truly impactful.",
    tag: "Money Date 1.0 Attendee",
  },
  {
    quote:
      "Thank you for such an impactful and insightful programme. I left feeling inspired, and I don't regret attending for a second.",
    tag: "Money Date 1.0 Attendee",
  },
  {
    quote:
      "You poured into us without holding back. The value I received was worth far more than the registration fee.",
    tag: "Money Date 1.0 Attendee",
  },
];

const highlights = [
  {
    icon: Lightbulb,
    title: "Empowering Mindsets",
    desc: "Honest conversations that replaced financial anxiety with clarity and intentionality.",
  },
  {
    icon: MessageCircle,
    title: "Interactive Wealth Coaching",
    desc: "Practical breakdowns of budgeting, saving, money market funds, mutual funds, and stocks.",
  },
  {
    icon: Users,
    title: "Curated Networking",
    desc: "Meaningful connections with like-minded young professionals and accountability partners.",
  },
  {
    icon: Heart,
    title: "Holistic Wellness",
    desc: "Connecting financial growth with emotional peace and sustainable lifestyle habits.",
  },
];

export default function MoneyDate1Page() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<{
    id: string;
    title: string;
    category: string;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setActiveVideo(null);
      }
      if (lightboxIndex === null) return;
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryPhotos.length) % galleryPhotos.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex]);

  return (
    <main className="bg-anti-flash-white min-h-screen pt-20">
      {/* 1. Hero Section */}
      <section className="relative bg-rich-black text-anti-flash-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-mountain-meadow/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="container-custom relative z-10">
          <Link
            href="/#impact"
            className="inline-flex items-center gap-2 text-sm text-anti-flash-white/70 hover:text-mountain-meadow transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Impact &amp; Reach
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold uppercase tracking-widest text-mountain-meadow">
                <Badge className="bg-mountain-meadow/20 text-mountain-meadow border border-mountain-meadow/30 px-3 py-1">
                  Inaugural Edition
                </Badge>
                <span>JULY 26, 2025 · LAGOS, NIGERIA</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight">
                Money Date <span className="text-mountain-meadow">1.0</span>
              </h1>

              <p className="text-anti-flash-white/80 text-lg leading-relaxed max-w-2xl">
                The beginning of the Money Date experience. An intimate,
                high-impact physical gathering designed to help young
                professionals and entrepreneurs move past financial confusion
                through honest conversations, practical investing clarity, and
                community connection.
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-anti-flash-white/70 pt-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-mountain-meadow" />
                  <span>July 26, 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-mountain-meadow" />
                  <span>Lagos, Nigeria</span>
                </div>
              </div>

              <div className="pt-2">
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[420px] rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-black/40">
                <img
                  src="https://images.pixieset.com/12171969/58b8761618e3dab84e446c78312f9fbd-large.jpg"
                  alt="Money Date 1.0 Highlights"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* Key Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {highlights.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 90}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors h-full">
                  <div className="w-10 h-10 rounded-xl bg-mountain-meadow/20 text-mountain-meadow flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-anti-flash-white/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Event Photo Gallery */}
      <section id="gallery" className="py-20 bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-widest text-primary mb-3">
                Relive the Experience
              </p>
              <h2 className="text-3xl md:text-4xl font-heading font-semibold text-rich-black">
                Money Date 1.0 Highlights
              </h2>
              <p className="mt-3 text-muted-foreground text-base leading-relaxed">
                Take a look back at highlights from the inaugural edition of
                Money Date and relive the conversations, connections, and
                memorable moments that shaped our growing community.
              </p>
            </div>
            <a
              href="https://mide-photography.pixieset.com/moneydatewithtea/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline shrink-0"
            >
              View Full Pixieset Gallery
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryPhotos.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted border border-border/40 shadow-sm hover:shadow-xl transition-all cursor-pointer text-left"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent flex flex-col justify-end p-5">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-mountain-meadow mb-0.5">
                    Highlight 0{idx + 1}
                  </span>
                  <span className="text-white font-heading font-semibold text-base">
                    {photo.caption}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Event Videos Subsection */}
          <div className="mt-20 pt-16 border-t border-border/40">
            <div className="mb-10">
              <div className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-primary mb-2">
                <Film className="w-4 h-4" />
                <span>Video Moments</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-semibold text-rich-black">
                Event Video Highlights
              </h3>
              <p className="mt-2 text-muted-foreground text-sm sm:text-base">
                Watch red carpet arrivals, host moments, and attendee feedback from Money Date 1.0.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {eventVideos.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="group relative aspect-video rounded-2xl overflow-hidden bg-rich-black border border-border/40 shadow-sm hover:shadow-xl transition-all text-left cursor-pointer"
                >
                  <img
                    src={`https://lh3.googleusercontent.com/d/${video.id}=w600`}
                    alt={video.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-65 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-mountain-meadow/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-mountain-meadow mb-1">
                      {video.category}
                    </span>
                    <div className="text-white font-heading font-semibold text-base leading-snug">
                      {video.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Attendee Testimonials */}
      <section className="py-20 bg-anti-flash-white border-t border-border/40">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-sm uppercase tracking-widest text-primary mb-3">
              Attendee Stories
            </p>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-rich-black">
              What Past Attendees Are Saying
            </h2>
            <p className="mt-3 text-muted-foreground text-base">
              Hear directly from attendees who experienced Money Date 1.0.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {testimonials.map((item, idx) => (
              <Reveal key={idx} delay={(idx % 2) * 100}>
                <div className="h-full bg-white rounded-3xl p-8 border border-border/50 shadow-sm flex flex-col justify-between">
                  <div>
                    <Quote className="w-8 h-8 text-primary/30 mb-4" />
                    <p className="text-rich-black/85 text-sm sm:text-base leading-relaxed mb-6">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border/40">
                    <div className="text-xs text-primary font-semibold uppercase tracking-wider">
                      {item.tag}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Continue the Journey CTA */}
      <section className="py-20 bg-rich-black text-anti-flash-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-mountain-meadow">
              <Sparkles className="w-4 h-4" />
              <span>The Journey Continues</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
              See How Money Date Evolved in 2.0
            </h2>
            <p className="text-anti-flash-white/75 text-base md:text-lg leading-relaxed">
              From our inaugural gathering in July 2025 to welcoming 120+
              participants in October 2026 — explore Money Date 2.0 highlights,
              speakers, press coverage, and photos.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button
                size="lg"
                className="rounded-full px-8 bg-mountain-meadow hover:bg-mountain-meadow/90 text-white"
                asChild
              >
                <Link href="/money-date-2-0">
                  Explore Money Date 2.0
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 bg-transparent border-white/25 text-white hover:bg-white/10"
                asChild
              >
                <a
                  href="https://www.instagram.com/theesther.oj/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="w-4 h-4 mr-2" />
                  Follow on Instagram
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-rich-black border border-white/15 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-mountain-meadow">
                  {activeVideo.category}
                </span>
                <h3 className="text-lg font-heading font-semibold text-white">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => setActiveVideo(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://drive.google.com/file/d/${activeVideo.id}/preview`}
                title={activeVideo.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + galleryPhotos.length) %
                galleryPhotos.length
              );
            }}
            aria-label="Previous photo"
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryPhotos[lightboxIndex].src}
              alt={galleryPhotos[lightboxIndex].alt}
              referrerPolicy="no-referrer"
              className="max-h-[80vh] max-w-full object-contain rounded-2xl"
            />
            <div className="mt-4 bg-black/70 text-white text-xs px-4 py-1.5 rounded-full">
              {galleryPhotos[lightboxIndex].caption} · {lightboxIndex + 1} /{" "}
              {galleryPhotos.length}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % galleryPhotos.length);
            }}
            aria-label="Next photo"
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </main>
  );
}
