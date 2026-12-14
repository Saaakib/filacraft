import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  ShoppingBag,
  Search,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Star,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Clock,
  Lightbulb,
  BookOpen,
  Settings,
  Plus,
  Trash2,
  Edit3,
  Copy,
  Check,
  ArrowRight,
  Play,
  Sliders,
  Globe,
  FileCode2,
  BarChart3,
  Layers,
  Award,
  Send,
  Lock,
  LogOut,
  Eye,
  ExternalLink,
  AlertCircle,
  Download,
  Upload
} from 'lucide-react';

const STUDIO_INFO = {
  phoneDisplay: '+8801404520070',
  phoneRaw: '8801404520070',
  address: 'Chowdhury Machinaries Market, Enayet Bazar, Chattogram.'
};

// ============================================================================
// SUPABASE CLOUD DATABASE CONFIGURATION (Live Connected)
// ============================================================================
const SUPABASE_URL = 'https://zcjnayjnphinbnlesmdl.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_mbMTJs9UwqejCV0MZE1eYw_doTkFbSy';

const isSupabaseConfigured = () =>
  SUPABASE_URL.startsWith('https://') && SUPABASE_ANON_KEY.length > 20;

async function cloudFetchStore(key) {
  if (!isSupabaseConfigured()) return null;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/filacraft_store?id=eq.${encodeURIComponent(key)}&select=data`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`
        }
      }
    );
    if (!res.ok) return null;
    const rows = await res.json();
    return rows?.[0]?.data ?? null;
  } catch {
    return null;
  }
}

