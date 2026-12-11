"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Users,
  Mic2,
  Layers,
  HeartPulse,
  Newspaper,
  ExternalLink,
  Quote,
  X,
  ChevronLeft,
  ChevronRight,
  Instagram,
  PlayCircle,
  Play,
  Sparkles,
  Building2,
  Film,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/Reveal";

const galleryImageIds = [
  "19kxFncwUCunqKv1mGP9qkbGM9VIR6w2G",
  "1I6oZEO8Pz-5I5ftkPRXSYp-6-yY3_szo",
  "1WNLBxt86BA4gr7ihvzYy55WEoIR9xCyj",
  "1n_ZfwTpiF70AeA3xeGTJ3DfreLrEAa05",
  "1ed1I5-9PBCzAuRnWzDJcdIySO5_i3vGh",
  "19Gfwb-HRK20Zig3PHZcY7t4mIZoeXO8A",
  "1HxUq_peKrEy6PAX4O9T1gOHiIUN31F4-",
  "1ftLUwMjE-cu9ERhwITezfKqJ2SpLVskt",
  "1ezqBdmE5_u9p4hWnScjpw5PdJkPlXNNs",
  "1DpTGab3UBHR06RtYJnnNEBXUhtkQ3z60",
  "12farHFzTgCbnvI6km0GSQGaIU_OSFmGH",
  "1Q93dt2JtcSDjU_RJeGT7LhUcfU6pdy6-",
  "1F-huBLuuLKa4EUhe5relr1Jsata6CrAf",
  "16djGves9eaLj-v8xKMY91CQQQjnb77aB",
  "1--FNn0lWTOyOAAGUdlAk1K4ZoxjmHa1V",
  "1-8iPsWvB02b7yEKaM5eY-FHLmLTgfk1o",
  "1vX_xi2jmVhVkkt0NQv94WlQ5C60xhyFZ",
  "1g0sdhCuz7wEIKrSF32jBfZlzCHfNKcx-",
  "10EoekTf7jY_AMes9QY_T96manC5JgB8E",
  "1LQw3UwT40p3qGU2zGIVjwL_KqR1tZ5Pl",
  "1wQBaqaC_ZxDr4TTHPWYAM2yFhROA9cqh",
  "1IchXVg_T7jyON55k1rt1TYeP4OR6riTI",
  "13nACnsdDsVJR6D6UGb-ODHJYTSl4Aivs",
  "1UGFnSr8W4fX_62TxWHWbO88UUAhMF78z",
  "1Ind4delEr3fnGHVRqvVYXvyMtcfHQqa1",
  "1Of8-Hgo_ONFNLPh5w08u1ALW68RbNUbW",
  "1KP0Ls79jOEwFM1X37Cnid54tjMQYey1R",
  "1bYsM-e4uHrnOrWmUsKHJ4__2sP-FyU7-",
  "163s1SomqlvDDQFnE40IXgPix9YQDqY0k",
  "1HWxFPh2ezCnmaZVdZt5payoI6Nc44eOR",
  "1strpnJJ6fOrQQS6-D_FZpQP7X2C9WMUX",
  "1gfR9IN1optJGQS7gFIUyoljHwLP9ReBU",
  "1xeq4PXf2BakM6QPwpJAtmtBfPlLpDi9g",
];

const eventVideos = [
  {
    id: "18xxCkZ2N62NmwYyDkxmI692jai6CSURF",
    title: "Official Event Highlight",
    category: "Recap",
  },
  {
    id: "18S-J9KRsnA1aurKx18GR1W3fuYCzoSfR",
    title: "Money Date 2.0 Highlights",
    category: "Recap",
  },
  {
    id: "10Jow1csU19kHVitpHlWr087wxQYstjUk",
    title: "Esther Odejobi — Host",
    category: "Host",
  },
  {
    id: "1Gwt6MPrsjvAwrtacm1pHtoTYeGjIIaCB",
    title: "Panelists Spotlight",
    category: "Speakers",
  },
  {
    id: "1-PWOZTwDN3kt5LzvakUl4dguQ8WBNC7_",
    title: "Host & Attendee Feedback",
    category: "Testimonials",
  },
  {
    id: "1D40iLb6ubE1LX1RbMlopmA-j_bIcQIHz",
    title: "Red Carpet Moments",
    category: "Arrivals",
  },
  {
    id: "1mT_TrjPitUs3FrUOlML1YJ-GR5AN3b0I",
    title: "Venue & Atmosphere",
    category: "Experience",
  },
  {
    id: "1atDlX37eyqcUEFQsES___pq8kEvCTYgB",
    title: "Registration & Check-In",
    category: "Experience",
  },
  {
    id: "1LH7bOmqjWSJkddPbf9F5zqfW_1CADSGD",
    title: "Money Date 2.0 Reel",
    category: "Reel",
  },
];

