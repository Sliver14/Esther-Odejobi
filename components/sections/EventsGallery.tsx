"use client";

import React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, ExternalLink, Calendar, MapPin, Sparkles } from "lucide-react";

const featuredEvent = {
  title: "Money Date with Esther Odejobi 2.0",
  category: "Flagship Event",
  date: "October 10, 2026",
  location: "Lagos, Nigeria",
  description:
    "Beyond Money: Building a Life That Thrives. A transformative live Lagos experience bringing 120+ participants together for honest conversations on finance, entrepreneurship, and holistic wellness.",
  impact:
    "120+ participants, 4+ expert voices, 5+ on-site health screening services, and national press coverage in Independent Newspaper.",
  image: "/events/money-date-2-0.jpg",
  link: "/money-date-2-0",
};

const eventList = [
  {
    title: "2024 in Review, 2025 in View: Your Financial Blueprint",
    category: "Webinar",
    date: "2025",
    description:
      "Practical strategies for saving, investing, and building a financial forecast to achieve clarity and confidence in the new year. Hosted by Esther Odejobi.",
    impact:
      "Empowered participants with actionable financial planning tools and a structured blueprint for the year ahead.",
    image: "/events/WhatsApp Image 2026-01-07 at 12.59.32_59ae0e78.jpg",
    galleryLink: "",
  },
  {
    title: "Youth Camp 2025: Profitable Waters",
    category: "Churches & Fellowships",
    date: "2025",
    description:
      "A 3-day youth camp featuring interactive financial discussions alongside spiritual growth, including the session 'Smart Money Moves: Making the Most of Your Finances'.",
    impact:
      "Relatable personal finance teaching tailored for young adults in a vibrant faith-based community.",
    image: "/events/WhatsApp Image 2026-01-07 at 12.59.51_755b8476.jpg",
    galleryLink: "",
  },
  {
    title: "Invest Wisely, Save Smartly: Building Wealth for Tomorrow",
    category: "Webinar",
    date: "2025",
    description:
      "Free online finance webinar focused on investing in knowledge to manage and grow your finances, featuring guest speaker Seyi Abiodun (Certified Financial Education Instructor).",
    impact:
      "Equipped attendees with practical frameworks for smart saving habits and beginner-friendly investing.",
    image: "/events/WhatsApp Image 2026-01-07 at 13.00.34_e5de1a2d.jpg",
    galleryLink: "",
  },
  {
    title: "Money Date 1.0",
    category: "Flagship Event",
    date: "July 26, 2025",
    description:
      "The inaugural physical Money Date experience — creating a safe, intentional space for real-life conversations around money, mindset, and financial clarity.",
    impact:
      "Sparked a thriving community of young professionals taking intentional control of their financial journey.",
    image: "/events/Screenshot 2026-01-07 205442.png",
    galleryLink: "https://mide-photography.pixieset.com/moneydatewithtea",
  },
];

export function EventsGallery() {
  return (
    <section
      className="py-20 lg:py-32 bg-anti-flash-white overflow-hidden"
      id="impact"
    >
      <div className="container-custom">
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-widest text-primary mb-4">
            Impact &amp; Reach
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-rich-black">
            Real Stories.{" "}
            <span className="text-gradient">Real Transformation</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg">
            Through physical events and online webinars, Esther has helped
            hundreds move from financial stress to clarity.
          </p>
        </Reveal>

        {/* Featured Editorial Event Card (Money Date 2.0) */}
        <Reveal delay={100} className="mb-10">
          <Link
            href={featuredEvent.link}
            className="group block bg-white rounded-3xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative bg-rich-black overflow-hidden flex items-center justify-center p-4 sm:p-6">
                <img
                  src={featuredEvent.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-35 pointer-events-none"
                />
                <img
                  src={featuredEvent.image}
                  alt={featuredEvent.title}
                  className="relative z-10 w-full h-auto max-h-[420px] object-contain rounded-xl group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 z-20">
                  <Badge className="bg-mountain-meadow text-white border-none px-3 py-1 shadow-md">
                    <Sparkles className="w-3 h-3 mr-1.5" />
                    {featuredEvent.category}
                  </Badge>
                </div>
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {featuredEvent.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      {featuredEvent.location}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-rich-black group-hover:text-primary transition-colors mb-4">
                    {featuredEvent.title}
                  </h3>

                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
                    {featuredEvent.description}
                  </p>

                  <div className="bg-secondary/50 border border-border/50 rounded-2xl p-4 text-xs sm:text-sm text-rich-black/80">
                    <span className="font-semibold text-primary">Impact: </span>
                    {featuredEvent.impact}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Explore Event Highlights, Gallery &amp; Press
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </Reveal>

        {/* Blog-Post Style Event List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {eventList.map((event, index) => {
            const hasLink =
              event.galleryLink && event.galleryLink.trim() !== "";

            const cardContent = (
              <article className="group h-full bg-white rounded-3xl overflow-hidden border border-border/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="relative w-full bg-muted/60 overflow-hidden flex items-center justify-center p-3 sm:p-4 min-h-[220px] max-h-[340px]">
                  <img
                    src={event.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-25 pointer-events-none"
                  />
                  <img
                    src={event.image}
                    alt={event.title}
                    className="relative z-10 w-auto max-w-full h-auto max-h-[300px] object-contain rounded-xl group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <Badge
                      variant="secondary"
                      className="bg-white/95 text-rich-black backdrop-blur-sm shadow-sm"
                    >
                      {event.category}
                    </Badge>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="text-xs font-medium text-muted-foreground mb-2">
                      {event.date}
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-rich-black group-hover:text-primary transition-colors mb-3 leading-snug">
                      {event.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {event.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/40 flex items-center justify-between gap-4">
                    <p className="text-xs text-rich-black/70 line-clamp-1">
                      <span className="font-semibold text-primary">
                        Outcome:{" "}
                      </span>
                      {event.impact}
                    </p>
                    {hasLink ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary shrink-0">
                        Gallery
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-muted-foreground shrink-0">
                        Past Session
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );

            return (
              <Reveal key={event.title} delay={(index % 2) * 100}>
                {hasLink ? (
                  <a
                    href={event.galleryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {cardContent}
                  </a>
                ) : (
                  <div className="h-full">{cardContent}</div>
                )}
              </Reveal>
            );
          })}
        </div>

        {/* Next Success Story CTA Banner */}
        <Reveal delay={100} className="mt-10">
          <div className="bg-mountain-meadow rounded-3xl p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
            <div className="text-center md:text-left max-w-xl">
              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-2">
                Be Our Next Success Story
              </h3>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                Join the hundreds of young professionals already taking control
                of their money and building intentional wealth.
              </p>
            </div>
            <Button
              size="lg"
              className="rounded-full px-8 bg-white text-mountain-meadow hover:bg-white/90 shrink-0 group"
              asChild
            >
              <a
                href="https://api.whatsapp.com/send/?phone=2347068778156&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get in Touch
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </Reveal>

        {/* Topics Covered Summary */}
        <Reveal delay={150} className="mt-8">
          <div className="bg-rich-black rounded-3xl p-8 md:p-12 text-anti-flash-white">
            <h3 className="text-xl font-heading font-bold mb-8 text-white">
              Topics covered across sessions:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
              {[
                "Financial literacy & budgeting",
                "Saving & wealth-building",
                "Investing & wealth creation",
                "Debt management strategies",
                "Income growth & diversification",
                "Money mindset & financial habits",
              ].map((topic) => (
                <div key={topic} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-mountain-meadow shrink-0" />
                  <span className="text-anti-flash-white/80">{topic}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