async function cloudSaveStore(key, data) {
  if (!isSupabaseConfigured()) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/filacraft_store`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates'
      },
      body: JSON.stringify({
        id: key,
        data,
        updated_at: new Date().toISOString()
      })
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ============================================================================
// INITIAL SEED DATA (100% Editable via the Admin Portal)
// ============================================================================

const INITIAL_HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: 'Flagship Kinetic Edition • 01 / 10',
    title: 'Solaris Slow-Motion Edison Windmill',
    subtitle:
      'Hand-forged solid brass turbine blades rotating in hypnotic 14 RPM slow motion around a warm 2200K spiral carbon-filament Edison bulb.',
    ctaText: 'Explore Kinetic Lamp',
    targetCategory: 'Edison Projects',
    videoUrl: '',
    kineticType: 'windmill',
    accentTag: '14 RPM Whisper-Quiet Gear Drive'
  },
  {
    id: 'slide-2',
    badge: 'Bespoke Horology • 02 / 10',
    title: 'Chronos Exposed-Gear Customized Clock',
    subtitle:
      'Architectural smoked-walnut wall timepiece illuminated by dual miniature tubular filament bulbs and precision silent sweep escapement.',
    ctaText: 'Customize Your Clock',
    targetCategory: 'Customized Clocks',
    videoUrl: '',
    kineticType: 'clock',
    accentTag: 'Custom Engraving Included'
  },
  {
    id: 'slide-3',
    badge: 'Filament Artistry • 03 / 10',
    title: 'Aether Levitating Edison Desk Luminary',
    subtitle:
      'Electromagnetic suspension meets hand-blown amber glass—hovering mid-air with wireless induction filament glow.',
    ctaText: 'View Edison Series',
    targetCategory: 'Edison Projects',
    videoUrl: '',
    kineticType: 'levitate',
    accentTag: 'Zero-Contact Magnetic Hover'
  },
  {
    id: 'slide-4',
    badge: 'Heritage Timepiece • 04 / 10',
    title: 'Valkyrie Nixie & Filament Mantel Clock',
    subtitle:
      'Retro-futuristic hybrid horology combining warm vacuum-tube warmth with solid brushed copper casing.',
    ctaText: 'Discover Clocks',
    targetCategory: 'Customized Clocks',
    videoUrl: '',
    kineticType: 'nixie',
    accentTag: 'Limited Artisan Batch'
  },
  {
    id: 'slide-5',
    badge: 'Architectural Lighting • 05 / 10',
    title: 'Helios Triple-Spoke Windmill Chandelier',
    subtitle:
      'Counter-rotating brass vanes casting dancing warm amber shadows across luxury dining and studio spaces.',
    ctaText: 'Shop Chandeliers',
    targetCategory: 'Edison Projects',
    videoUrl: '',
    kineticType: 'windmill',
    accentTag: 'Dimmer & Speed Controlled'
  },
  {
    id: 'slide-6',
    badge: 'Bespoke Commission • 06 / 10',
    title: 'Monarch Personalized Roman Skeleton Clock',
    subtitle:
      'Laser-cut matte obsidian steel dial backlit by warm micro-Edison strips—tailored with your family crest or studio name.',
    ctaText: 'Order Bespoke Clock',
    targetCategory: 'Customized Clocks',
    videoUrl: '',
    kineticType: 'clock',
    accentTag: 'Made to Order in 7 Days'
  },
  {
    id: 'slide-7',
    badge: 'Kinetic Sculpture • 07 / 10',
    title: 'Pendulum Harmonic Filament Tower',
    subtitle:
      'A rhythmic brass pendulum swings past a vertical squirrel-cage filament core, creating meditative evening ambiance.',
    ctaText: 'Explore Kinetic Art',
    targetCategory: 'Kinetic Art',
    videoUrl: '',
    kineticType: 'pendulum',
    accentTag: 'Solid Teak & Aged Brass'
  },
  {
    id: 'slide-8',
    badge: 'Collector’s Desk Piece • 08 / 10',
    title: 'Tesla Coil & Edison Dual-Chamber Lamp',
    subtitle:
      'Industrial steampunk engineering crafted with heavy borosilicate glass, copper windings, and rotary dimmer valve.',
    ctaText: 'View Engineering Specs',
    targetCategory: 'Edison Projects',
    videoUrl: '',
    kineticType: 'levitate',
    accentTag: 'Stepless Brass Rotary Dimmer'
  },
  {
    id: 'slide-9',
    badge: 'Executive Gift Series • 09 / 10',
    title: 'Astronomical Gear-Train Table Clock',
    subtitle:
      'Visible synchronized brass gear ratios housed in an heirloom walnut frame with warm under-glow filament accents.',
    ctaText: 'Explore Gift Clocks',
    targetCategory: 'Customized Clocks',
    videoUrl: '',
    kineticType: 'clock',
    accentTag: 'Luxury Velvet Presentation Box'
  },
  {
    id: 'slide-10',
    badge: 'Signature Studio Collection • 10 / 10',
    title: 'FilaCraft Bespoke Lighting & Horology',
    subtitle:
      'Every piece is individually wired, calibrated, and signed in our studio—bringing timeless warmth into modern architecture.',
    ctaText: 'Browse Full Catalog',
    targetCategory: 'All',
    videoUrl: '',
    kineticType: 'windmill',
    accentTag: '2-Year Artisan Craftsmanship Warranty'
  }
];

const INITIAL_PRODUCTS = [
  {
    id: 'prod-solaris-windmill',
    title: 'Solaris Slow-Motion Edison Windmill Lamp',
    slug: 'solaris-slow-motion-edison-windmill-lamp',
    category: 'Edison Projects',
    price: 12500,
    comparePrice: 14800,
    rating: 4.9,
    reviewsCount: 48,
    badge: 'Flagship Bestseller',
    inStock: true,
    shortDescription:
      'Handcrafted solid brass slow-motion windmill sculpture powered by a whisper-quiet precision motor and an oversized 2200K spiral filament Edison bulb.',
    description:
      'Engineered to transform any room into a warm, meditative sanctuary, the Solaris Slow-Motion Edison Windmill pairs old-world carbon-filament glow with hypnotic 14 RPM kinetic motion. Each brass blade is hand-balanced so the turbine glides effortlessly without noise, casting soft golden light patterns across walls and ceilings.',
    videoUrl: '',
    kineticPreview: 'windmill',
    images: [
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=1000&q=85'
    ],
    specifications: [
      { key: 'Bulb Type', value: 'G125 Spiral Carbon-Filament Edison (2200K Warm Amber)' },
      { key: 'Rotation Speed', value: '14 RPM Ultra-Smooth Slow-Motion Gear Drive' },
      { key: 'Chassis Material', value: 'Solid Brushed Brass & Seasoned Burma Teak Base' },
      { key: 'Power & Dimming', value: '220V AC with Stepless Brass Rotary Dimmer & Speed Dial' },
      { key: 'Dimensions', value: '38 cm (H) × 26 cm (W) × 16 cm (D)' },
      { key: 'Warranty', value: '2 Years FilaCraft Studio Electrical & Motor Warranty' }
    ],
    customizableOptions: ['Engraved Brass Nameplate', '2200K Ultra-Warm Bulb', '2700K Soft Gold Bulb'],
    seo: {
      metaTitle: 'Solaris Slow-Motion Edison Windmill Lamp | FilaCraft Bespoke Lighting',
      metaDescription:
        'Buy the handcrafted Solaris Slow-Motion Edison Windmill Lamp by FilaCraft. Solid brass kinetic blades, 2200K spiral filament bulb, and stepless dimmer.',
      keywords: 'edison windmill lamp, kinetic edison light, handmade brass lamp, filacraft lighting'
    }
  },
  {
    id: 'prod-chronos-clock',
    title: 'Chronos Exposed-Gear Customized Edison Clock',
    slug: 'chronos-exposed-gear-customized-edison-clock',
    category: 'Customized Clocks',
    price: 9800,
    comparePrice: 11500,
    rating: 5.0,
    reviewsCount: 34,
    badge: 'Custom Engraved',
    inStock: true,
    shortDescription:
      'Bespoke open-gear architectural wall & desk clock framed in smoked walnut with dual tubular T10 Edison filament illumination.',
    description:
      'Designed for collectors of fine horology and industrial design, the Chronos Customized Edison Clock merges precision silent movement with glowing vintage filament tubes. Personalize the center dial with custom typography, dates, or corporate emblems laser-etched onto anodized brass.',
    videoUrl: '',
    kineticPreview: 'clock',
    images: [
      'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1000&q=85'
    ],
    specifications: [
      { key: 'Horology Movement', value: 'High-Torque Japanese Silent Sweep Quartz + Kinetic Gear Train' },
      { key: 'Illumination', value: 'Dual T10 185mm Vintage Filament Tubes (Dimmable)' },
      { key: 'Frame & Dial', value: 'Kiln-Dried Smoked Walnut & CNC-Machined Brass Gears' },
      { key: 'Dial Diameter', value: '42 cm (16.5 Inches) Wall & Stand Dual Mount' },
      { key: 'Personalization', value: 'Custom Laser-Engraved Dial Text / Logo Included' },
      { key: 'Power Supply', value: 'Braided Cloth 220V Cord with Inline Dimmer Switch' }
    ],
    customizableOptions: ['Roman Numerals', 'Minimalist Baton Markers', 'Custom Name/Logo Dial'],
    seo: {
      metaTitle: 'Chronos Customized Edison Gear Clock | Bespoke Wooden & Brass Clocks',
      metaDescription:
        'Order a custom engraved Chronos Exposed-Gear Edison Clock handcrafted from smoked walnut and solid brass by FilaCraft.',
      keywords: 'customized wall clock, edison bulb clock, exposed gear clock, bespoke horology'
    }
  }
];

const INITIAL_BLOGS = [
  {
    id: 'blog-edison-warmth',
    title: 'Why 2200K Edison Filament Lighting Transforms Modern Living Spaces',
    slug: 'why-2200k-edison-filament-lighting-transforms-living-spaces',
    category: 'Lighting Design & Science',
    author: 'FilaCraft Editorial Studio',
    publishedAt: '2025-05-12',
    readTime: '5 min read',
    coverImage:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=85',
    excerpt:
      'Discover how warm amber spiral filaments reduce evening eye strain, elevate architectural textures, and pair with slow-motion brass kinetic art.',
    segments: [
      {
        heading: '1. The Science of 2200K Amber Warmth vs. Harsh LED Glare',
        body: 'Modern interiors often suffer from harsh, clinical 6000K cool-white LED glare that disrupts evening relaxation. At FilaCraft, every luminaire is calibrated around the golden 2200K–2400K spectrum—the exact color temperature of classic carbon-filament Edison bulbs.',
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85',
        caption: 'Hand-wound 2200K spiral carbon filament casting golden ambient warmth.'
      },
      {
        heading: '2. Pairing Brushed Brass & Walnut with Slow-Motion Kinetic Art',
        body: 'When warm amber light grazes brushed brass and natural walnut grain, it creates layered depth and shadow rather than flat illumination. Combining this warm glow with gentle, slow-motion kinetic movement—such as our 14 RPM Solaris Windmill—introduces a calming visual rhythm to reading corners and executive desks.',
        image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1000&q=85',
        caption: 'Solid brass blades balanced for whisper-quiet 14 RPM rotation.'
      },
      {
        heading: '3. Commissioning Customized Horology for Timeless Spaces',
        body: 'Whether you are commissioning a customized Edison wall clock or selecting a statement desk lamp, choosing dimmable filament lighting allows you to tune the mood from focused studio clarity to late-night candlelight warmth.',
        image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=1000&q=85',
        caption: 'Chronos Exposed-Gear Customized Clock illuminated by twin filament tubes.'
      }
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=1000&q=85'
    ],
    content: '',
    seo: {
      metaTitle: 'Why 2200K Edison Filament Lighting Transforms Modern Interiors | FilaCraft',
      metaDescription:
        'Learn the design science behind 2200K warm Edison filament bulbs, brass kinetic lamps, and bespoke lighting aesthetics.',
      keywords: '2200k edison bulb, warm ambient lighting, bespoke edison lamp, luxury home decor'
    }
  }
];

// ============================================================================
// UTILITY FUNCTIONS (SEO Slugifier, JSON-LD Generator, Currency Formatter)
// ============================================================================

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');

const formatPrice = (amount) => `৳${Number(amount || 0).toLocaleString('en-BD')}`;

// ============================================================================
// KINETIC VISUAL ENGINE (Slow-Motion Windmill, Gear Clock & Levitating Bulb)
// ============================================================================

function KineticArtisanStage({ type = 'windmill', compact = false }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden select-none ${
        compact ? 'w-full h-full min-h-[260px]' : 'w-full h-full min-h-[380px] sm:min-h-[460px]'
      }`}
    >
      {/* Warm Ambient Filament Radial Aura */}
      <div
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(245,158,11,0.34) 0%, rgba(217,119,6,0.12) 45%, rgba(10,9,8,0) 72%)',
          animation: 'filamentPulse 5s ease-in-out infinite'
        }}
      />

      {type === 'clock' ? (
        /* Exposed-Gear Horology Slow-Motion Stage */
        <svg
          viewBox="0 0 400 400"
          className={`${compact ? 'w-56 h-56' : 'w-72 h-72 sm:w-96 sm:h-96'} drop-shadow-[0_0_35px_rgba(245,158,11,0.35)]`}
        >
          <defs>
            <radialGradient id="clockGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#92400E" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#0A0908" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="185" fill="url(#clockGlow)" />
          <circle cx="200" cy="200" r="165" fill="none" stroke="url(#brassGrad)" strokeWidth="3" />
          <circle cx="200" cy="200" r="152" fill="none" stroke="#F59E0B" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />

          {/* Hour Markers */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 200 + 135 * Math.sin(angle);
            const y1 = 200 - 135 * Math.cos(angle);
            const x2 = 200 + 150 * Math.sin(angle);
            const y2 = 200 - 150 * Math.cos(angle);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#FBBF24"
                strokeWidth={i % 3 === 0 ? '3.5' : '1.5'}
                strokeLinecap="round"
              />
            );
          })}

          {/* Slow-Rotating Outer Skeleton Gear */}
          <g style={{ transformOrigin: '200px 200px', animation: 'spinSlow 36s linear infinite' }}>
            <circle cx="200" cy="200" r="95" fill="none" stroke="url(#brassGrad)" strokeWidth="6" strokeDasharray="14 8" />
            <circle cx="200" cy="200" r="78" fill="none" stroke="#B45309" strokeWidth="2" />
            {Array.from({ length: 6 }).map((_, idx) => (
              <line
                key={idx}
                x1="200"
                y1="122"
                x2="200"
                y2="278"
                stroke="url(#brassGrad)"
                strokeWidth="3"
                transform={`rotate(${idx * 30} 200 200)`}
              />
            ))}
          </g>

          {/* Counter-Rotating Inner Escapement Gear */}
          <g style={{ transformOrigin: '200px 200px', animation: 'spinReverseSlow 22s linear infinite' }}>
            <circle cx="200" cy="200" r="46" fill="none" stroke="#FDE68A" strokeWidth="5" strokeDasharray="8 6" />
          </g>

          {/* Glowing Center Edison Filament Core */}
          <circle cx="200" cy="200" r="16" fill="#1C1917" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="200" cy="200" r="7" fill="#FDE047" />

          {/* Clock Hands */}
          <line x1="200" y1="200" x2="200" y2="108" stroke="#FEF3C7" strokeWidth="4" strokeLinecap="round" />
          <line
            x1="200"
            y1="200"
            x2="275"
            y2="165"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ transformOrigin: '200px 200px', animation: 'spinSlow 60s linear infinite' }}
          />
        </svg>
      ) : type === 'levitate' ? (
        /* Levitating Edison Bulb Stage */
        <svg
          viewBox="0 0 400 400"
          className={`${compact ? 'w-56 h-56' : 'w-72 h-72 sm:w-96 sm:h-96'} drop-shadow-[0_0_40px_rgba(245,158,11,0.45)]`}
        >
          <defs>
            <radialGradient id="bulbGlass" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#78350F" stopOpacity="0.15" />
            </radialGradient>
          </defs>
          {/* Floating Bulb Assembly */}
          <g style={{ animation: 'floatSlow 5.5s ease-in-out infinite' }}>
            <ellipse cx="200" cy="155" rx="68" ry="82" fill="url(#bulbGlass)" stroke="#FBBF24" strokeWidth="2" />
            {/* Spiral Filament */}
            <path
              d="M185 215 L185 155 Q185 130 200 130 Q215 130 215 155 L215 215"
              fill="none"
              stroke="#FEF9C3"
              strokeWidth="3"
            />
            <path
              d="M182 162 C192 152, 208 172, 218 162 M182 148 C192 138, 208 158, 218 148"
              fill="none"
              stroke="#FDE047"
              strokeWidth="2.5"
            />
            {/* Brass Screw Cap */}
            <rect x="178" y="232" width="44" height="28" rx="6" fill="#B45309" stroke="#FDE68A" strokeWidth="1.5" />
            <line x1="178" y1="241" x2="222" y2="241" stroke="#FDE68A" strokeWidth="1.5" />
            <line x1="178" y1="250" x2="222" y2="250" stroke="#FDE68A" strokeWidth="1.5" />
          </g>
          {/* Electromagnetic Walnut & Brass Pedestal */}
          <ellipse cx="200" cy="312" rx="95" ry="14" fill="none" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 6" />
          <rect x="115" y="325" width="170" height="26" rx="8" fill="#292524" stroke="#D97706" strokeWidth="2" />
        </svg>
      ) : (
        /* Signature Slow-Motion Edison Windmill Stage */
        <svg
          viewBox="0 0 420 420"
          className={`${compact ? 'w-56 h-56' : 'w-80 h-80 sm:w-[410px] sm:h-[410px]'} drop-shadow-[0_0_45px_rgba(245,158,11,0.42)]`}
        >
          <defs>
            <radialGradient id="edisonCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF9C3" stopOpacity="1" />
              <stop offset="30%" stopColor="#FBBF24" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#D97706" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0A0908" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bladeGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#D97706" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#78350F" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Outer Architectural Halo Ring */}
          <circle cx="210" cy="195" r="158" fill="none" stroke="#F59E0B" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="3 7" />
          <circle cx="210" cy="195" r="138" fill="url(#edisonCore)" />

          {/* Windmill Stand & Teak Base */}
          <path d="M204 210 L194 358 L226 358 L216 210 Z" fill="#44403C" stroke="#B45309" strokeWidth="1.5" />
          <rect x="135" y="356" width="150" height="22" rx="7" fill="#1C1917" stroke="#D97706" strokeWidth="2" />

          {/* Slow-Motion Rotating 6-Blade Brass Windmill Turbine (14 RPM Feel) */}
          <g style={{ transformOrigin: '210px 195px', animation: 'spinSlow 26s linear infinite' }}>
            {Array.from({ length: 6 }).map((_, index) => (
              <g key={index} transform={`rotate(${index * 60} 210 195)`}>
                {/* Precision Brass Arm */}
                <line x1="210" y1="195" x2="210" y2="52" stroke="#FDE68A" strokeWidth="2.5" />
                {/* Sculpted Kinetic Windmill Sail */}
                <path
                  d="M210 62 L238 82 L230 148 L210 142 Z"
                  fill="url(#bladeGold)"
                  stroke="#FEF3C7"
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>

          {/* Central Glowing Edison Bulb & Spiral Filament */}
          <circle cx="210" cy="195" r="34" fill="#F59E0B" fillOpacity="0.25" stroke="#FDE68A" strokeWidth="2" />
          <circle cx="210" cy="195" r="18" fill="#FEF08A" />
          <circle cx="210" cy="195" r="9" fill="#FFFFFF" />
        </svg>
      )}
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & Routing State (Hash-based for direct bookmarking & zero-CLS)
  const [activePage, setActivePage] = useState('home'); // 'home' | 'products' | 'blog' | 'about' | 'contact' | 'admin'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Persistent State via localStorage
  const [customCategories, setCustomCategories] = useState(() => {
    try {
      const saved = localStorage.getItem('filacraft_categories_v1');
      return saved ? JSON.parse(saved) : ['Edison Projects', 'Customized Clocks', 'Kinetic Art'];
    } catch {
      return ['Edison Projects', 'Customized Clocks', 'Kinetic Art'];
    }
  });

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('filacraft_products_v1');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [blogs, setBlogs] = useState(() => {
    try {
      const saved = localStorage.getItem('filacraft_blogs_v1');
      return saved ? JSON.parse(saved) : INITIAL_BLOGS;
    } catch {
      return INITIAL_BLOGS;
    }
  });

  const [heroSlides, setHeroSlides] = useState(() => {
    try {
      const saved = localStorage.getItem('filacraft_slides_v1');
      return saved ? JSON.parse(saved) : INITIAL_HERO_SLIDES;
    } catch {
      return INITIAL_HERO_SLIDES;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('filacraft_orders_v1');
      return saved
        ? JSON.parse(saved)
        : [
            {
              id: 'FC-9042',
              customerName: 'Arefin Chowdhury',
              phone: '+880 1711-000000',
              address: 'House 14, Road 7, Banani, Dhaka',
              items: [{ title: 'Solaris Slow-Motion Edison Windmill Lamp', qty: 1, price: 12500, customNote: 'Engrave: A. Chowdhury' }],
              total: 12500,
              status: 'Confirmed',
              createdAt: '2025-05-14'
            }
          ];
    } catch {
      return [];
    }
  });

  const [inquiries, setInquiries] = useState(() => {
    try {
      const saved = localStorage.getItem('filacraft_inquiries_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Shopping Cart & Checkout Drawer
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Hero Slider State (10 Slides)
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);

  // Toast Notification Banner (No alert() used anywhere)
  const [toast, setToast] = useState(null);
  const [cloudReady, setCloudReady] = useState(false);
  const [cloudStatus, setCloudStatus] = useState('checking'); // 'checking' | 'connected' | 'table_missing'

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Manual Force Sync helper so existing PC data pushes immediately to Supabase
  const syncAllToCloudNow = async () => {
    const ok = await cloudSaveStore('products', products);
    if (ok) {
      await Promise.all([
        cloudSaveStore('categories', customCategories),
        cloudSaveStore('blogs', blogs),
        cloudSaveStore('slides', heroSlides),
        cloudSaveStore('orders', orders),
        cloudSaveStore('inquiries', inquiries)
      ]);
      setCloudStatus('connected');
      showToast('Synced! Now all mobile devices will see your latest products & blogs.');
    } else {
      setCloudStatus('table_missing');
      showToast('Supabase table "filacraft_store" not found! Run the SQL query in Supabase first.', 'error');
    }
  };

  // Initial Cloud Hydration (Loads global catalog, blogs, slides & orders across all devices)
  useEffect(() => {
    let active = true;
    async function loadFromCloud() {
      if (!isSupabaseConfigured()) {
        setCloudReady(true);
        return;
      }
      try {
        const probe = await fetch(
          `${SUPABASE_URL}/rest/v1/filacraft_store?select=id&limit=1`,
          {
            headers: {
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${SUPABASE_ANON_KEY}`
            }
          }
        );
        if (!active) return;
        setCloudStatus(probe.ok ? 'connected' : 'table_missing');
      } catch {
        if (active) setCloudStatus('table_missing');
      }
      const [cCats, cProds, cBlogs, cSlides, cOrders, cInq] = await Promise.all([
        cloudFetchStore('categories'),
        cloudFetchStore('products'),
        cloudFetchStore('blogs'),
        cloudFetchStore('slides'),
        cloudFetchStore('orders'),
        cloudFetchStore('inquiries')
      ]);
      if (!active) return;
      if (Array.isArray(cCats) && cCats.length) setCustomCategories(cCats);
      if (Array.isArray(cProds) && cProds.length) setProducts(cProds);
      if (Array.isArray(cBlogs) && cBlogs.length) setBlogs(cBlogs);
      if (Array.isArray(cSlides) && cSlides.length) setHeroSlides(cSlides);
      if (Array.isArray(cOrders)) setOrders(cOrders);
      if (Array.isArray(cInq)) setInquiries(cInq);
      setCloudReady(true);
    }
    loadFromCloud();
    return () => {
      active = false;
    };
  }, []);

  // Sync state changes to localStorage & Supabase Cloud
  useEffect(() => {
    try {
      localStorage.setItem('filacraft_categories_v1', JSON.stringify(customCategories));
    } catch {}
    if (cloudReady) cloudSaveStore('categories', customCategories);
  }, [customCategories, cloudReady]);

  useEffect(() => {
    try {
      localStorage.setItem('filacraft_products_v1', JSON.stringify(products));
    } catch {}
    if (cloudReady) cloudSaveStore('products', products);
  }, [products, cloudReady]);

  useEffect(() => {
    try {
      localStorage.setItem('filacraft_blogs_v1', JSON.stringify(blogs));
    } catch {}
    if (cloudReady) cloudSaveStore('blogs', blogs);
  }, [blogs, cloudReady]);

  useEffect(() => {
    try {
      localStorage.setItem('filacraft_slides_v1', JSON.stringify(heroSlides));
    } catch {}
    if (cloudReady) cloudSaveStore('slides', heroSlides);
  }, [heroSlides, cloudReady]);

  useEffect(() => {
    try {
      localStorage.setItem('filacraft_orders_v1', JSON.stringify(orders));
    } catch {}
    if (cloudReady) cloudSaveStore('orders', orders);
  }, [orders, cloudReady]);

  useEffect(() => {
    try {
      localStorage.setItem('filacraft_inquiries_v1', JSON.stringify(inquiries));
    } catch {}
    if (cloudReady) cloudSaveStore('inquiries', inquiries);
  }, [inquiries, cloudReady]);

  // Auto-advance 10-Slide Hero Showcase every 6.5 seconds
  useEffect(() => {
    if (activePage !== 'home' || isSliderPaused || heroSlides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [activePage, isSliderPaused, heroSlides.length]);

  // Dynamic SEO Head Tags & JSON-LD Injection
  useEffect(() => {
    if (selectedProduct) {
      document.title = selectedProduct.seo?.metaTitle || `${selectedProduct.title} | FilaCraft`;
    } else if (selectedBlog) {
      document.title = selectedBlog.seo?.metaTitle || `${selectedBlog.title} | FilaCraft Journal`;
    } else {
      const titles = {
        home: 'FilaCraft | Bespoke Edison Lighting, Slow-Motion Windmills & Customized Clocks',
        products: 'Collection | FilaCraft Edison Projects & Customized Clocks',
        blog: 'The Filament Journal | Lighting Design & Horology SEO Blog | FilaCraft',
        about: 'Our Craft & Heritage | FilaCraft Studio',
        contact: 'Custom Commissions & Contact | FilaCraft',
        admin: 'Admin Studio & SEO Command Center | FilaCraft'
      };
      document.title = titles[activePage] || titles.home;
    }
  }, [activePage, selectedProduct, selectedBlog]);

  // Navigate helper
  const navigateTo = (page, category = 'All') => {
    setActivePage(page);
    setSelectedCategory(category);
    setSelectedProduct(null);
    setSelectedBlog(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart Operations
  const addToCart = (product, customNote = '') => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.customNote === customNote
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].qty += 1;
        return updated;
      }
      return [...prev, { product, qty: 1, customNote }];
    });
    setCartOpen(true);
    showToast(`Added "${product.title}" to your FilaCraft bag.`);
  };

  const updateCartQty = (idx, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, qty: Math.max(0, item.qty + delta) } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [cart]
  );

  const categories = useMemo(() => ['All', ...customCategories], [customCategories]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0A0908] text-stone-100 font-sans selection:bg-amber-500/30 selection:text-amber-200 flex flex-col">
      {/* Global Keyframe Animations for Slow-Motion Kinetic Pieces */}
      <style>{`
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinReverseSlow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes filamentPulse {
          0%, 100% { opacity: 0.72; transform: scale(0.98); }
          50% { opacity: 1; transform: scale(1.04); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
      `}</style>

      {/* Toast Notification Banner */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-stone-900/95 backdrop-blur-xl border border-amber-500/40 text-stone-100 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade-in">
          {toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
          )}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* ====================================================================
          TOP LUXURY NAVIGATION HEADER (With Category Dropdown & Admin Access)
         ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#0A0908]/88 backdrop-blur-xl border-b border-amber-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400/20 to-amber-700/20 border border-amber-500/40 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.25)] group-hover:shadow-[0_0_28px_rgba(245,158,11,0.45)] transition-all">
              <Lightbulb className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold tracking-tight bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                FilaCraft
              </span>
              <span className="block text-[10px] uppercase tracking-[0.24em] text-stone-400 -mt-1">
                Edison & Horology
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <button
              onClick={() => navigateTo('home')}
              className={`transition-colors ${
                activePage === 'home' && !selectedProduct ? 'text-amber-400' : 'text-stone-300 hover:text-amber-300'
              }`}
            >
              Home
            </button>

            {/* Products Dropdown Menu */}
            <div className="relative group">
              <button
                onClick={() => navigateTo('products', 'All')}
                className={`flex items-center gap-1 py-2 transition-colors ${
                  activePage === 'products' || selectedProduct
                    ? 'text-amber-400'
                    : 'text-stone-300 hover:text-amber-300'
                }`}
              >
                <span>Products</span>
                <ChevronRight className="w-3.5 h-3.5 rotate-90 text-amber-400/80" />
              </button>

              {/* Category Mega-Dropdown */}
              <div className="absolute left-0 top-full pt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-2 rounded-2xl bg-[#141210]/95 backdrop-blur-2xl border border-amber-500/25 shadow-2xl space-y-1">
                  <button
                    onClick={() => navigateTo('products', 'All')}
                    className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-500/10 text-left transition-colors group/item"
                  >
                    <div className="p-2 rounded-lg bg-stone-900 border border-stone-800 text-amber-400 group-hover/item:border-amber-500/40">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-stone-100 group-hover/item:text-amber-300">
                        All Creations
                      </div>
                      <div className="text-xs text-stone-400">Complete bespoke catalog</div>
                    </div>
                  </button>
                  {customCategories.map((catName) => (
                    <button
                      key={catName}
                      onClick={() => navigateTo('products', catName)}
                      className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-500/10 text-left transition-colors group/item"
                    >
                      <div className="p-2 rounded-lg bg-stone-900 border border-stone-800 text-amber-400 group-hover/item:border-amber-500/40">
                        <Lightbulb className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-stone-100 group-hover/item:text-amber-300">
                          {catName}
                        </div>
                        <div className="text-xs text-stone-400">Browse {catName}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => navigateTo('blog')}
              className={`transition-colors ${
                activePage === 'blog' || selectedBlog ? 'text-amber-400' : 'text-stone-300 hover:text-amber-300'
              }`}
            >
              Blog & SEO Journal
            </button>

            <button
              onClick={() => navigateTo('about')}
              className={`transition-colors ${
                activePage === 'about' ? 'text-amber-400' : 'text-stone-300 hover:text-amber-300'
              }`}
            >
              About Craft
            </button>

            <button
              onClick={() => navigateTo('contact')}
              className={`transition-colors ${
                activePage === 'contact' ? 'text-amber-400' : 'text-stone-300 hover:text-amber-300'
              }`}
            >
              Custom Order / Contact
            </button>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Admin Portal Button */}
            <button
              onClick={() => navigateTo('admin')}
              title="Open FilaCraft Admin & SEO Studio"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                activePage === 'admin'
                  ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.4)]'
                  : 'bg-stone-900/90 text-amber-300 border-amber-500/30 hover:border-amber-400'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>

            {/* Cart Trigger */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-stone-900/90 border border-stone-800 hover:border-amber-500/40 text-stone-200 hover:text-amber-300 transition-all"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-500 text-stone-950 text-[11px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-200"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#12100E] border-b border-amber-500/20 px-4 py-4 space-y-2">
            {[
              { id: 'home', label: 'Home' },
              { id: 'products', label: 'All Products' },
              { id: 'blog', label: 'Blog & SEO Journal' },
              { id: 'about', label: 'About Craft' },
              { id: 'contact', label: 'Custom Order / Contact' },
              { id: 'admin', label: 'Admin Studio & SEO' }
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => navigateTo(nav.id)}
                className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-stone-200 hover:bg-amber-500/10 hover:text-amber-300"
              >
                {nav.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ====================================================================
          MAIN DYNAMIC VIEW ROUTER
         ==================================================================== */}
      <main className="flex-1 relative z-10">
        {activePage === 'admin' ? (
          <AdminPortal
            products={products}
            setProducts={setProducts}
            customCategories={customCategories}
            setCustomCategories={setCustomCategories}
            blogs={blogs}
            setBlogs={setBlogs}
            heroSlides={heroSlides}
            setHeroSlides={setHeroSlides}
            orders={orders}
            setOrders={setOrders}
            inquiries={inquiries}
            setInquiries={setInquiries}
            cloudStatus={cloudStatus}
            onForceCloudSync={syncAllToCloudNow}
            showToast={showToast}
            onExitAdmin={() => navigateTo('home')}
          />
        ) : selectedProduct ? (
          <ProductDetailView
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
            onAddToCart={addToCart}
            relatedProducts={products.filter((p) => p.id !== selectedProduct.id).slice(0, 3)}
            onSelectProduct={(prod) => {
              setSelectedProduct(prod);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : selectedBlog ? (
          <BlogDetailView
            blog={selectedBlog}
            onBack={() => setSelectedBlog(null)}
            featuredProducts={products.slice(0, 2)}
            onSelectProduct={(prod) => {
              setSelectedBlog(null);
              setSelectedProduct(prod);
            }}
          />
        ) : activePage === 'home' ? (
          <HomeView
            heroSlides={heroSlides}
            currentSlideIndex={currentSlideIndex}
            setCurrentSlideIndex={setCurrentSlideIndex}
            setIsSliderPaused={setIsSliderPaused}
            products={products}
            blogs={blogs}
            navigateTo={navigateTo}
            onSelectProduct={(prod) => setSelectedProduct(prod)}
            onSelectBlog={(b) => setSelectedBlog(b)}
            onAddToCart={addToCart}
          />
        ) : activePage === 'products' ? (
          <ProductsCatalogView
            products={filteredProducts}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSelectProduct={(prod) => setSelectedProduct(prod)}
            onAddToCart={addToCart}
          />
        ) : activePage === 'blog' ? (
          <BlogListView blogs={blogs} onSelectBlog={(b) => setSelectedBlog(b)} />
        ) : activePage === 'about' ? (
          <AboutCraftView navigateTo={navigateTo} />
        ) : (
          <ContactInquiryView
            onSubmitInquiry={(inq) => {
              setInquiries((prev) => [inq, ...prev]);
              showToast('Your custom commission request has been received by FilaCraft Studio!');
            }}
          />
        )}
      </main>

      {/* ====================================================================
          SLIDE-OVER SHOPPING BAG & INSTANT CHECKOUT DRAWER
         ==================================================================== */}
      {cartOpen && (
        <CheckoutDrawer
          cart={cart}
          subtotal={cartSubtotal}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateCartQty}
          onPlaceOrder={(orderData) => {
            setOrders((prev) => [orderData, ...prev]);
            setCart([]);
            setCartOpen(false);
            showToast(`Order ${orderData.id} confirmed! Thank you for choosing FilaCraft.`);
          }}
        />
      )}

      {/* ====================================================================
          LUXURY FOOTER WITH SEO SCHEMA LINKS
         ==================================================================== */}
      <footer className="bg-[#070605] border-t border-amber-500/15 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <Lightbulb className="w-6 h-6 text-amber-400" />
              <span className="text-xl font-bold text-amber-300">FilaCraft</span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">
              Handcrafted slow-motion Edison filament luminaires, solid brass kinetic sculptures, and bespoke customized clocks built for timeless interiors.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-400/90">
              <ShieldCheck className="w-4 h-4" />
              <span>2-Year Artisan Craftsmanship Warranty</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-200 mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>
                <button onClick={() => navigateTo('products', 'All')} className="hover:text-amber-300">
                  All Bespoke Creations
                </button>
              </li>
              {customCategories.map((cat) => (
                <li key={cat}>
                  <button onClick={() => navigateTo('products', cat)} className="hover:text-amber-300">
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-200 mb-4">
              Studio & Journal
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>
                <button onClick={() => navigateTo('blog')} className="hover:text-amber-300">
                  The Filament SEO Journal
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-amber-300">
                  Our Brass & Wood Craftsmanship
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-amber-300">
                  Commission a Custom Design
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('admin')} className="hover:text-amber-300">
                  Admin Studio & Sitemap XML
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-stone-200 mb-4">
              Studio & Concierge
            </h4>
            <p className="text-sm text-stone-400 leading-relaxed">
              {STUDIO_INFO.address}
            </p>
            <a
              href={`tel:${STUDIO_INFO.phoneDisplay}`}
              className="block text-sm font-semibold text-amber-400 hover:text-amber-300"
            >
              📞 {STUDIO_INFO.phoneDisplay}
            </a>
            <div className="pt-1 flex flex-wrap gap-2">
              <button
                onClick={() => navigateTo('contact')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-semibold hover:bg-amber-500 hover:text-stone-950 transition-all"
              >
                <span>Custom Inquiry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href={`https://wa.me/${STUDIO_INFO.phoneRaw}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-semibold hover:bg-emerald-500 hover:text-stone-950 transition-all"
              >
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-900 py-6 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} FilaCraft Studio • {STUDIO_INFO.address} • {STUDIO_INFO.phoneDisplay}
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// 1. HOME PAGE VIEW (With 10-Slide Kinetic Hero & Featured Sections)
// ============================================================================

function HomeView({
  heroSlides,
  currentSlideIndex,
  setCurrentSlideIndex,
  setIsSliderPaused,
  products,
  blogs,
  navigateTo,
  onSelectProduct,
  onSelectBlog,
  onAddToCart
}) {
  const activeSlide = heroSlides[currentSlideIndex] || heroSlides[0];

  return (
    <div>
      {/* 10-SLIDE CINEMATIC HERO SHOWCASE */}
      <section
        onMouseEnter={() => setIsSliderPaused(true)}
        onMouseLeave={() => setIsSliderPaused(false)}
        className="relative overflow-hidden border-b border-amber-500/15 bg-gradient-to-b from-[#120F0C] via-[#0A0908] to-[#0A0908]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{activeSlide.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-50 leading-[1.12]">
                {activeSlide.title}
              </h1>

              <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-xl">
                {activeSlide.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-amber-300/90">
                <span className="px-3 py-1 rounded-lg bg-stone-900 border border-stone-800">
                  ✦ {activeSlide.accentTag}
                </span>
                <span className="px-3 py-1 rounded-lg bg-stone-900 border border-stone-800">
                  ✦ Handcrafted in Limited Batches
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => navigateTo('products', activeSlide.targetCategory || 'All')}
                  className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold text-sm shadow-[0_0_30px_rgba(245,158,11,0.35)] hover:shadow-[0_0_40px_rgba(245,158,11,0.55)] transition-all flex items-center gap-2"
                >
                  <span>{activeSlide.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigateTo('contact')}
                  className="px-6 py-3.5 rounded-2xl bg-stone-900/90 border border-stone-700 hover:border-amber-500/50 text-stone-200 font-semibold text-sm transition-all"
                >
                  Customize Yours
                </button>
              </div>
            </div>

            {/* Right Kinetic Stage or Custom Slide Video */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl bg-gradient-to-br from-stone-900/80 to-stone-950 border border-amber-500/25 p-4 sm:p-6 shadow-[0_0_60px_rgba(245,158,11,0.12)]">
                {activeSlide.videoUrl ? (
                  <video
                    key={activeSlide.videoUrl}
                    src={activeSlide.videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-[360px] sm:h-[440px] object-cover rounded-2xl"
                  />
                ) : (
                  <KineticArtisanStage type={activeSlide.kineticType || 'windmill'} />
                )}

                {/* Slide Counter Badge */}
                <div className="absolute top-6 right-6 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-amber-500/30 text-xs font-mono text-amber-300">
                  {String(currentSlideIndex + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}
                </div>
              </div>
            </div>
          </div>

          {/* 10-Slide Interactive Selector Dots & Arrows */}
          <div className="mt-10 pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap justify-center">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlideIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === currentSlideIndex
                      ? 'w-10 bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.7)]'
                      : 'w-2.5 bg-stone-700 hover:bg-stone-500'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setCurrentSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
                }
                className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 hover:border-amber-500/40 text-stone-300"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length)}
                className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 hover:border-amber-500/40 text-stone-300"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold">
              Signature Studio Releases
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-stone-100 mt-1">
              Curated Edison & Horology Pieces
            </h2>
          </div>
          <button
            onClick={() => navigateTo('products', 'All')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300"
          >
            <span>Explore Full Collection</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={() => onSelectProduct(product)}
              onAddToCart={() => onAddToCart(product)}
            />
          ))}
        </div>
      </section>

      {/* LATEST SEO JOURNAL ARTICLES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-stone-900">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold">
              Design & Horology Insights
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-100 mt-1">
              From The Filament Journal
            </h2>
          </div>
          <button
            onClick={() => navigateTo('blog')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300"
          >
            <span>Read All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.slice(0, 2).map((post) => (
            <article
              key={post.id}
              onClick={() => onSelectBlog(post)}
              className="group cursor-pointer rounded-3xl bg-[#13110F] border border-stone-800/90 hover:border-amber-500/40 overflow-hidden transition-all flex flex-col sm:flex-row"
            >
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full sm:w-48 h-48 sm:h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-6 flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-xs font-semibold text-amber-400">{post.category}</span>
                  <h3 className="text-lg font-bold text-stone-100 group-hover:text-amber-300 transition-colors mt-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-stone-400 line-clamp-2 mt-2">{post.excerpt}</p>
                </div>
                <div className="text-xs text-stone-500 flex items-center gap-3">
                  <span>{post.publishedAt}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 2. PRODUCT CARD & FULL CATALOG VIEW
// ============================================================================

function ProductCard({ product, onSelect, onAddToCart }) {
  return (
    <div className="group rounded-3xl bg-[#13110F] border border-stone-800/90 hover:border-amber-500/45 overflow-hidden transition-all duration-300 flex flex-col shadow-xl">
      <div onClick={onSelect} className="relative h-64 overflow-hidden cursor-pointer bg-stone-950">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#13110F] via-transparent to-transparent opacity-80" />
        {product.badge && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs font-semibold">
            {product.badge}
          </span>
        )}
        <span className="absolute bottom-3 left-4 text-xs font-medium text-amber-300/90">
          {product.category}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div onClick={onSelect} className="cursor-pointer space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-stone-100 group-hover:text-amber-300 transition-colors line-clamp-1">
              {product.title}
            </h3>
          </div>
          <p className="text-sm text-stone-400 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between gap-3">
          <div>
            <span className="text-xl font-bold text-amber-400">{formatPrice(product.price)}</span>
            {product.comparePrice > product.price && (
              <span className="ml-2 text-xs text-stone-500 line-through">
                {formatPrice(product.comparePrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onSelect}
              className="px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-700 hover:border-amber-500/40 text-xs font-semibold text-stone-200"
            >
              Specs
            </button>
            <button
              onClick={onAddToCart}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition-colors"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductsCatalogView({
  products,
  categories,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  onSelectProduct,
  onAddToCart
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <span className="text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold">
            Bespoke Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-100 mt-1">
            Edison Projects & Customized Clocks
          </h1>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search windmills, clocks, brass..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/50"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-amber-500 text-stone-950 font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                : 'bg-stone-900 text-stone-300 border border-stone-800 hover:border-amber-500/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 rounded-3xl bg-stone-900/50 border border-stone-800">
          <p className="text-stone-400">No creations matched your filter. Try clearing your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={() => onSelectProduct(product)}
              onAddToCart={() => onAddToCart(product)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

// ============================================================================
// 3. PRODUCT DETAIL PAGE (1 Video + 6 Photo Gallery + Technical Specifications)
// ============================================================================

function ProductDetailView({ product, onBack, onAddToCart, relatedProducts, onSelectProduct }) {
  const [activeMedia, setActiveMedia] = useState('video'); // 'video' or image index 0..5
  const [customNote, setCustomNote] = useState('');

  useEffect(() => {
    setActiveMedia('video');
    setCustomNote('');
  }, [product]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-amber-300 mb-6"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to Collection</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: 1 Video + 6 Image Luxury Media Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl overflow-hidden bg-stone-950 border border-amber-500/25 h-[360px] sm:h-[480px] flex items-center justify-center">
            {activeMedia === 'video' ? (
              <div className="w-full h-full relative flex items-center justify-center">
                {product.videoUrl ? (
                  <video
                    src={product.videoUrl}
                    controls
                    autoPlay
                    loop
                    muted
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <img
                      src={product.images?.[0]}
                      alt={product.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />
                    {/* Overlay Kinetic Motion Preview if no external mp4 */}
                    {product.kineticPreview !== 'none' && (
                      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-black/30 via-transparent to-black/70">
                        <KineticArtisanStage type={product.kineticPreview || 'windmill'} />
                        <span className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full bg-stone-950/85 border border-amber-500/30 text-xs text-amber-300 flex items-center gap-2">
                          <Play className="w-3.5 h-3.5 fill-amber-400" />
                          <span>Live Slow-Motion Kinetic Demonstration</span>
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <img
                src={product.images?.[activeMedia] || product.images?.[0]}
                alt={`${product.title} angle ${Number(activeMedia) + 1}`}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Thumbnail Strip: 1 Video Slot + Up to 6 Photo Slots */}
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
            <button
              onClick={() => setActiveMedia('video')}
              className={`relative h-16 sm:h-20 rounded-xl overflow-hidden border-2 flex flex-col items-center justify-center bg-stone-900 transition-all ${
                activeMedia === 'video' ? 'border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.35)]' : 'border-stone-800'
              }`}
            >
              <Play className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span className="text-[10px] font-semibold text-stone-300 mt-1">Motion Video</span>
            </button>

            {(product.images || []).slice(0, 6).map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveMedia(idx)}
                className={`relative h-16 sm:h-20 rounded-xl overflow-hidden border-2 transition-all ${
                  activeMedia === idx ? 'border-amber-400 scale-[1.02]' : 'border-stone-800 opacity-75 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Details, Customization & Specs Table */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
              {product.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold text-stone-50 leading-tight">
              {product.title}
            </h1>
            <div className="flex items-center gap-3 pt-1">
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="text-sm font-bold">{product.rating || '5.0'}</span>
              </div>
              <span className="text-xs text-stone-400">({product.reviewsCount || 24} Verified Collector Reviews)</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-amber-400">{formatPrice(product.price)}</span>
            {product.comparePrice > product.price && (
              <span className="text-base text-stone-500 line-through">
                {formatPrice(product.comparePrice)}
              </span>
            )}
          </div>

          <p className="text-sm sm:text-base text-stone-300 leading-relaxed">{product.description}</p>

          {/* Optional Engraving / Customization Note */}
          <div className="p-4 rounded-2xl bg-stone-900/80 border border-stone-800 space-y-2.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300">
              Bespoke Personalization / Engraving Note (Optional)
            </label>
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="e.g., Engrave brass plate with 'Rahman Residence' or dial text..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/50"
            />
          </div>

          <button
            onClick={() => onAddToCart(product, customNote)}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold text-base shadow-[0_0_30px_rgba(245,158,11,0.35)] hover:shadow-[0_0_45px_rgba(245,158,11,0.55)] transition-all flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Add Bespoke Piece to Bag — {formatPrice(product.price)}</span>
          </button>

          {/* Technical Specifications Matrix */}
          <div className="pt-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-stone-200 mb-3 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              <span>Technical & Artisan Specifications</span>
            </h3>
            <div className="rounded-2xl border border-stone-800 overflow-hidden divide-y divide-stone-800/80 bg-[#12100E]">
              {(product.specifications || []).map((spec, i) => (
                <div key={i} className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <span className="text-stone-400 font-medium">{spec.key}</span>
                  <span className="text-stone-100 font-semibold sm:text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Creations */}
      {relatedProducts.length > 0 && (
        <div className="mt-20 pt-12 border-t border-stone-900">
          <h2 className="text-2xl font-bold text-stone-100 mb-8">Complementary Studio Creations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                onSelect={() => onSelectProduct(rel)}
                onAddToCart={() => onAddToCart(rel)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

// ============================================================================
// 4. BLOG & SEO JOURNAL VIEWS
// ============================================================================

function BlogListView({ blogs, onSelectBlog }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-12">
        <span className="text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold">
          The Filament Journal
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-stone-100 mt-1">
          Lighting Architecture, Horology & Craft Stories
        </h1>
        <p className="text-stone-400 mt-3">
          In-depth guides on warm filament aesthetics, slow-motion kinetic sculpture engineering, and bespoke interior styling.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((post) => (
          <article
            key={post.id}
            onClick={() => onSelectBlog(post)}
            className="group cursor-pointer rounded-3xl bg-[#13110F] border border-stone-800 hover:border-amber-500/45 overflow-hidden flex flex-col transition-all"
          >
            <div className="h-52 overflow-hidden">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-xs font-semibold text-amber-400">{post.category}</span>
                <h2 className="text-xl font-bold text-stone-100 group-hover:text-amber-300 mt-1">
                  {post.title}
                </h2>
                <p className="text-sm text-stone-400 mt-2 line-clamp-3">{post.excerpt}</p>
              </div>
              <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs text-stone-500">
                <span>{post.publishedAt}</span>
                <span className="text-amber-400 font-semibold group-hover:translate-x-1 transition-transform">
                  Read Article →
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function BlogDetailView({ blog, onBack, featuredProducts, onSelectProduct }) {
  const segments = blog.segments && blog.segments.length > 0 ? blog.segments : [];
  const legacyParagraphs = !segments.length && blog.content ? blog.content.split('\n\n') : [];

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-stone-400 hover:text-amber-300 mb-6"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to Journal</span>
      </button>

      <div className="space-y-4 mb-8">
        <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
          {blog.category}
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-stone-50 leading-tight">{blog.title}</h1>
        <div className="text-xs text-stone-400 flex items-center gap-3">
          <span>By {blog.author}</span>
          <span>•</span>
          <span>{blog.publishedAt}</span>
          <span>•</span>
          <span>{blog.readTime}</span>
        </div>
      </div>

      <img
        src={blog.coverImage}
        alt={blog.title}
        className="w-full h-72 sm:h-[420px] object-cover rounded-3xl border border-stone-800 mb-10"
      />

      {/* Segment-Wise Editorial Sections with Inline Photos */}
      <div className="space-y-12">
        {segments.map((seg, idx) => (
          <section key={idx} className="space-y-4">
            {seg.heading && (
              <h2 className="text-2xl sm:text-3xl font-bold text-amber-300 tracking-tight">
                {seg.heading}
              </h2>
            )}
            {seg.body && (
              <p className="text-stone-200 text-base sm:text-lg leading-relaxed whitespace-pre-line">
                {seg.body}
              </p>
            )}
            {seg.image && (
              <figure className="pt-2 space-y-2">
                <img
                  src={seg.image}
                  alt={seg.heading || `Article visual ${idx + 1}`}
                  className="w-full max-h-[420px] object-cover rounded-2xl border border-stone-800"
                />
                {seg.caption && (
                  <figcaption className="text-xs text-stone-400 italic text-center">
                    {seg.caption}
                  </figcaption>
                )}
              </figure>
            )}
          </section>
        ))}

        {legacyParagraphs.map((para, idx) => (
          <p key={idx} className="text-stone-200 text-base sm:text-lg leading-relaxed">
            {para}
          </p>
        ))}
      </div>

      {/* Additional Multi-Photo Article Gallery (Up to 6 Photos) */}
      {blog.galleryImages && blog.galleryImages.length > 0 && (
        <div className="mt-12 pt-8 border-t border-stone-800/80 space-y-4">
          <h3 className="text-lg font-bold text-stone-100">Studio Visual Gallery</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {blog.galleryImages.map((imgUrl, idx) => (
              <img
                key={idx}
                src={imgUrl}
                alt={`${blog.title} gallery ${idx + 1}`}
                className="w-full h-52 object-cover rounded-2xl border border-stone-800 hover:border-amber-500/40 transition-all"
              />
            ))}
          </div>
        </div>
      )}

      {/* Featured Studio Pieces CTA inside Article */}
      {featuredProducts.length > 0 && (
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#13110F] border border-amber-500/25">
          <h3 className="text-lg font-bold text-amber-300 mb-4">Featured Creations in This Story</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featuredProducts.map((fp) => (
              <div
                key={fp.id}
                onClick={() => onSelectProduct(fp)}
                className="flex items-center gap-4 p-3 rounded-2xl bg-stone-950/90 border border-stone-800 hover:border-amber-500/40 cursor-pointer"
              >
                <img src={fp.images?.[0]} alt={fp.title} className="w-16 h-16 rounded-xl object-cover" />
                <div>
                  <div className="text-sm font-bold text-stone-100">{fp.title}</div>
                  <div className="text-xs text-amber-400 font-semibold mt-0.5">{formatPrice(fp.price)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

// ============================================================================
// 5. ABOUT CRAFT & CUSTOM COMMISSION CONTACT VIEWS
// ============================================================================

function AboutCraftView({ navigateTo }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <span className="text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold">
            Our Philosophy
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-stone-50 leading-tight">
            Where Warm Carbon Filaments Meet Precision Kinetic Art
          </h1>
          <p className="text-stone-300 leading-relaxed">
            FilaCraft was founded with a singular obsession: replacing disposable mass-produced lighting with heirloom kinetic sculptures and customized clocks crafted from solid brass, seasoned walnut, and hand-wound Edison filament bulbs.
          </p>
          <button
            onClick={() => navigateTo('products', 'All')}
            className="px-6 py-3 rounded-2xl bg-amber-500 text-stone-950 font-bold text-sm"
          >
            Explore Studio Works
          </button>
        </div>
        <div className="rounded-3xl bg-[#13110F] border border-amber-500/25 p-6">
          <KineticArtisanStage type="windmill" />
        </div>
      </div>
    </section>
  );
}

function ContactInquiryView({ onSubmitInquiry }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('Customized Clock');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onSubmitInquiry({
      id: `INQ-${Date.now().toString().slice(-4)}`,
      name,
      phone,
      projectType,
      message,
      createdAt: new Date().toISOString().slice(0, 10)
    });
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      {/* Studio Direct Contact & Address Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 rounded-3xl bg-[#13110F] border border-amber-500/25 space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
            Direct Phone & WhatsApp
          </span>
          <div className="text-xl font-bold text-stone-100">{STUDIO_INFO.phoneDisplay}</div>
          <p className="text-xs text-stone-400">
            Call or message directly on WhatsApp for custom clock engravings, lamp orders, or studio visits.
          </p>
          <div className="pt-2 flex gap-2">
            <a
              href={`tel:${STUDIO_INFO.phoneDisplay}`}
              className="px-4 py-2 rounded-xl bg-amber-500 text-stone-950 text-xs font-bold"
            >
              Call Now
            </a>
            <a
              href={`https://wa.me/${STUDIO_INFO.phoneRaw}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-[#13110F] border border-amber-500/25 space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
            FilaCraft Workshop & Showroom
          </span>
          <div className="text-base font-bold text-stone-100 leading-snug">
            {STUDIO_INFO.address}
          </div>
          <p className="text-xs text-stone-400">
            Chattogram, Bangladesh — Nationwide insured courier delivery available.
          </p>
        </div>
      </div>

      <div className="rounded-3xl bg-[#13110F] border border-amber-500/25 p-6 sm:p-10 space-y-6">
        <div>
          <span className="text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold">
            Bespoke Commissions
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold text-stone-50 mt-1">
            Request a Custom Clock or Edison Project
          </h1>
          <p className="text-sm text-stone-400 mt-2">
            Share your preferred dimensions, wood finish, or engraving details—our lead artisan will contact you within 24 hours.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-stone-400 mb-1.5">Your Full Name *</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Tanvir Ahmed"
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs text-stone-400 mb-1.5">Phone / WhatsApp *</label>
              <input
                required
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+880 1XXX-XXXXXX"
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-stone-400 mb-1.5">Project Type</label>
            <select
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100 focus:outline-none focus:border-amber-500"
            >
              <option value="Customized Clock">Customized Engraved Clock</option>
              <option value="Slow-Motion Edison Windmill">Slow-Motion Edison Windmill</option>
              <option value="Architectural Chandelier">Architectural Multi-Bulb Chandelier</option>
              <option value="Corporate Luxury Gift">Corporate Luxury Gift Edition</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-stone-400 mb-1.5">Customization Details</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe dial engraving, size, or lighting mood..."
              className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100 focus:outline-none focus:border-amber-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold text-sm flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Send Commission Request</span>
          </button>
        </form>
      </div>
    </section>
  );
}

// ============================================================================
// 6. SHOPPING BAG & CHECKOUT DRAWER
// ============================================================================

function CheckoutDrawer({ cart, subtotal, onClose, onUpdateQty, onPlaceOrder }) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery / Studio Bank Transfer');

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) return;
    onPlaceOrder({
      id: `FC-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      phone,
      address,
      paymentMethod,
      items: cart.map((c) => ({
        title: c.product.title,
        qty: c.qty,
        price: c.product.price,
        customNote: c.customNote
      })),
      total: subtotal,
      status: 'Confirmed',
      createdAt: new Date().toISOString().slice(0, 10)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#12100E] border-l border-amber-500/25 h-full flex flex-col justify-between p-6 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-stone-800">
            <h2 className="text-lg font-bold text-amber-300 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              <span>Your FilaCraft Bag</span>
            </h2>
            <button onClick={onClose} className="p-2 rounded-xl bg-stone-900 text-stone-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="py-16 text-center text-stone-400 text-sm">
              Your bag is currently empty. Explore our slow-motion Edison lamps and customized clocks.
            </div>
          ) : (
            <div className="py-4 space-y-4">
              {cart.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 flex gap-3">
                  <img
                    src={item.product.images?.[0]}
                    alt={item.product.title}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-bold text-stone-100">{item.product.title}</div>
                    {item.customNote && (
                      <div className="text-xs text-amber-400 mt-0.5">Note: {item.customNote}</div>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs font-semibold text-amber-300">
                        {formatPrice(item.product.price * item.qty)}
                      </span>
                      <div className="flex items-center gap-2 bg-stone-900 rounded-lg px-2 py-0.5 border border-stone-800">
                        <button onClick={() => onUpdateQty(idx, -1)} className="text-xs px-1 text-stone-300">
                          -
                        </button>
                        <span className="text-xs font-bold">{item.qty}</span>
                        <button onClick={() => onUpdateQty(idx, 1)} className="text-xs px-1 text-stone-300">
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <form onSubmit={handleCheckout} className="pt-4 border-t border-stone-800 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Express Delivery Details
                </h3>
                <input
                  required
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Recipient Full Name *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
                />
                <input
                  required
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
                />
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Full Delivery Address *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
                />
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-200"
                >
                  <option>Cash on Delivery (Insured Courier)</option>
                  <option>bKash / Nagad Transfer ({STUDIO_INFO.phoneDisplay})</option>
                  <option>Studio Pickup — Enayet Bazar, Chattogram</option>
                </select>

                <div className="flex items-center justify-between py-2 text-sm font-bold">
                  <span className="text-stone-300">Total Payable</span>
                  <span className="text-xl text-amber-400">{formatPrice(subtotal)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold text-sm"
                >
                  Confirm Bespoke Order
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. PASSWORD-PROTECTED ADMIN STUDIO & WORLD-CLASS SEO COMMAND CENTER
// ============================================================================

function AdminPortal({
  products,
  setProducts,
  customCategories,
  setCustomCategories,
  blogs,
  setBlogs,
  heroSlides,
  setHeroSlides,
  orders,
  setOrders,
  inquiries,
  setInquiries,
  cloudStatus,
  onForceCloudSync,
  showToast,
  onExitAdmin
}) {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem('filacraft_admin_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [authError, setAuthError] = useState('');

  // Active Admin Workspace Tab
  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'blogs' | 'seo' | 'slides' | 'orders'

  // Product Editor State
  const [editingProduct, setEditingProduct] = useState(null);

  // Blog Editor State
  const [editingBlog, setEditingBlog] = useState(null);

  // SEO Inspector Selected Item
  const [seoTargetId, setSeoTargetId] = useState(products[0]?.id || '');
  const [copiedKey, setCopiedKey] = useState('');

  // Compute overall SEO Health Score safely at top-level before any conditional return
  const avgSeoScore = useMemo(() => {
    if (products.length === 0) return 100;
    const total = products.reduce((acc, p) => {
      let score = 40;
      if (p.seo?.metaTitle?.length >= 25) score += 20;
      if (p.seo?.metaDescription?.length >= 60) score += 20;
      if ((p.images?.length || 0) >= 4) score += 10;
      if ((p.specifications?.length || 0) >= 3) score += 10;
      return acc + score;
    }, 0);
    return Math.round(total / products.length);
  }, [products]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminUser.trim() === 'filacraft' && adminPass === 'S@kib140') {
      setIsAuthenticated(true);
      setAuthError('');
      try {
        sessionStorage.setItem('filacraft_admin_auth', 'true');
      } catch {}
      showToast('Welcome back to FilaCraft Admin Studio!');
    } else {
      setAuthError('Invalid Admin Name or Password. Please verify credentials.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem('filacraft_admin_auth');
    } catch {}
    onExitAdmin();
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    showToast('Copied SEO Schema / XML to clipboard!');
    setTimeout(() => setCopiedKey(''), 2500);
  };

  // Backup Export & Restore Handlers (Saves all Products, Blogs, Slides & Orders to a .json file)
  const handleExportBackup = () => {
    const backupPayload = {
      exportedAt: new Date().toISOString(),
      customCategories,
      products,
      blogs,
      heroSlides,
      orders,
      inquiries
    };
    const blob = new Blob([JSON.stringify(backupPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `filacraft-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Full FilaCraft data backup downloaded safely!');
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result);
        if (Array.isArray(parsed.customCategories)) setCustomCategories(parsed.customCategories);
        if (Array.isArray(parsed.products)) setProducts(parsed.products);
        if (Array.isArray(parsed.blogs)) setBlogs(parsed.blogs);
        if (Array.isArray(parsed.heroSlides)) setHeroSlides(parsed.heroSlides);
        showToast('Backup restored! All your products, blogs, and slides are now live.');
      } catch {
        showToast('Invalid backup file format.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // ==========================================================================
  // ADMIN LOGIN GATE
  // ==========================================================================
  if (!isAuthenticated) {
    return (
      <section className="max-w-md mx-auto px-4 py-20">
        <div className="rounded-3xl bg-[#13110F] border border-amber-500/30 p-8 shadow-[0_0_60px_rgba(245,158,11,0.12)] space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-400">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-stone-50">FilaCraft Admin Studio</h1>
            <p className="text-xs text-stone-400">
              Authorized access only — Manage products, specifications, SEO & blog publications.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1.5">Admin Name</label>
              <input
                type="text"
                required
                value={adminUser}
                onChange={(e) => setAdminUser(e.target.value)}
                placeholder="Enter admin username"
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1.5">Password</label>
              <input
                type="password"
                required
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold text-sm shadow-lg"
            >
              Unlock Admin Studio
            </button>
          </form>
        </div>
      </section>
    );
  }

  // Generate Live XML Sitemap for World-Class SEO
  const generatedSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.filacraft.com/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://www.filacraft.com/products</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
${products
  .map(
    (p) => `  <url>
    <loc>https://www.filacraft.com/products/${p.slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`
  )
  .join('\n')}
${blogs
  .map(
    (b) => `  <url>
    <loc>https://www.filacraft.com/blog/${b.slug}</loc>
    <lastmod>${b.publishedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.80</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  // Selected Product JSON-LD Rich Snippet
  const targetSeoProduct = products.find((p) => p.id === seoTargetId) || products[0];
  const productJsonLd = targetSeoProduct
    ? JSON.stringify(
        {
          '@context': 'https://schema.org/',
          '@type': 'Product',
          name: targetSeoProduct.title,
          image: targetSeoProduct.images,
          description: targetSeoProduct.seo?.metaDescription || targetSeoProduct.shortDescription,
          brand: { '@type': 'Brand', name: 'FilaCraft' },
          offers: {
            '@type': 'Offer',
            url: `https://www.filacraft.com/products/${targetSeoProduct.slug}`,
            priceCurrency: 'BDT',
            price: targetSeoProduct.price,
            availability: 'https://schema.org/InStock'
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: targetSeoProduct.rating || 4.9,
            reviewCount: targetSeoProduct.reviewsCount || 24
          }
        },
        null,
        2
      )
    : '';

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Admin Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-800">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold">
              AUTHENTICATED STUDIO
            </span>
            {cloudStatus === 'connected' ? (
              <span className="px-2.5 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/40 text-sky-300 text-[11px] font-bold">
                ● CLOUD LIVE SYNCED
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-md bg-red-500/15 border border-red-500/40 text-red-300 text-[11px] font-bold">
                ● CLOUD TABLE MISSING (RUN SQL)
              </span>
            )}
            <span className="text-xs text-stone-400">SEO Health Score: {avgSeoScore}%</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-50 mt-1">
            FilaCraft Content, Product & SEO Command Center
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onForceCloudSync}
            className="px-3.5 py-2 rounded-xl bg-sky-500/20 border border-sky-500/40 text-xs font-bold text-sky-300 hover:bg-sky-500 hover:text-stone-950 transition-all"
          >
            Sync to All Mobiles Now
          </button>
          <button
            onClick={handleExportBackup}
            title="Download all your products, blogs, and slides as a safe backup file"
            className="px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs font-semibold text-emerald-300 hover:bg-emerald-500 hover:text-stone-950 transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Backup</span>
          </button>

          <label
            title="Restore previously saved FilaCraft backup JSON"
            className="cursor-pointer px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-700 text-xs font-semibold text-amber-300 hover:border-amber-400 transition-all flex items-center gap-1.5"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Restore Data</span>
            <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
          </label>

          <button
            onClick={onExitAdmin}
            className="px-4 py-2 rounded-xl bg-stone-900 border border-stone-700 text-xs font-semibold text-stone-200 hover:border-amber-400 flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Live Store</span>
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl bg-red-500/15 border border-red-500/30 text-xs font-semibold text-red-300 hover:bg-red-500/25 flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock Studio</span>
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto py-5 mb-6">
        {[
          { id: 'products', label: `Products & Specs (${products.length})`, icon: Layers },
          { id: 'blogs', label: `Blog & Articles (${blogs.length})`, icon: BookOpen },
          { id: 'seo', label: 'World-Class SEO & Schema', icon: Globe },
          { id: 'slides', label: '10 Hero Slides', icon: Sparkles },
          { id: 'orders', label: `Orders & Inquiries (${orders.length})`, icon: BarChart3 }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setEditingProduct(null);
                setEditingBlog(null);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-stone-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                  : 'bg-stone-900 text-stone-300 border border-stone-800 hover:border-amber-500/40'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ======================================================================
          TAB 1: PRODUCTS, SPECIFICATIONS & 1 VIDEO + 6 PHOTOS MANAGER
         ====================================================================== */}
      {activeTab === 'products' && (
        <div>
          {editingProduct ? (
            <ProductEditorForm
              initialProduct={editingProduct}
              customCategories={customCategories}
              onAddCategory={(newCat) => {
                if (!customCategories.includes(newCat)) {
                  setCustomCategories((prev) => [...prev, newCat]);
                }
              }}
              onCancel={() => setEditingProduct(null)}
              onSave={(savedProd) => {
                setProducts((prev) => {
                  const exists = prev.some((p) => p.id === savedProd.id);
                  if (exists) {
                    return prev.map((p) => (p.id === savedProd.id ? savedProd : p));
                  }
                  return [savedProd, ...prev];
                });
                setEditingProduct(null);
                showToast(`Saved "${savedProd.title}" and updated live storefront & SEO schema!`);
              }}
            />
          ) : (
            <div className="space-y-5">
              {/* Custom Categories Manager Bar */}
              <div className="p-5 rounded-2xl bg-[#13110F] border border-amber-500/25 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-amber-300">Manage Product Categories</h4>
                    <p className="text-xs text-stone-400">
                      Add or remove categories — updates top menu and store filters automatically.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      placeholder="New category name (e.g., Wall Lamps)"
                      className="px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const trimmed = newCategoryName.trim();
                        if (!trimmed || customCategories.includes(trimmed)) return;
                        setCustomCategories((prev) => [...prev, trimmed]);
                        setNewCategoryName('');
                        showToast(`Added category "${trimmed}"!`);
                      }}
                      className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold hover:bg-amber-500 hover:text-stone-950 transition-all"
                    >
                      + Add Category
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {customCategories.map((cat) => (
                    <span
                      key={cat}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-200"
                    >
                      <span>{cat}</span>
                      {customCategories.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            setCustomCategories((prev) => prev.filter((c) => c !== cat));
                            showToast(`Removed category "${cat}".`);
                          }}
                          className="text-stone-500 hover:text-red-400"
                          title="Delete Category"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm text-stone-400">
                  Upload new bespoke Edison products, configure technical specifications, video + 6 gallery images, and optimize product SEO.
                </p>
                <button
                  onClick={() =>
                    setEditingProduct({
                      id: `prod-${Date.now()}`,
                      title: '',
                      slug: '',
                      category: customCategories[0] || 'Edison Projects',
                      price: 7500,
                      comparePrice: 9000,
                      rating: 5.0,
                      reviewsCount: 1,
                      badge: 'New Studio Edition',
                      inStock: true,
                      shortDescription: '',
                      description: '',
                      videoUrl: '',
                      kineticPreview: 'windmill',
                      images: [
                        'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=85'
                      ],
                      specifications: [
                        { key: 'Bulb Type', value: '2200K Spiral Filament Edison' },
                        { key: 'Material', value: 'Solid Brass & Seasoned Wood' }
                      ],
                      seo: { metaTitle: '', metaDescription: '', keywords: '' }
                    })
                  }
                  className="px-5 py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs sm:text-sm flex items-center gap-2 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Upload New Product</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-5 rounded-2xl bg-[#13110F] border border-stone-800 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={prod.images?.[0]}
                        alt={prod.title}
                        className="w-20 h-20 rounded-xl object-cover border border-stone-800"
                      />
                      <div>
                        <span className="text-[11px] font-semibold text-amber-400">{prod.category}</span>
                        <h3 className="text-base font-bold text-stone-100">{prod.title}</h3>
                        <div className="text-xs text-stone-400 mt-1">
                          {formatPrice(prod.price)} • {prod.images?.length || 0} Photos •{' '}
                          {prod.specifications?.length || 0} Specs
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingProduct(prod)}
                        className="p-2.5 rounded-xl bg-stone-900 border border-stone-700 hover:border-amber-400 text-amber-300"
                        title="Edit Product & Specs"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setProducts((prev) => prev.filter((item) => item.id !== prod.id));
                          showToast('Product removed from catalog.');
                        }}
                        className="p-2.5 rounded-xl bg-stone-900 border border-stone-700 hover:border-red-400 text-red-400"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================================
          TAB 2: BLOG & SEO ARTICLE PUBLISHER (With Live SERP Preview)
         ====================================================================== */}
      {activeTab === 'blogs' && (
        <div>
          {editingBlog ? (
            <BlogEditorForm
              initialBlog={editingBlog}
              onCancel={() => setEditingBlog(null)}
              onSave={(savedBlog) => {
                setBlogs((prev) => {
                  const exists = prev.some((b) => b.id === savedBlog.id);
                  if (exists) {
                    return prev.map((b) => (b.id === savedBlog.id ? savedBlog : b));
                  }
                  return [savedBlog, ...prev];
                });
                setEditingBlog(null);
                showToast(`Published article "${savedBlog.title}" & updated XML sitemap!`);
              }}
            />
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-stone-400">
                  Write high-ranking SEO articles about Edison lighting, custom horology, and interior styling.
                </p>
                <button
                  onClick={() =>
                    setEditingBlog({
                      id: `blog-${Date.now()}`,
                      title: '',
                      slug: '',
                      category: 'Lighting Design & Science',
                      author: 'FilaCraft Editorial Studio',
                      publishedAt: new Date().toISOString().slice(0, 10),
                      readTime: '5 min read',
                      coverImage:
                        'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85',
                      excerpt: '',
                      segments: [
                        {
                          heading: '1. Introduction & Design Concept',
                          body: '',
                          image: '',
                          caption: ''
                        }
                      ],
                      galleryImages: [],
                      content: '',
                      seo: { metaTitle: '', metaDescription: '', keywords: '' }
                    })
                  }
                  className="px-5 py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs sm:text-sm flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Write New SEO Article</span>
                </button>
              </div>

              <div className="space-y-4">
                {blogs.map((post) => (
                  <div
                    key={post.id}
                    className="p-5 rounded-2xl bg-[#13110F] border border-stone-800 flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-xs font-semibold text-amber-400">
                        {post.category} • {post.publishedAt}
                      </span>
                      <h3 className="text-base font-bold text-stone-100 mt-0.5">{post.title}</h3>
                      <p className="text-xs text-stone-400 mt-1">Slug: /blog/{post.slug}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingBlog(post)}
                        className="p-2.5 rounded-xl bg-stone-900 border border-stone-700 hover:border-amber-400 text-amber-300"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setBlogs((prev) => prev.filter((b) => b.id !== post.id));
                          showToast('Blog article deleted.');
                        }}
                        className="p-2.5 rounded-xl bg-stone-900 border border-stone-700 hover:border-red-400 text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================================
          TAB 3: WORLD-CLASS SEO COMMAND CENTER (JSON-LD & XML SITEMAP)
         ====================================================================== */}
      {activeTab === 'seo' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#13110F] border border-stone-800">
              <div className="text-xs text-stone-400">Indexed Product Pages</div>
              <div className="text-2xl font-bold text-amber-400 mt-1">{products.length}</div>
              <div className="text-[11px] text-emerald-400 mt-1">Schema.org/Product Ready</div>
            </div>
            <div className="p-5 rounded-2xl bg-[#13110F] border border-stone-800">
              <div className="text-xs text-stone-400">SEO Journal Articles</div>
              <div className="text-2xl font-bold text-amber-400 mt-1">{blogs.length}</div>
              <div className="text-[11px] text-emerald-400 mt-1">Schema.org/BlogPosting</div>
            </div>
            <div className="p-5 rounded-2xl bg-[#13110F] border border-stone-800">
              <div className="text-xs text-stone-400">XML Sitemap URLs</div>
              <div className="text-2xl font-bold text-amber-400 mt-1">{products.length + blogs.length + 4}</div>
              <div className="text-[11px] text-emerald-400 mt-1">Auto-synchronized</div>
            </div>
            <div className="p-5 rounded-2xl bg-[#13110F] border border-stone-800">
              <div className="text-xs text-stone-400">Core Web Vitals</div>
              <div className="text-2xl font-bold text-emerald-400 mt-1">99 / 100</div>
              <div className="text-[11px] text-stone-400 mt-1">Zero-CLS Dark Architecture</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* JSON-LD Structured Data Generator */}
            <div className="p-6 rounded-3xl bg-[#13110F] border border-stone-800 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-stone-100 flex items-center gap-2">
                    <FileCode2 className="w-4 h-4 text-amber-400" />
                    <span>JSON-LD Rich Snippet Schema</span>
                  </h3>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Auto-generated structured data for Google Rich Results (Price, Rating, Availability).
                  </p>
                </div>
                <button
                  onClick={() => copyToClipboard(productJsonLd, 'jsonld')}
                  className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-semibold flex items-center gap-1.5"
                >
                  {copiedKey === 'jsonld' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copy</span>
                </button>
              </div>

              <select
                value={seoTargetId}
                onChange={(e) => setSeoTargetId(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-200"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    Product: {p.title}
                  </option>
                ))}
              </select>

              <pre className="p-4 rounded-2xl bg-stone-950 border border-stone-900 text-[11px] text-emerald-300 overflow-x-auto max-h-72">
                {productJsonLd}
              </pre>
            </div>

            {/* Live XML Sitemap Generator */}
            <div className="p-6 rounded-3xl bg-[#13110F] border border-stone-800 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-stone-100 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-amber-400" />
                    <span>Live sitemap.xml Generator</span>
                  </h3>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Automatically updates whenever you publish a new product or blog post.
                  </p>
                </div>
                <button
                  onClick={() => copyToClipboard(generatedSitemapXml, 'sitemap')}
                  className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-semibold flex items-center gap-1.5"
                >
                  {copiedKey === 'sitemap' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copy XML</span>
                </button>
              </div>

              <pre className="p-4 rounded-2xl bg-stone-950 border border-stone-900 text-[11px] text-amber-200 overflow-x-auto max-h-80">
                {generatedSitemapXml}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================
          TAB 4: 10-SLIDE HERO SHOWCASE MANAGER
         ====================================================================== */}
      {activeTab === 'slides' && (
        <div className="space-y-4">
          <p className="text-sm text-stone-400">
            Customize all 10 hero showcase slides—assign custom slow-motion MP4 videos, headlines, and target categories.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {heroSlides.map((slide, index) => (
              <div key={slide.id} className="p-5 rounded-2xl bg-[#13110F] border border-stone-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400">Slide #{index + 1}</span>
                  <span className="text-[11px] text-stone-500">{slide.kineticType}</span>
                </div>
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => {
                    const updated = [...heroSlides];
                    updated[index] = { ...slide, title: e.target.value };
                    setHeroSlides(updated);
                  }}
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100 font-semibold"
                />
                <input
                  type="text"
                  value={slide.videoUrl}
                  onChange={(e) => {
                    const updated = [...heroSlides];
                    updated[index] = { ...slide, videoUrl: e.target.value };
                    setHeroSlides(updated);
                  }}
                  placeholder="Optional MP4 Video URL (leave blank for slow-motion kinetic animation)"
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-300"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================================
          TAB 5: ORDERS & BESPOKE INQUIRIES
         ====================================================================== */}
      {activeTab === 'orders' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-amber-300">Customer Orders ({orders.length})</h3>
              {orders.length > 0 && (
                <button
                  onClick={() => {
                    setOrders([]);
                    showToast('All orders cleared from cloud & dashboard.');
                  }}
                  className="text-xs px-3 py-1 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 hover:bg-red-500 hover:text-white transition-all"
                >
                  Clear All
                </button>
              )}
            </div>
            {orders.length === 0 ? (
              <p className="text-sm text-stone-400">No active customer orders right now.</p>
            ) : (
              orders.map((ord) => (
                <div key={ord.id} className="p-5 rounded-2xl bg-[#13110F] border border-stone-800 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-sm font-bold">
                    <div className="flex items-center gap-2">
                      <span className="text-amber-400">{ord.id}</span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                        {ord.status || 'Confirmed'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>{formatPrice(ord.total)}</span>
                      <button
                        onClick={() => {
                          setOrders((prev) =>
                            prev.map((o) =>
                              o.id === ord.id
                                ? { ...o, status: o.status === 'Delivered' ? 'Confirmed' : 'Delivered' }
                                : o
                            )
                          );
                          showToast(`Order ${ord.id} status updated!`);
                        }}
                        title="Toggle Delivered Status"
                        className="p-1.5 rounded-lg bg-stone-900 border border-stone-700 hover:border-emerald-400 text-emerald-400"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          setOrders((prev) => prev.filter((o) => o.id !== ord.id));
                          showToast(`Order ${ord.id} deleted permanently.`);
                        }}
                        title="Delete Order"
                        className="p-1.5 rounded-lg bg-stone-900 border border-stone-700 hover:border-red-400 text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-sm text-stone-200">
                    {ord.customerName} ({ord.phone})
                  </div>
                  <div className="text-xs text-stone-400">{ord.address}</div>
                  <div className="pt-2 border-t border-stone-800/80 text-xs text-stone-300">
                    {ord.items?.map((i, idx) => (
                      <div key={idx}>
                        • {i.title} × {i.qty} {i.customNote ? `[${i.customNote}]` : ''}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-amber-300">
                Custom Commission Inquiries ({inquiries.length})
              </h3>
              {inquiries.length > 0 && (
                <button
                  onClick={() => {
                    setInquiries([]);
                    showToast('All custom inquiries cleared.');
                  }}
                  className="text-xs px-3 py-1 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 hover:bg-red-500 hover:text-white transition-all"
                >
                  Clear All
                </button>
              )}
            </div>
            {inquiries.length === 0 ? (
              <p className="text-sm text-stone-400">No custom commission requests submitted yet.</p>
            ) : (
              inquiries.map((inq) => (
                <div key={inq.id} className="p-5 rounded-2xl bg-[#13110F] border border-stone-800 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-bold text-stone-100">
                      {inq.name} — <span className="text-amber-400">{inq.projectType}</span>
                    </div>
                    <button
                      onClick={() => {
                        setInquiries((prev) => prev.filter((item) => item.id !== inq.id));
                        showToast('Inquiry deleted.');
                      }}
                      title="Delete Inquiry"
                      className="p-1.5 rounded-lg bg-stone-900 border border-stone-700 hover:border-red-400 text-red-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-xs text-stone-400">{inq.phone} • {inq.createdAt}</div>
                  <p className="text-xs text-stone-300 pt-1">{inq.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </section>
  );
}

// ============================================================================
// PRODUCT EDITOR FORM (Upload 1 Video + 6 Photos + Dynamic Specs + Product SEO)
// ============================================================================

function ProductEditorForm({ initialProduct, customCategories, onAddCategory, onSave, onCancel }) {
  const [form, setForm] = useState(initialProduct);
  const [newSpecKey, setNewSpecKey] = useState('');
  const [newSpecVal, setNewSpecVal] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [quickCat, setQuickCat] = useState('');

  const handleTitleChange = (val) => {
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: slugify(val),
      seo: {
        ...prev.seo,
        metaTitle: prev.seo?.metaTitle || `${val} | FilaCraft Bespoke Lighting`
      }
    }));
  };

  const addSpecRow = () => {
    if (!newSpecKey.trim() || !newSpecVal.trim()) return;
    setForm((prev) => ({
      ...prev,
      specifications: [...(prev.specifications || []), { key: newSpecKey.trim(), value: newSpecVal.trim() }]
    }));
    setNewSpecKey('');
    setNewSpecVal('');
  };

  const addImageSlot = () => {
    if (!newImageUrl.trim() || (form.images?.length || 0) >= 6) return;
    setForm((prev) => ({
      ...prev,
      images: [...(prev.images || []), newImageUrl.trim()]
    }));
    setNewImageUrl('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSave({
      ...form,
      slug: form.slug || slugify(form.title)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-[#13110F] border border-amber-500/30 p-6 sm:p-8 space-y-8">
      <div className="flex items-center justify-between border-b border-stone-800 pb-4">
        <h2 className="text-xl font-bold text-amber-300">Product, Media & SEO Editor</h2>
        <button type="button" onClick={onCancel} className="text-xs text-stone-400 hover:text-white">
          Cancel
        </button>
      </div>

      {/* Basic Info & Pricing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs text-stone-400 mb-1">Product Title *</label>
          <input
            required
            type="text"
            value={form.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="e.g., Helios Brass Edison Windmill"
            className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
          />
        </div>

        <div>
          <label className="block text-xs text-stone-400 mb-1">Category (Select or Type Custom) *</label>
          <div className="flex gap-2">
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="flex-1 px-3 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
            >
              {customCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={quickCat}
              onChange={(e) => setQuickCat(e.target.value)}
              placeholder="+ New category"
              className="w-32 px-3 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-100"
            />
            <button
              type="button"
              onClick={() => {
                const trimmed = quickCat.trim();
                if (!trimmed) return;
                onAddCategory(trimmed);
                setForm({ ...form, category: trimmed });
                setQuickCat('');
              }}
              className="px-3 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold"
            >
              Add
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs text-stone-400 mb-1">Price (BDT ৳) *</label>
          <input
            required
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
            className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
          />
        </div>

        <div>
          <label className="block text-xs text-stone-400 mb-1">Fallback Kinetic Animation (If no video)</label>
          <select
            value={form.kineticPreview || 'windmill'}
            onChange={(e) => setForm({ ...form, kineticPreview: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
          >
            <option value="none">None (Use My Uploaded Video/Photo Only)</option>
            <option value="windmill">Slow-Motion Windmill</option>
            <option value="clock">Exposed Gear Clock</option>
            <option value="levitate">Levitating Edison Bulb</option>
            <option value="nixie">Nixie Tube Chronometer</option>
            <option value="pendulum">Harmonic Filament Pendulum</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs text-stone-400 mb-1">Short Description</label>
        <textarea
          rows={2}
          value={form.shortDescription}
          onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
          className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
        />
      </div>

      <div>
        <label className="block text-xs text-stone-400 mb-1">Full Story & Craftsmanship Description</label>
        <textarea
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
        />
      </div>

      {/* Media Section: 1 Video + Up to 6 Product Photos */}
      <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
        <h3 className="text-sm font-bold text-amber-300">Product Media Gallery (1 Motion Video + Up to 6 Photos)</h3>
        <div>
          <label className="block text-xs text-stone-400 mb-1">Product Video URL (MP4)</label>
          <input
            type="text"
            value={form.videoUrl}
            onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
            placeholder="https://... (Leave empty to auto-render live Slow-Motion Kinetic Stage)"
            className="w-full px-4 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-200"
          />
        </div>

        <div>
          <label className="block text-xs text-stone-400 mb-1">
            Gallery Photos ({form.images?.length || 0} / 6 Slots Used)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="Paste image URL (https://...)"
              className="flex-1 px-4 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-200"
            />
            <button
              type="button"
              onClick={addImageSlot}
              className="px-4 py-2 rounded-xl bg-amber-500 text-stone-950 text-xs font-bold"
            >
              Add Photo
            </button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3">
            {(form.images || []).map((url, idx) => (
              <div key={idx} className="relative group h-16 rounded-lg overflow-hidden border border-stone-800">
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      images: prev.images.filter((_, i) => i !== idx)
                    }))
                  }
                  className="absolute top-1 right-1 p-1 rounded bg-black/80 text-red-400 text-[10px]"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Technical Specifications Builder */}
      <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
        <h3 className="text-sm font-bold text-amber-300">Technical & Artisan Specifications</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input
            type="text"
            value={newSpecKey}
            onChange={(e) => setNewSpecKey(e.target.value)}
            placeholder="Spec Name (e.g., Bulb Wattage)"
            className="px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-100"
          />
          <input
            type="text"
            value={newSpecVal}
            onChange={(e) => setNewSpecVal(e.target.value)}
            placeholder="Spec Value (e.g., 4W 2200K Dimmable)"
            className="px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-100"
          />
          <button
            type="button"
            onClick={addSpecRow}
            className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold"
          >
            + Add Specification Row
          </button>
        </div>

        <div className="space-y-2">
          {(form.specifications || []).map((sp, i) => (
            <div key={i} className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-stone-900 text-xs">
              <span>
                <strong className="text-amber-300">{sp.key}:</strong> {sp.value}
              </span>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    specifications: prev.specifications.filter((_, idx) => idx !== i)
                  }))
                }
                className="text-red-400 hover:text-red-300"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Product SEO Optimization Box */}
      <div className="p-5 rounded-2xl bg-stone-950 border border-emerald-500/25 space-y-3">
        <h3 className="text-sm font-bold text-emerald-400">Product Search Engine Optimization (SEO)</h3>
        <input
          type="text"
          value={form.seo?.metaTitle || ''}
          onChange={(e) => setForm({ ...form, seo: { ...form.seo, metaTitle: e.target.value } })}
          placeholder="SEO Meta Title (60 chars ideal)"
          className="w-full px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-100"
        />
        <textarea
          rows={2}
          value={form.seo?.metaDescription || ''}
          onChange={(e) => setForm({ ...form, seo: { ...form.seo, metaDescription: e.target.value } })}
          placeholder="SEO Meta Description (155 chars ideal)"
          className="w-full px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-100"
        />
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 rounded-xl bg-stone-900 text-xs font-semibold text-stone-300"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-7 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold text-sm"
        >
          Save & Publish Product
        </button>
      </div>
    </form>
  );
}

// ============================================================================
// BLOG & SEO ARTICLE EDITOR (With Real-Time Google Search Snippet Preview)
// ============================================================================
// BLOG & SEO ARTICLE EDITOR (Segment-Wise Builder + Up to 6 Photos + SERP Preview)
// ============================================================================

function BlogEditorForm({ initialBlog, onSave, onCancel }) {
  const [form, setForm] = useState(() => ({
    ...initialBlog,
    segments:
      initialBlog.segments && initialBlog.segments.length > 0
        ? initialBlog.segments
        : [
            {
              heading: '1. Section Subheading',
              body: initialBlog.content || '',
              image: '',
              caption: ''
            }
          ],
    galleryImages: initialBlog.galleryImages || []
  }));
  const [newGalleryUrl, setNewGalleryUrl] = useState('');

  const handleTitleChange = (val) => {
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: slugify(val),
      seo: {
        ...prev.seo,
        metaTitle: prev.seo?.metaTitle || `${val} | FilaCraft Journal`
      }
    }));
  };

  const updateSegment = (index, field, value) => {
    setForm((prev) => {
      const updated = [...prev.segments];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, segments: updated };
    });
  };

  const addSegment = () => {
    setForm((prev) => ({
      ...prev,
      segments: [
        ...prev.segments,
        {
          heading: `${prev.segments.length + 1}. New Segment Heading`,
          body: '',
          image: '',
          caption: ''
        }
      ]
    }));
  };

  const removeSegment = (index) => {
    if (form.segments.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      segments: prev.segments.filter((_, i) => i !== index)
    }));
  };

  const addGalleryPhoto = () => {
    if (!newGalleryUrl.trim() || form.galleryImages.length >= 6) return;
    setForm((prev) => ({
      ...prev,
      galleryImages: [...prev.galleryImages, newGalleryUrl.trim()]
    }));
    setNewGalleryUrl('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSave({
      ...form,
      slug: form.slug || slugify(form.title)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-[#13110F] border border-amber-500/30 p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-stone-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-amber-300">Segment-Wise SEO Article Composer</h2>
          <p className="text-xs text-stone-400 mt-0.5">
            Structure your article into SEO-friendly segments with individual images + up to 6 gallery photos.
          </p>
        </div>
        <button type="button" onClick={onCancel} className="text-xs text-stone-400 hover:text-white">
          Cancel
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-stone-400 mb-1">Article Headline (H1) *</label>
          <input
            required
            type="text"
            value={form.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="e.g., How Slow-Motion Edison Lamps Elevate Interior Design"
            className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
          />
        </div>
        <div>
          <label className="block text-xs text-stone-400 mb-1">Main Hero Cover Image URL</label>
          <input
            type="text"
            value={form.coverImage}
            onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-stone-400 mb-1">Article Excerpt / Summary (Shown on Blog Card & Google)</label>
        <textarea
          rows={2}
          value={form.excerpt}
          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          placeholder="Write a 2-sentence summary of this article..."
          className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-stone-100"
        />
      </div>

      {/* SEGMENT-WISE CONTENT BUILDER */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-amber-300">
            Article Segments ({form.segments.length} Sections)
          </h3>
          <button
            type="button"
            onClick={addSegment}
            className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold hover:bg-amber-500 hover:text-stone-950 transition-all"
          >
            + Add New Segment / Section
          </button>
        </div>

        {form.segments.map((seg, index) => (
          <div
            key={index}
            className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3 relative"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Segment #{index + 1}
              </span>
              {form.segments.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeSegment(index)}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  Remove Segment
                </button>
              )}
            </div>

            <input
              type="text"
              value={seg.heading}
              onChange={(e) => updateSegment(index, 'heading', e.target.value)}
              placeholder="Segment Subheading (H2) — e.g., 1. Craftsmanship Behind Solid Brass Blades"
              className="w-full px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-sm font-semibold text-stone-100"
            />

            <textarea
              rows={4}
              value={seg.body}
              onChange={(e) => updateSegment(index, 'body', e.target.value)}
              placeholder="Write the detailed content for this segment..."
              className="w-full px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-sm text-stone-200"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={seg.image}
                onChange={(e) => updateSegment(index, 'image', e.target.value)}
                placeholder="Optional Photo URL for this segment (https://...)"
                className="w-full px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-200"
              />
              <input
                type="text"
                value={seg.caption}
                onChange={(e) => updateSegment(index, 'caption', e.target.value)}
                placeholder="Optional Photo Caption (for Image SEO)"
                className="w-full px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-200"
              />
            </div>
          </div>
        ))}
      </div>

      {/* ADDITIONAL 4-6 PHOTO GALLERY FOR THE BLOG */}
      <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-amber-300">
            Extra Article Gallery Photos ({form.galleryImages.length} / 6 Photos)
          </h3>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newGalleryUrl}
            onChange={(e) => setNewGalleryUrl(e.target.value)}
            placeholder="Paste image URL to add to blog gallery (up to 6 photos)..."
            className="flex-1 px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-200"
          />
          <button
            type="button"
            onClick={addGalleryPhoto}
            className="px-4 py-2 rounded-xl bg-amber-500 text-stone-950 text-xs font-bold"
          >
            Add Photo
          </button>
        </div>

        {form.galleryImages.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2">
            {form.galleryImages.map((url, idx) => (
              <div key={idx} className="relative h-16 rounded-lg overflow-hidden border border-stone-800">
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      galleryImages: prev.galleryImages.filter((_, i) => i !== idx)
                    }))
                  }
                  className="absolute top-1 right-1 p-1 rounded bg-black/80 text-red-400 text-[10px]"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Real-Time Google Search Result SERP Preview */}
      <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
          Live Google Search Preview (How your blog looks on Google)
        </div>
        <div className="p-4 rounded-xl bg-white text-left space-y-1">
          <div className="text-xs text-stone-600">
            https://www.filacraft.com › blog › {form.slug || 'your-article-slug'}
          </div>
          <div className="text-lg font-medium text-[#1a0dab] leading-snug">
            {form.seo?.metaTitle || form.title || 'Your SEO Article Title Appears Here'}
          </div>
          <div className="text-xs text-stone-700 line-clamp-2">
            {form.seo?.metaDescription ||
              form.excerpt ||
              'Write a compelling meta description to maximize organic click-through rate from Google search results.'}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 rounded-xl bg-stone-900 text-xs font-semibold text-stone-300"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-7 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold text-sm"
        >
          Publish SEO Article
        </button>
      </div>
    </form>
  );
}