interface Speaker {
  name: string;
  role: string;
  sessionTheme?: string;
  desc: string;
  bio: string[];
  quote?: string;
  img?: string;
  initials: string;
}

const speakers: Speaker[] = [
  {
    name: "Dr. Simon Ogwu",
    role: "Executive Director/COO, AG Mortgage Bank Plc",
    sessionTheme: "BUILDING A MIND OF WEALTH",
    desc: "Distinguished Nigerian mortgage banking and real estate professional with over 15 years of experience across mortgage finance, real estate, risk management, and strategic leadership.",
    bio: [
      "Dr. Ojonimi Simon Ogwu is a distinguished Nigerian mortgage banking and real estate professional with over 15 years of experience across mortgage finance, real estate, business development, risk management, financial management, and strategic industry thought leadership.",
      "An alumnus of Ahmadu Bello University, Zaria, Dr. Ogwu holds a Doctorate in Business Administration from the University of Port Harcourt Business School and an MBA in Finance and Sustainability from the University of Cumbria, United Kingdom. He is a Fellow of the Chartered Institute of Human Capital Development (FCHCD) and a Fellow of the Chartered Institute of Administration.",
      "Dr. Ogwu began his professional career with then SunTrust Savings and Loans Limited (now SunTrust Bank), where he rose to become Head of Mortgage Banking. He subsequently served as Business Development Manager at Resort Savings and Loans Plc and later as Group Head, North Region, at Imperial Homes Mortgage Bank.",
      "He currently serves as Executive Director/Chief Operating Officer of AG Mortgage Bank Plc, where he has contributed significantly to the institution's growth and to wider conversations around housing finance and bridging the housing deficit.",
    ],
    initials: "SO",
  },
  {
    name: "Oluchukwu Chiadika",
    role: "Founder, YPFG | Fintech Growth Leader",
    sessionTheme: "Personal Finance Educator & 2-Time Author",
    desc: "Helping people make sense of money through a simplicity-first approach to personal finance, building a community of over 70,000 people along the way.",
    bio: [
      "Oluchukwu Chiadika is the Founder of Your Personal Finance Girl (YPFG), a Fintech Growth Leader, and a two-time author.",
      "For over seven years, Oluchukwu has helped people make sense of money through a simplicity-first approach to personal finance, building a community of over 70,000 people along the way.",
      "With over 180 speaking engagements and experience across finance, technology, and human behaviour, she brings a practical perspective on turning financial knowledge into action.",
    ],
    quote:
      "Because knowing what to do with your money and actually doing it are two very different things!",
    img: "/facilatator/Oluchukwu finance.png",
    initials: "OC",
  },
  {
    name: "Korede O. Ayeni",
    role: "Founder & CEO, Agrolocale",
    sessionTheme: "Agribusiness & Real Estate Entrepreneur",
    desc: "Building upscale farm estates, resort experiences, and creating strategic agricultural investment opportunities.",
    bio: [
      "Korede O. Ayeni is the Founder & CEO of Agrolocale, an agribusiness firm building upscale farm estates and farm resort experiences.",
      "With nearly a decade of experience across project management, branding, sales, marketing, and business operations, Korede has built his work around turning ideas into businesses that work.",
      "From running solar-powered farms across Ogun and Oyo States to creating investment opportunities around agriculture, his work sits at the intersection of business, investment, innovation, and impact.",
    ],
    img: "/facilatator/Korede Ayeni agri expert.png",
    initials: "KA",
  },
  {
    name: "Ademiju Fakoya",
    role: "Registered Associate Nutritionist",
    sessionTheme: "Nutrition Educator & Wellness Advocate",
    desc: "Passionate about helping people move beyond restrictive diet culture towards practical, sustainable, and evidence-based wellness.",
    bio: [
      "Ademiju Fakoya is a Registered Associate Nutritionist, Nutrition Educator, and Wellness Advocate.",
      "With over six years of experience across clinical and public health nutrition, Ademiju is passionate about helping people move beyond restrictive diet culture and towards practical, sustainable wellness.",
      "Through NutritionwithAdemi and The Carbo Club, she makes evidence-based nutrition simpler and more relatable.",
    ],
    quote:
      "Because what is the point of building wealth if your health is constantly paying the price?",
    img: "/facilatator/Wellness Ademiju Fakoya.png",
    initials: "AF",
  },
];

const testimonials = [
  {
    quote:
      "You were absolutely phenomenal today ma, and seeing you do these things just make them come alive to so many people's lives. I am so glad I came despite the odds, and I left with a whole other level of growth with regards to my finances. I feel like I graduated from the basic budgeting and saving problem I had at Money Date 1.0, and it shifted to purpose in this Money Date 2.0: What kind of life do I want to lead? Why? How much money will I require to do this, and how can I get there?",
    author: "Dr Uzoma",
    tag: "Money Date 2.0 Attendee",
  },
  {
    quote:
      "A big thank you to Esther and the Money Date platform. I would prefer to remain anonymous to others, but I genuinely want to appreciate you for the knowledge, insights, and financial discipline you have helped me develop. We are already in October, and I am happy to share that I have crossed ₦8.5 million in my financial journey! Thank you for the lessons and practical insights. Here is to greater financial growth, wiser decisions, and becoming a better steward of the resources God has placed in my hands.",
    author: "Money Date 2.0 Attendee",
    tag: "₦8.5M+ Financial Milestone",
  },
  {
    quote:
      "Thank you for all you do, Coach, and for the impact you continue to make. May God continue to strengthen you, enlarge your coast, and give you greater wisdom and grace for all that He has committed into your hands. Money Date 2.0 was a success, and we give God all the glory. We look forward to Money Date 3.0 and even greater testimonies next year, by God's grace.",
    author: "Pharm Oyindamola",
    tag: "Money Date 2.0 Attendee",
  },
  {
    quote:
      "Thank you so much for Money Date 2.0. I tried waiting behind to see you but you were very engaged and my journey was still far. I was really inspired and it was by far the greatest gift I've gotten this year and my friend loved it too.",
    author: "Precious Oreoluwa",
    tag: "Money Date 2.0 Attendee",
  },
  {
    quote:
      "I had an amazing time in Money Date 2.0. Thanks for the session, efforts put in and the overall aim to ensure we build healthy lifestyles while making money.",
    author: "Samuel",
    tag: "Money Date 2.0 Attendee",
  },
];

const supportingPartners = [
  { name: "Tryb", logo: "/partners logo/tryb.png" },
  { name: "Rehoboth Agri-Foods", logo: "/partners logo/rehoboth.png" },
  { name: "OmaBooks", logo: "/partners logo/omabooks.png" },
  { name: "Event Ninja", logo: "/partners logo/event_ninja.png" },
  { name: "Totu Shot It", logo: "/partners logo/totu_shotit.png" },
  { name: "MorezHub", logo: "/partners logo/morezhub.png" },
];

export default function MoneyDate2Page() {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<{
    id: string;
    title: string;
    category: string;
  } | null>(null);
  const [activeSpeaker, setActiveSpeaker] = useState<Speaker | null>(null);

  const visiblePhotos = showAllPhotos
    ? galleryImageIds
    : galleryImageIds.slice(0, 12);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setActiveVideo(null);
      }
      if (lightboxIndex === null) return;
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryImageIds.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryImageIds.length) % galleryImageIds.length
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
                  Event Highlights
                </Badge>
                <span>BEYOND MONEY · OCTOBER 10, 2026 · LAGOS, NIGERIA</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight">
                Money Date <span className="text-mountain-meadow">2.0</span>
              </h1>

              <p className="text-anti-flash-white/80 text-lg leading-relaxed max-w-2xl">
                Beyond Money: Building a Life That Thrives. A transformative
                live Lagos experience bringing together young professionals,
                entrepreneurs, and industry leaders for honest conversations on
                wealth creation, entrepreneurship, and holistic wellness.
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-anti-flash-white/70 pt-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-mountain-meadow" />
                  <span>October 10, 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-mountain-meadow" />
                  <span>Bridge by Obsidian, Yaba, Lagos</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                <Image
                  src="/events/money-date-2-0.jpg"
                  alt="Money Date with Esther Odejobi 2.0 Flyer"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {[
              {
                icon: Users,
                end: 120,
                suffix: "+",
                label: "Participants",
                desc: "People brought together for meaningful conversations.",
              },
              {
                icon: Mic2,
                end: 4,
                suffix: "+",
                label: "Expert voices",
                desc: "Speakers and contributors sharing practical insights.",
              },
              {
                icon: Layers,
                end: 3,
                suffix: "",
                label: "Core conversation areas",
                desc: "Finance, entrepreneurship and wellness.",
              },
              {
                icon: HeartPulse,
                end: 5,
                suffix: "+",
                label: "Health screening services",
                desc: "On-site wellness checks supporting holistic living.",
              },
            ].map((stat, idx) => (
              <Reveal key={idx} delay={idx * 90}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors h-full">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl font-heading font-bold text-mountain-meadow tabular-nums">
                      <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                    </span>
                    <stat.icon className="w-5 h-5 text-white/40" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-1">
                    {stat.label}
                  </h3>
                  <p className="text-xs text-anti-flash-white/70 leading-relaxed">
                    {stat.desc}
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
                Visual Recap
              </p>
              <h2 className="text-3xl md:text-4xl font-heading font-semibold text-rich-black">
                Event Photo Gallery
              </h2>
              <p className="mt-3 text-muted-foreground text-base leading-relaxed">
                Pictures of the venue, stage, speakers, attendees, networking,
                activities, branded materials and group photographs. Experience
                Money Date 2.0 visually.
              </p>
            </div>
            <a
              href="https://drive.google.com/drive/folders/14hwklG6W_vnzN61Q0qEA_P9CIMNVxbix"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline shrink-0"
            >
              View Full Drive Album
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {visiblePhotos.map((id, idx) => (
              <button
                key={id}
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted border border-border/40 shadow-sm hover:shadow-lg transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <img
                  src={`https://lh3.googleusercontent.com/d/${id}`}
                  alt={`Money Date 2.0 moment ${idx + 1}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </button>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8"
              onClick={() => setShowAllPhotos((prev) => !prev)}
            >
              {showAllPhotos
                ? "Show Fewer Photos"
                : `View All Event Photos`}
            </Button>
          </div>

          {/* Event Videos Subsection */}
          <div className="mt-20 pt-16 border-t border-border/40">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-primary mb-2">
                  <Film className="w-4 h-4" />
                  <span>Video Moments</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-heading font-semibold text-rich-black">
                  Event Video Highlights
                </h3>
                <p className="mt-2 text-muted-foreground text-sm sm:text-base">
                  Watch recaps, speaker spotlights, red carpet arrivals, and attendee reactions from Money Date 2.0.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {/* 3. Media Features & Press Coverage */}
      <section className="py-16 bg-anti-flash-white border-y border-border/40">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-sm uppercase tracking-widest text-primary mb-3">
              <Newspaper className="w-4 h-4" />
              <span>Media &amp; Press</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-rich-black mb-8">
              Media Features and Press Coverage
            </h2>

            <a
              href="https://independent.ng/money-date-with-esther-odejobi-2-0-brings-financial-literacy-wellness-to-the-forefront-in-lagos/"
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white rounded-3xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:min-h-[240px] bg-muted overflow-hidden border-b md:border-b-0 md:border-r border-border/40">
                  <Image
                    src="/events/independent-press-feature.jpg"
                    alt="Independent Newspaper Nigeria feature on Money Date With Esther Odejobi 2.0"
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="md:col-span-7 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <Badge variant="secondary" className="w-fit text-xs uppercase tracking-wider">
                        Independent Newspaper Nigeria
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        October 19, 2026
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-heading font-semibold text-rich-black group-hover:text-primary transition-colors mb-3">
                      Money Date With Esther Odejobi 2.0 Brings Financial Literacy,
                      Wellness To The Forefront In Lagos
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary mt-4">
                    Read Full Press Feature
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Speakers & Conversations */}
      <section id="speakers" className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-sm uppercase tracking-widest text-primary mb-3">
              Expert Voices
            </p>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-rich-black">
              A Look Back at the Speakers and Conversations at Money Date 2.0
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {speakers.map((speaker, idx) => (
              <div
                key={idx}
                onClick={() => setActiveSpeaker(speaker)}
                className="group relative rounded-3xl overflow-hidden bg-rich-black text-white border border-border/30 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between min-h-[420px]"
              >
                <div className="relative h-64 w-full bg-gradient-to-br from-primary/40 via-rich-black to-rich-black overflow-hidden">
                  {speaker.img ? (
                    <Image
                      src={speaker.img}
                      alt={speaker.name}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-900 via-rich-black to-slate-900">
                      <span className="text-5xl font-heading font-bold text-mountain-meadow/90 tracking-wider">
                        {speaker.initials}
                      </span>
                      <span className="mt-2 text-xs uppercase tracking-widest text-white/60">
                        Keynote Speaker
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-rich-black/20 to-transparent" />
                </div>

                <div className="p-6 pt-2 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-mountain-meadow mb-1">
                      {speaker.role}
                    </p>
                    <h3 className="text-xl font-heading font-bold text-white mb-2">
                      {speaker.name}
                    </h3>
                    {speaker.sessionTheme && (
                      <p className="text-xs font-medium text-white/70 mb-2">
                        {speaker.sessionTheme}
                      </p>
                    )}
                    <p className="text-xs text-white/75 line-clamp-3 leading-relaxed">
                      {speaker.desc}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-mountain-meadow group-hover:translate-x-1 transition-transform">
                    View Full Bio
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sponsors & Partners */}
      <section className="py-20 bg-anti-flash-white border-t border-border/40">
        <div className="container-custom text-center">
          <p className="text-sm uppercase tracking-widest text-primary mb-3">
            Partners &amp; Sponsors
          </p>
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-rich-black mb-4">
            Empowered by Visionary Brands
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base mb-12">
            Our lead sponsors and supporting partners made Money Date 2.0
            possible, helping create lasting financial and wellness impact.
          </p>

          {/* Lead Sponsors */}
          <div className="mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-5">
              Lead Sponsors
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="bg-white border-2 border-amber-400/70 rounded-2xl px-8 py-6 shadow-md flex items-center gap-4 min-w-[260px]">
                <div className="w-12 h-12 rounded-xl bg-emerald-900 text-amber-300 flex items-center justify-center shrink-0">
                  <Building2 className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full mb-1">
                    Lead Sponsor
                  </span>
                  <div className="text-base font-heading font-bold text-rich-black">
                    AG Mortgage Bank Plc
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-amber-400/70 rounded-2xl px-8 py-6 shadow-md flex items-center justify-center min-w-[240px] relative">
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest text-amber-700 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-full">
                  Lead Sponsor
                </span>
                <div className="relative w-40 h-12">
                  <Image
                    src="/partners logo/stable_foyers.png"
                    alt="Stable Foyers - Lead Sponsor"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Supporting Partners */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-5">
              Supporting Partners
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {supportingPartners.map((partner) => (
                <div
                  key={partner.name}
                  className="bg-white rounded-2xl p-5 h-24 flex items-center justify-center border border-border/50 shadow-sm"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Attendee Testimonials */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-sm uppercase tracking-widest text-primary mb-3">
              Attendee Voices
            </p>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-rich-black">
              Attendee Testimonials
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                className="bg-anti-flash-white rounded-3xl p-8 border border-border/40 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-primary/30 mb-4" />
                  <p className="text-rich-black/85 text-sm sm:text-base leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-border/40">
                  <div className="font-heading font-semibold text-rich-black">
                    {item.author}
                  </div>
                  <div className="text-xs text-primary font-medium mt-0.5">
                    {item.tag}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Event Highlights Video & Past Editions */}
      <section className="py-20 bg-rich-black text-anti-flash-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Video Recap */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-mountain-meadow mb-3">
                <PlayCircle className="w-4 h-4" />
                <span>Event Highlights Video</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
                Relive the Money Date 2.0 Experience
              </h2>
              <p className="text-anti-flash-white/75 text-base leading-relaxed mb-8">
                Watch the official highlight video and event recap moments on
                Instagram to get a feel for the conversations, energy, and
                community at Money Date 2.0.
              </p>
              <Button
                size="lg"
                className="rounded-full px-8 bg-mountain-meadow hover:bg-mountain-meadow/90 text-white"
                asChild
              >
                <a
                  href="https://www.instagram.com/theesther.oj/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="w-4 h-4 mr-2" />
                  Watch Recap on Instagram
                </a>
              </Button>
            </div>

            {/* Past Editions Timeline */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-mountain-meadow">
                <Sparkles className="w-4 h-4" />
                <span>Past Editions</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-white">
                The Money Date Journey
              </h2>

              <div className="space-y-4">
                <a
                  href="https://mide-photography.pixieset.com/moneydatewithtea"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block bg-white/5 border border-white/10 hover:border-mountain-meadow/50 hover:bg-white/10 rounded-2xl p-6 transition-all"
                >
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-mountain-meadow mb-2">
                    <span>Money Date 1.0</span>
                    <span>July 26, 2025</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-white/80 text-sm leading-relaxed">
                      The beginning of the Money Date experience.
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-mountain-meadow shrink-0 group-hover:translate-x-0.5 transition-transform">
                      View Gallery
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>

                <div className="bg-white/10 border border-mountain-meadow/40 rounded-2xl p-6">
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-mountain-meadow mb-2">
                    <span>Money Date 2.0</span>
                    <span>October 10, 2026</span>
                  </div>
                  <p className="text-white/90 text-sm leading-relaxed">
                    Beyond Money: financial wellness, entrepreneurship and
                    intentional living.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Be Part of the Next Money Date CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-white to-mint/20">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-rich-black mb-5">
            Be Part of the Next Money Date
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
            Money Date continues to create spaces for meaningful conversations
            around financial literacy, wealth creation, personal wellness and
            intentional living. Stay connected and follow us on social media for
            updates, announcements about upcoming editions, event highlights and
            opportunities to be part of the next Money Date experience.
          </p>
          <Button size="lg" className="rounded-full px-8" asChild>
            <a
              href="https://www.instagram.com/theesther.oj/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="w-4 h-4 mr-2" />
              Follow Money Date on Instagram
            </a>
          </Button>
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

      {/* Lightbox Modal for Photo Gallery */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + galleryImageIds.length) %
                galleryImageIds.length
              );
            }}
            aria-label="Previous photo"
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-5xl max-h-[85vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`https://lh3.googleusercontent.com/d/${galleryImageIds[lightboxIndex]}`}
              alt={`Money Date 2.0 photo ${lightboxIndex + 1}`}
              referrerPolicy="no-referrer"
              className="max-h-[85vh] max-w-full object-contain rounded-2xl"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
              {lightboxIndex + 1} / {galleryImageIds.length}
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % galleryImageIds.length);
            }}
            aria-label="Next photo"
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Speaker Bio Modal */}
      {activeSpeaker && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveSpeaker(null)}
        >
          <div
            className="bg-white text-rich-black rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveSpeaker(null)}
              aria-label="Close speaker bio"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center mb-6">
              {activeSpeaker.img ? (
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                  <Image
                    src={activeSpeaker.img}
                    alt={activeSpeaker.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-900 to-rich-black text-mountain-meadow flex items-center justify-center text-2xl font-heading font-bold shrink-0">
                  {activeSpeaker.initials}
                </div>
              )}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
                  {activeSpeaker.role}
                </p>
                <h3 className="text-2xl font-heading font-bold text-rich-black">
                  {activeSpeaker.name}
                </h3>
                {activeSpeaker.sessionTheme && (
                  <p className="text-sm font-medium text-muted-foreground mt-1">
                    {activeSpeaker.sessionTheme}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-rich-black/80 leading-relaxed">
              {activeSpeaker.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              {activeSpeaker.quote && (
                <blockquote className="border-l-4 border-primary pl-4 py-1 italic text-rich-black font-medium mt-4">
                  &ldquo;{activeSpeaker.quote}&rdquo;
                </blockquote>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
