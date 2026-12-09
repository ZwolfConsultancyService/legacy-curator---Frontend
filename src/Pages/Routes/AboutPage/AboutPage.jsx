import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';

/* ── Founder images ── */
import founder from "../../../assets/Founder.jpeg";
import cofounder from "../../../assets/Abhishek.jpeg";

/* ── Team images ── */
import sonam from '../../../assets/TeamSection/sonam.jpeg';
import Namrata from '../../../assets/TeamSection/Namrata.jpeg';
import Deewanshi from '../../../assets/TeamSection/Deewanshi.jpeg';
import Parveen from '../../../assets/TeamSection/sir.jpeg';
import Anisha from '../../../assets/Anisha.jpeg';
import Tanushree from '../../../assets/Tanushree.jpeg';

const FOUNDER_IMAGE = founder;
const COFOUNDER_IMAGE = cofounder;

/* ══════════════════════════════════════════
   FOUNDER DATA
══════════════════════════════════════════ */
const poemLines = [
  "I spent years in clinics and corridors,",
  "where time moved in appointments and quiet pauses.",
  "As a medical practitioner, I was taught to observe,",
  "to listen carefully, to understand what wasn't always said.",
  "And in those moments, I noticed something beyond illness —",
  "people didn't just carry symptoms,",
  "they carried stories.",
];

const storyParas = [
  "Stories of beginnings and setbacks, of families, dreams, sacrifices — pieces of life that never made it into reports, yet mattered the most.",
  "Somewhere between consultations and conversations, his role began to shift. He was no longer just listening to treat — he was listening to remember.",
  "That's when the path changed. From healing with medicine to preserving with meaning. From writing prescriptions to writing legacies.",
  "Today, through Fior Legacy Curator, he works with individuals, families, and founders to shape their journeys into something lasting — books that can be held, shared, and passed on.",
  "Because while health sustains life, it is stories that give it depth — and ensure it is never forgotten.",
];

const abhishekParas = [
  "Behind every enduring vision is someone who ensures it is built with structure, clarity, and purpose. Abhishek Sharma, Co-Founder of Legacy Curator, is the force that transforms ideas into sustainable systems and long-term impact.",
  "With a sharp focus on execution and growth, Abhishek plays a critical role in shaping and managing the operational backbone of the organization. His journey began by supporting his elder brother, Dr. Ashish Sharma — taking on the responsibility of organizing, managing, and streamlining day-to-day functions. What started as support soon evolved into a larger mission: building a scalable and lasting legacy.",
  "Abhishek brings a unique blend of strategic thinking and hands-on management. He specializes in creating efficient workflows, optimizing time and resources, and ensuring that vision is not lost in complexity. His approach is simple yet powerful: build systems that allow leaders to focus on what they do best, while the foundation remains strong and growth-ready.",
  "As a Legacy Curator, his role goes beyond operations. He is deeply committed to preserving the intent behind every vision while enabling it to expand and evolve. He believes that true success lies not just in achieving goals, but in creating structures that sustain success across generations.",
  "Today, as Co-Founder, Abhishek Sharma continues to drive Legacy Curator with discipline, foresight, and a clear mission — to help transform meaningful visions into enduring legacies.",
];

/* ══════════════════════════════════════════
   TEAM DATA
══════════════════════════════════════════ */
const teams = [
  {
    id: 'editorial',
    slug: '01',
    label: 'Editorial',
    tagline: 'Guardians of voice, quality & craft',
    color: '#36615A',
    colorMid: '#4e8a81',
    colorPale: '#eaf2f1',
    description:
      'They work alongside creators to ensure every book that leaves our platform is one worth holding. From first draft to final proof — the invisible hands behind every great sentence.',
    members: [
      {
        initials: 'SS',
        name: 'Sonam Sharma',
        role: 'Story & Experience Director',
        image: sonam,
        bio: 'Sonam Sharma serves as the Chief Editor and Creative Director at Legacy Curators, where she co-shapes the vision of the brand alongside Founder, Dr. Ashish Sharma. At the heart of her role lies a singular intention, to transform lived experiences, generational journeys, and personal histories into narratives that endure beyond time. With a foundation rooted in storytelling, human psychology, and brand strategy, Sonam brings depth, direction, and emotional intelligence to every legacy she helps curate. She leads the narrative architecture of each project, crafting stories that are not only documented but felt, stories that carry the weight of identity, memory, and meaning. Working in close collaboration with the design team, she ensures that every word, visual, and detail aligns seamlessly, allowing the creative, aesthetic, and strategic vision to translate into a final form that is both timeless and tangible. Each piece emerges not just as a book, but as a collectible, an heirloom designed to be held, revisited, and passed forward across generations. Beyond Legacy Curators, Sonam is the Founder and Director of Sozart Creative, where she continues to build brands at the intersection of strategy and soul. Yet within this space, her focus remains deeply intentional, to preserve what matters, to give permanence to stories, and to ensure that no meaningful legacy is left undocumented. For her, legacy is not just what is remembered, it is what is consciously preserved.',
      },
      {
        initials: 'NC',
        name: 'Namrata Chaudhary',
        role: 'Creative Direction & Design Lead',
        image: Namrata,
        bio: "Namrata Chaudhary leads the design vision at Legacy Curators, shaping each project into a timeless work of art. With a deep understanding of visual storytelling, she brings structure, sensitivity, and sophistication to the process of translating legacy into form, where every layout, texture, and detail is intentional. Her approach to design goes beyond aesthetics. For Namrata, it is about preserving meaning, crafting pieces that not only look beautiful but carry emotional and historical depth. Each coffee table book she designs becomes a carefully curated experience, balancing elegance with authenticity. With over seven years of experience in branding and design, she has honed a style that is both refined and expressive, where heritage meets contemporary sensibility. Her work reflects a quiet luxury, allowing stories to unfold visually with grace and permanence. Also the founder of NC Designs and Head of Design at Sozart Creative, Namrata continues to explore design as both discipline and art, but at Legacy Curators, her focus remains singular, to create pieces that endure beyond time. For her, design isn't just creation, it is preservation.",
      },
      {
        initials: 'D',
        name: 'Deewanshi',
        role: 'Marketing Manager',
        image: Deewanshi,
        bio: 'Deewanshi is the spellbinding mind behind the social sorcery at Legacy Curators. With a knack for crafting captivating content, mastering algorithms, and igniting conversations, she turns every story into a buzzworthy sensation that resonates deeply with audiences. Her approach to marketing goes beyond promotion. For Deewanshi, it is about creating meaningful connections, ensuring that every campaign not only reaches people but moves them. Each strategy she crafts is a carefully considered blend of creativity and data, where storytelling meets impact. With her expertise in social media and digital marketing, she has developed a style that is both bold and intuitive, where authentic narratives meet contemporary trends. Her work reflects a vibrant energy, allowing brands to speak with clarity, confidence, and cultural relevance. At Legacy Curators, her focus remains singular, to amplify stories that deserve to be heard, felt, and remembered. For her, marketing is not just communication, it is connection.',
      },
      {
        initials: 'T',
        name: 'Tanushree Chakrabarti',
        role: 'Creative Visualiser & Content Developer',
        image: Tanushree,
        bio: "Tanushree Chakrabarti doesn't just edit content at Legacy Curators — she builds worlds. As a Creative Visualiser and Content Developer, she takes the scattered pieces of a personal journey and weaves them into a narrative that's as visually striking as it is emotionally grounded. Her creative process is a bit of a hybrid: one part discipline, one part raw expression, and a heavy dose of aesthetic intuition. With a background that jumps from entrepreneurship to martial arts and fitness modeling, she brings a certain heavy-lifting mindset to storytelling. For Tanushree, clarity is just as important as creativity; she ensures every detail serves a purpose, making sure legacies aren't just preserved, but felt. At the heart of her work at Legacy Curators is a drive to balance modern edge with timeless elegance. She's focused on shaping stories that don't just sit on a shelf, but actually carry weight. For Tanushree, legacy isn't a static look at the past — it's the art of moving a story forward with intention.",
      },
    ],
  },
  {
    id: 'webdev',
    slug: '02',
    label: 'Tech Strategist',
    tagline: 'Architects of the invisible',
    color: '#8B542B',
    colorMid: '#b5703a',
    colorPale: '#f5ede4',
    description:
      'They build the infrastructure that lets creativity flow freely. Fast, reliable, obsessively tested — so creators never notice the machinery humming beneath their work.',
    members: [
      {
        initials: 'P',
        name: 'Praveen',
        role: 'Developer',
        image: Parveen,
        bio: "Praveen's journey didn't follow a straight line — it was uncertain, risky, and very real. Originally from Vrindavan, he was living in Agra preparing for NEET when he realized the path ahead wasn't truly his own. Leaving that behind wasn't easy, but he chose to trust himself over convention. He started his first venture, a social media app called Zwölf — not just a project, but a big vision built from scratch through long nights, honest mistakes, and relentless effort. When funding became a major challenge and he had to shut it down, he didn't stop. He pivoted, launching Zwolf Consultancy with greater clarity, a sharper understanding of the market, and a focus on solving real problems. Slowly, clients came. Trust was built. Things took shape. At Legacy Curators, Praveen brings that same spirit — the ability to execute under pressure, adapt without losing direction, and build with patience and consistency. For him, development isn't just writing code. It is solving problems that matter, one deliberate step at a time. The journey is still long. But he knows exactly where he is headed.",
      },
    ],
  },
  {
    id: 'bizdev',
    slug: '03',
    label: 'Biz Dev',
    tagline: 'Building the publishing movement',
    color: '#A7703D',
    colorMid: '#c9904f',
    colorPale: '#f8f0e6',
    description:
      'They build the partnerships, channels, and relationships that turn a great product into a global publishing movement. Every deal they close opens a door for another creator.',
    members: [
      {
        initials: 'A',
        name: 'Anisha',
        role: 'Business Development Manager',
        image: Anisha,
        bio: "Anisha drives strategic growth at Legacy Curators, expanding the company's presence in the premium publishing and legacy storytelling space. With a sharp understanding of market trends and client psychology, she identifies high-value opportunities, builds lasting relationships, and turns visionary ideas into impactful collaborations. She leads end-to-end business development — from client acquisition and prospecting to partnership management and revenue generation. Working closely with entrepreneurs, industry leaders, and legacy brands, she helps conceptualize and execute bespoke coffee table books that reflect their journeys, achievements, and vision. Her strengths lie in negotiation, communication, and a client-first mindset. She coordinates seamlessly across creative and editorial teams, ensuring every project is executed with precision and purpose. For Anisha, business development is not just about closing deals. It is about opening doors for stories that deserve to be told, remembered, and celebrated. At Legacy Curators, she continues to strengthen the company's reputation as a trusted name in legacy documentation and premium publishing.",
      },
    ],
  },
];

/* ── useBreakpoint (Team) ── */
function useBreakpoint() {
  const [bp, setBp] = useState({ isMobile: false, isTablet: false });
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setBp({ isMobile: w <= 640, isTablet: w > 640 && w <= 1024 });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return bp;
}

/* ── Avatar (Team) ── */
function Avatar({ member, color, colorPale }) {
  const [err, setErr] = useState(false);
  if (member.image && !err) {
    return (
      <img
        src={member.image}
        alt={member.name}
        onError={() => setErr(true)}
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'top center',
          display: 'block',
        }}
      />
    );
  }
  return (
    <div style={{
      width: '100%', height: '100%', background: colorPale,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(circle, ${color}28 1px, transparent 1px)`,
        backgroundSize: '28px 28px',
      }} />
      <div style={{ position: 'absolute', top: 24, left: 24, width: 36, height: 1, background: color, opacity: .35 }} />
      <div style={{ position: 'absolute', top: 24, left: 24, width: 1, height: 36, background: color, opacity: .35 }} />
      <div style={{ position: 'absolute', bottom: 24, right: 24, width: 36, height: 1, background: color, opacity: .35 }} />
      <div style={{ position: 'absolute', bottom: 24, right: 24, width: 1, height: 36, background: color, opacity: .35 }} />
      <div style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 'clamp(56px, 12vw, 88px)', fontWeight: 300,
        color, letterSpacing: '0.04em', lineHeight: 1,
        position: 'relative', zIndex: 1,
      }}>
        {member.initials}
      </div>
      <div style={{
        position: 'relative', zIndex: 1, marginTop: 14,
        fontSize: 9, fontWeight: 500, letterSpacing: '.22em',
        textTransform: 'uppercase', color, opacity: .5,
        fontFamily: "'Montserrat', sans-serif",
        textAlign: 'center', padding: '0 16px',
      }}>
        {member.role}
      </div>
    </div>
  );
}

/* ── Member Card (Team) ──
   translateY hata diya — sirf opacity fade hai.
   translateY scroll ke saath layout shift karata tha → ruk-ruk feel.
── */
function MemberCard({ member, color, colorPale, reverse, cardIdx }) {
  const [vis, setVis] = useState(false);
  const ref = useRef(null);
  const { isMobile, isTablet } = useBreakpoint();
  const shouldStack = isMobile || isTablet;

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        display: 'grid',
        gridTemplateColumns: shouldStack ? '1fr' : '1fr 1fr',
        borderBottom: '1px solid #e8e2d4',
        minHeight: shouldStack ? 'auto' : 560,
        opacity: vis ? 1 : 0,
        // ✅ No translateY — scroll ruk-ruk nahi karega
        transition: `opacity 0.5s ${cardIdx * 0.04}s ease`,
        willChange: 'opacity',
      }}
    >
      {/* Photo */}
      <div style={{
        order: shouldStack ? 1 : (reverse ? 2 : 1),
        minHeight: shouldStack ? (isMobile ? 320 : 420) : 560,
        overflow: 'hidden', position: 'relative',
        borderRight: (!shouldStack && !reverse) ? '1px solid #e8e2d4' : 'none',
        borderLeft: (!shouldStack && reverse) ? '1px solid #e8e2d4' : 'none',
        borderBottom: shouldStack ? '1px solid #e8e2d4' : 'none',
        flexShrink: 0,
      }}>
        <Avatar member={member} color={color} colorPale={colorPale} />
        <div style={{
          position: 'absolute', bottom: 16, left: 16,
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 11, fontStyle: 'italic',
          color, opacity: .5, letterSpacing: '.06em',
        }}>
          {String(cardIdx + 1).padStart(2, '0')} — {member.role}
        </div>
      </div>

      {/* Info */}
      <div style={{
        order: shouldStack ? 2 : (reverse ? 1 : 2),
        background: '#FDFFFC',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: isMobile
          ? '40px 24px 48px'
          : isTablet ? '52px 40px'
          : (reverse ? '64px 72px 64px 60px' : '64px 60px 64px 72px'),
        minWidth: 0, overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ width: 32, height: 1, background: color, flexShrink: 0 }} />
          <p style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 9, fontWeight: 500,
            letterSpacing: '.22em', textTransform: 'uppercase',
            color, margin: 0, whiteSpace: 'nowrap',
            overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {member.role}
          </p>
        </div>

        <h3 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: isMobile ? '42px' : isTablet ? '48px' : 'clamp(38px, 3.8vw, 62px)',
          fontWeight: 300, lineHeight: 0.92,
          letterSpacing: '-.03em', color: '#1a1714',
          marginBottom: 28, textAlign: 'left', wordBreak: 'break-word',
        }}>
          {member.name.split(' ')[0]}<br />
          <em style={{ color, fontStyle: 'italic' }}>
            {member.name.split(' ').slice(1).join(' ')}
          </em>
        </h3>

        <div style={{ height: 1, background: '#e8e2d4', marginBottom: 24 }} />

        <p style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: isMobile ? 13 : 14, fontWeight: 300,
          lineHeight: 1.95, color: '#7a7368',
          textAlign: 'left', margin: 0,
          whiteSpace: 'normal', wordWrap: 'break-word', overflowWrap: 'break-word',
        }}>
          {member.bio}
        </p>

        <div style={{ marginTop: 32, width: 20, height: 1, background: color, opacity: .4 }} />
      </div>
    </div>
  );
}

const TAB_BAR_HEIGHT = 57;

/* ══════════════════════════════════════════
   ABOUT PAGE
══════════════════════════════════════════ */
export default function AboutPage() {
  /* About states */
  const [mounted, setMounted] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionRefs = useRef([]);

  /* Founder states */
  const [fpVisible, setFpVisible] = useState(new Set());
  const fpRefs = useRef({});

  /* Team states */
  const [tpHeroVis, setTpHeroVis] = useState(false);
  const [activeTab, setActiveTab] = useState('editorial');

  /* About observer */
  useEffect(() => {
    setTimeout(() => setMounted(true), 60);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.dataset.index]));
          }
        });
      },
      { threshold: 0.12 }
    );
    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Founder observer */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting)
            setFpVisible((p) => new Set([...p, e.target.dataset.vi]));
        }),
      { threshold: 0.1 },
    );
    Object.values(fpRefs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* Team hero fade */
  useEffect(() => {
    setTimeout(() => setTpHeroVis(true), 150);
  }, []);

  /* Team: scroll se active tab auto update */
  useEffect(() => {
    const handleScroll = () => {
      for (let i = teams.length - 1; i >= 0; i--) {
        const el = document.getElementById(teams[i].id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= TAB_BAR_HEIGHT + 20) {
            setActiveTab(teams[i].id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* Team: tab click — offset ke saath smooth scroll */
  const handleTabClick = (team) => {
    setActiveTab(team.id);
    const el = document.getElementById(team.id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - TAB_BAR_HEIGHT;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const addRef = (i) => (el) => { sectionRefs.current[i] = el; };

  const fpRef = (k) => (el) => {
    fpRefs.current[k] = el;
    if (el) el.dataset.vi = k;
  };

  let globalIdx = 0;

  const values = [
    { num: '01', title: 'Craft over convenience', body: 'We believe every page deserves intention. From paper weight to binding style, the details that most platforms ignore are the ones we obsess over.' },
    { num: '02', title: 'Stories belong to their tellers', body: 'Your words, your vision, your rights — always. We are the platform, never the publisher. Every creator retains full ownership of what they make.' },
    { num: '03', title: 'Print is not dead, it is evolving', body: 'We are building the infrastructure for a new era of independent publishing — where anyone with a story can hold it in their hands.' },
    { num: '04', title: 'Simplicity as a form of respect', body: 'We respect your time and talent. Our tools get out of the way so you can focus on the only thing that matters — what you have to say.' },
  ];

  return (
    <>
    <Helmet>
  <title>About Us | Legacy Curator</title>
  <meta name="description" content="Legacy Curator believes every story deserves a beautiful, lasting book. Learn about our mission to put the power of publishing back into the hands of those who have something to say." />

  {/* Open Graph */}
  <meta property="og:title" content="About Legacy Curator | We Make Books That Last" />
  <meta property="og:description" content="We started with a simple belief — anyone with a story worth telling deserves a platform worthy of telling it. Not a template. A real, beautiful, printed book." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://legacycurator.in/about" />

  {/* Twitter */}
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="About Legacy Curator | We Make Books That Last" />
  <meta name="twitter:description" content="We started with a simple belief — anyone with a story worth telling deserves a platform worthy of telling it." />

  <link rel="canonical" href="https://legacycurator.in/about" />
  <meta name="robots" content="index, follow" />
</Helmet>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap');

        :root {
          --color-forest: #36615A;
          --color-saddle: #8B542B;
          --color-copper: #A7703D;
          --color-eggshell: #F3F0E1;
          --color-porcelain: #FDFFFC;
        }

        .ab-root {
          background: var(--color-porcelain);
          font-family: 'Montserrat', sans-serif;
          color: #1a1816;
          overflow-x: clip;
        }
        .ab-root *, .ab-root *::before, .ab-root *::after {
          box-sizing: border-box;
        }

        .ab-hero {
          padding: 80px 48px 72px;
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: end;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .ab-hero.ab-visible { opacity: 1; transform: translateY(0); }

        .ab-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--color-copper);
          margin: 0 0 32px;
          font-family: 'Montserrat', sans-serif;
        }
        .ab-eyebrow::before {
          content: '';
          width: 28px;
          height: 1px;
          background: var(--color-copper);
          display: block;
        }

        .ab-hero-title {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(44px, 7vw, 80px);
          font-weight: 700;
          line-height: 0.95;
          letter-spacing: -0.03em;
          color: var(--color-forest);
          margin: 0 0 48px;
          padding: 0;
        }
        .ab-hero-title em {
          font-style: italic;
          color: var(--color-saddle);
          font-weight: 300;
        }

        .ab-hero-rule {
          width: 48px;
          height: 2px;
          background: var(--color-forest);
        }

        .ab-hero-body {
          font-size: 17px;
          font-weight: 300;
          line-height: 1.8;
          color: #4a4540;
          margin: 0 0 40px;
          padding: 0;
          font-family: 'Montserrat', sans-serif;
        }

        .ab-hero-quote {
          font-family: 'Montserrat', sans-serif;
          font-size: 19px;
          font-weight: 300;
          font-style: italic;
          color: var(--color-forest);
          line-height: 1.55;
          padding: 24px 0 24px 24px;
          border-left: 2px solid var(--color-copper);
          margin: 0;
        }

        .ab-divider {
          width: 100%;
          height: 1px;
          background: linear-gradient(to right, transparent, #c8c0a8 20%, #c8c0a8 80%, transparent);
        }

        .ab-mission {
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 48px;
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 80px;
          align-items: start;
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.75s ease 0.1s, transform 0.75s ease 0.1s;
        }
        .ab-mission.ab-visible { opacity: 1; transform: translateY(0); }

        .ab-section-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--color-copper);
          padding-top: 6px;
          margin: 0;
          font-family: 'Montserrat', sans-serif;
        }

        .ab-mission-heading {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(30px, 4vw, 46px);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.025em;
          color: var(--color-forest);
          margin: 0 0 32px;
          padding: 0;
        }
        .ab-mission-heading em {
          font-style: italic;
          color: var(--color-saddle);
          font-weight: 300;
        }

        .ab-mission-body {
          font-size: 15px;
          font-weight: 300;
          line-height: 1.85;
          color: #4a4540;
          margin: 0;
          padding: 0;
          max-width: 600px;
          font-family: 'Montserrat', sans-serif;
        }

        .ab-values {
          background: var(--color-forest);
          padding: 80px 48px;
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.75s ease 0.1s, transform 0.75s ease 0.1s;
        }
        .ab-values.ab-visible { opacity: 1; transform: translateY(0); }
        .ab-values-inner { max-width: 1200px; margin: 0 auto; }

        .ab-values-top {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 80px;
          margin-bottom: 56px;
        }

        .ab-section-label-light {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(243,240,225,0.45);
          padding-top: 6px;
          margin: 0;
          font-family: 'Montserrat', sans-serif;
        }

        .ab-values-heading {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(30px, 4vw, 46px);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.025em;
          color: var(--color-eggshell);
          margin: 0;
          padding: 0;
        }
        .ab-values-heading em {
          font-style: italic;
          color: var(--color-copper);
          font-weight: 300;
        }

        .ab-values-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: rgba(243,240,225,0.12);
        }

        .ab-value-card {
          background: var(--color-forest);
          padding: 44px 48px;
          transition: background 0.25s ease;
          cursor: default;
        }
        .ab-value-card:hover { background: #2d5249; }

        .ab-value-num {
          font-family: 'Montserrat', sans-serif;
          font-size: 11px;
          font-weight: 700;
          color: var(--color-copper);
          letter-spacing: 0.15em;
          margin: 0 0 24px;
          padding: 0;
        }

        .ab-value-title {
          font-family: 'Montserrat', sans-serif;
          font-size: 22px;
          font-weight: 600;
          color: var(--color-eggshell);
          line-height: 1.25;
          letter-spacing: -0.01em;
          margin: 0 0 14px;
          padding: 0;
        }

        .ab-value-body {
          font-size: 14px;
          font-weight: 300;
          color: rgba(243,240,225,0.55);
          line-height: 1.75;
          margin: 0;
          padding: 0;
          font-family: 'Montserrat', sans-serif;
        }

        .ab-stats {
          background: var(--color-porcelain);
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.75s ease 0.1s, transform 0.75s ease 0.1s;
        }
        .ab-stats.ab-visible { opacity: 1; transform: translateY(0); }

        .ab-stats-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid #d8d0b8;
          border-bottom: 1px solid #d8d0b8;
        }

        .ab-stat-cell {
          padding: 64px 48px;
          text-align: center;
          border-right: 1px solid #d8d0b8;
        }
        .ab-stat-cell:last-child { border-right: none; }

        .ab-stat-num {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(44px, 6vw, 72px);
          font-weight: 700;
          letter-spacing: -0.04em;
          color: var(--color-forest);
          line-height: 1;
          margin: 0 0 12px;
          padding: 0;
          display: block;
        }

        .ab-stat-label {
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--color-copper);
          margin: 0;
          padding: 0;
          font-family: 'Montserrat', sans-serif;
        }

        .ab-closing {
          max-width: 1200px;
          margin: 0 auto;
          padding: 100px 48px 120px;
          text-align: center;
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.75s ease 0.1s, transform 0.75s ease 0.1s;
        }
        .ab-closing.ab-visible { opacity: 1; transform: translateY(0); }

        .ab-closing-title {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(34px, 6vw, 64px);
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: var(--color-forest);
          margin: 0 0 36px;
          padding: 0;
        }
        .ab-closing-title em {
          font-style: italic;
          color: var(--color-saddle);
          font-weight: 300;
        }

        .ab-closing-sub {
          font-size: 15px;
          font-weight: 300;
          color: #6a6560;
          line-height: 1.75;
          max-width: 480px;
          margin: 0 auto 44px;
          padding: 0;
          font-family: 'Montserrat', sans-serif;
        }

        .ab-cta-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .ab-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--color-forest);
          color: var(--color-eggshell);
          font-family: 'Montserrat', sans-serif;
          font-size: 13px;
          font-weight: 600;
          padding: 14px 28px;
          border-radius: 2px;
          border: none;
          cursor: pointer;
          text-decoration: none;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: background 0.2s, transform 0.2s;
        }
        .ab-btn-primary:hover { background: #2d5249; transform: translateY(-1px); }
        .ab-btn-primary svg { transition: transform 0.2s; }
        .ab-btn-primary:hover svg { transform: translateX(3px); }

        @media (max-width: 900px) {
          .ab-hero { grid-template-columns: 1fr; gap: 40px; padding: 64px 32px 56px; }
          .ab-hero-rule { display: none; }
          .ab-mission { grid-template-columns: 1fr; gap: 24px; padding: 56px 32px; }
          .ab-values { padding: 56px 32px; }
          .ab-values-top { grid-template-columns: 1fr; gap: 20px; }
          .ab-values-grid { grid-template-columns: 1fr; }
          .ab-value-card { padding: 32px; }
          .ab-stats-inner { grid-template-columns: 1fr; }
          .ab-stat-cell { border-right: none; border-bottom: 1px solid #d8d0b8; padding: 48px 32px; }
          .ab-stat-cell:last-child { border-bottom: none; }
          .ab-closing { padding: 64px 24px 80px; }
        }
        @media (max-width: 600px) {
          .ab-hero { padding: 56px 24px 48px; }
          .ab-mission { padding: 48px 24px; }
          .ab-values { padding: 48px 24px; }
          .ab-hero-body { font-size: 15px; }
        }
      `}</style>

      {/* ══════════ FOUNDER STYLES ══════════ */}
      <style>{`
        .fp *{box-sizing:border-box;margin:0;padding:0}
        :root {
          --forest: #2d5249;
          --forest-light: #36615A;
          --copper: #A7703D;
          --saddle: #8B542B;
          --egg: #F3F0E1;
          --cream: #F7F4EC;
          --ink: #1a1816;
          --muted: #4a4540;
          --faint: #8a8480;
          --rule: #d8d0b8;
          --page: #FDFFFC;
        }

        .fp-root {
          background: var(--page);
          font-family: 'Montserrat', sans-serif;
          color: var(--ink);
          overflow-x: clip;
        }

        /* ── HERO ── */
        .fp-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 100vh;
        }

        .fp-hero-img {
          position: relative;
          background: #1a1816;
          overflow: hidden;
        }

        .fp-hero-img img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: top center;
          display: block;
          filter: grayscale(20%) contrast(1.05);
        }

        .fp-hero-img-placeholder {
          width: 100%; height: 100%;
          background: linear-gradient(160deg, #1e3530 0%, #1a1816 55%, #2d1f0e 100%);
          display: flex; align-items: center; justify-content: center;
          position: relative; overflow: hidden;
        }

        .fp-placeholder-dots {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(167,112,61,0.18) 1px, transparent 1px);
          background-size: 32px 32px;
        }

        .fp-silhouette {
          position: absolute;
          bottom: 0; left: 50%;
          transform: translateX(-50%);
          width: 65%; max-width: 340px;
        }

        .fp-initials-bg {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(100px, 16vw, 180px);
          font-weight: 300;
          color: rgba(243,240,225,0.06);
          letter-spacing: 0.06em;
          user-select: none;
          line-height: 1;
          position: relative; z-index: 1;
        }

        .fp-hero-img-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to right, transparent 60%, rgba(26,24,22,0.15) 100%);
          pointer-events: none;
        }

        .fp-hero-tag {
          position: absolute; top: 36px; left: 36px;
          background: var(--copper); color: var(--egg);
          font-size: 10px; font-weight: 500;
          letter-spacing: 0.22em; text-transform: uppercase;
          padding: 8px 18px;
        }

        .fp-bracket { position: absolute; width: 36px; height: 36px; }
        .fp-bracket-tl { top: 28px; left: 28px; border-top: 1.5px solid rgba(167,112,61,.4); border-left: 1.5px solid rgba(167,112,61,.4); }
        .fp-bracket-tr { top: 28px; right: 28px; border-top: 1.5px solid rgba(167,112,61,.4); border-right: 1.5px solid rgba(167,112,61,.4); }
        .fp-bracket-bl { bottom: 28px; left: 28px; border-bottom: 1.5px solid rgba(167,112,61,.4); border-left: 1.5px solid rgba(167,112,61,.4); }
        .fp-bracket-br { bottom: 28px; right: 28px; border-bottom: 1.5px solid rgba(167,112,61,.4); border-right: 1.5px solid rgba(167,112,61,.4); }

        .fp-hero-right {
          display: flex; flex-direction: column;
          justify-content: center;
          padding: 72px 64px;
          background: var(--ink);
        }

        .fp-overline {
          display: inline-flex; align-items: center; gap: 12px;
          font-size: 10px; font-weight: 500;
          letter-spacing: 0.22em; text-transform: uppercase;
          color: var(--copper); margin-bottom: 14px;
        }
        .fp-overline::before {
          content: ''; width: 32px; height: 1px;
          background: var(--copper); flex-shrink: 0;
        }

        .fp-founder-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(16px, 1.8vw, 22px);
          font-weight: 400;
          letter-spacing: 0.12em;
          color: rgba(196,149,106,0.75);
          margin-bottom: 18px;
          text-transform: uppercase;
        }

        .fp-hero-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(48px, 6vw, 84px);
          font-weight: 300; line-height: 0.9;
          letter-spacing: -0.04em; color: var(--egg);
          margin-bottom: 24px;
        }
        .fp-hero-name em { font-style: italic; color: #c4956a; }

        .fp-hero-role {
          font-size: 11px; font-weight: 400;
          letter-spacing: 0.22em; text-transform: uppercase;
          color: var(--faint); margin-bottom: 28px; padding-bottom: 28px;
          border-bottom: 1px solid rgba(216,208,184,0.2);
        }

        .fp-hero-tagline {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(17px, 1.9vw, 23px);
          font-style: italic; font-weight: 300;
          color: #c4956a; line-height: 1.5; margin-bottom: 24px;
        }

        .fp-hero-blurb {
          font-size: 14px; font-weight: 300;
          color: rgba(243,240,225,0.55); line-height: 1.9;
        }

        /* ── POEM SECTION ── */
        .fp-poem-section {
          max-width: 1200px; margin: 0 auto;
          padding: 100px 64px;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 80px; align-items: center;
          opacity: 0; transform: translateY(40px);
          transition: opacity 0.9s, transform 0.9s;
        }
        .fp-poem-section.vis { opacity: 1; transform: none; }

        .fp-section-label {
          font-size: 10px; font-weight: 500;
          letter-spacing: 0.22em; text-transform: uppercase;
          color: var(--copper); display: flex; align-items: center;
          gap: 12px; margin-bottom: 32px;
        }
        .fp-section-label::before {
          content: ''; width: 32px; height: 1px;
          background: var(--copper); flex-shrink: 0;
        }

        .fp-poem {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(20px, 2.5vw, 32px);
          font-weight: 300; font-style: italic;
          line-height: 1.7; color: var(--forest);
        }
        .fp-poem span { display: block; }
        .fp-poem span.indent { padding-left: 2em; color: var(--saddle); }

        .fp-poem-right-head {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(36px, 4.5vw, 60px);
          font-weight: 300; line-height: 0.92;
          letter-spacing: -0.035em; color: var(--ink); margin-bottom: 28px;
        }
        .fp-poem-right-head em { font-style: italic; color: var(--forest); }

        .fp-poem-right-body {
          font-size: 16px; font-weight: 300;
          color: var(--muted); line-height: 1.9;
        }

        /* ── DIVIDER ── */
        .fp-rule-wrap { max-width: 1200px; margin: 0 auto; padding: 0 64px; }
        .fp-rule { height: 1px; background: var(--rule); }

        /* ── STORY SECTION ── */
        .fp-story { background: var(--cream); border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule); }

        .fp-story-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 100px 64px;
          display: grid; grid-template-columns: 300px 1fr;
          gap: 80px;
          opacity: 0; transform: translateY(40px);
          transition: opacity 0.9s, transform 0.9s;
        }
        .fp-story-inner.vis { opacity: 1; transform: none; }

        .fp-story-left { position: sticky; top: 60px; align-self: start; }

        .fp-story-big-initial {
          font-family: 'Cormorant Garamond', serif;
          font-size: 180px; font-weight: 300;
          line-height: 0.8; color: rgba(45,82,73,0.1);
          user-select: none; margin-bottom: -20px;
        }

        .fp-story-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(30px, 3.2vw, 44px);
          font-weight: 300; line-height: 1.05;
          color: var(--forest); margin-bottom: 20px;
        }
        .fp-story-heading em { font-style: italic; color: var(--saddle); }

        .fp-story-sub {
          font-size: 13px; font-weight: 300;
          color: var(--faint); line-height: 1.8;
        }

        .fp-story-paras p {
          font-size: 17px; font-weight: 300;
          color: var(--muted); line-height: 1.95; margin-bottom: 24px;
        }
        .fp-story-paras p:last-child { margin-bottom: 0; }

        .fp-story-pullquote {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px; font-style: italic;
          color: var(--forest); line-height: 1.55;
          padding: 28px 0 28px 28px;
          border-left: 2px solid var(--copper);
          margin: 36px 0; border-radius: 0;
        }

        /* ── CO-FOUNDER SECTION ── */
        .fp-cofounder {
          background: var(--ink);
          border-top: 1px solid rgba(216,208,184,0.12);
        }

        .fp-cofounder-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 100px 64px;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 80px; align-items: start;
          opacity: 0; transform: translateY(40px);
          transition: opacity 0.9s, transform 0.9s;
        }
        .fp-cofounder-inner.vis { opacity: 1; transform: none; }

        .fp-cofounder-img-wrap {
          position: relative;
          aspect-ratio: 4/5;
          overflow: hidden;
        }

        .fp-cofounder-img-wrap img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: top center;
          display: block;
          filter: grayscale(20%) contrast(1.05);
        }

        .fp-cofounder-img-placeholder {
          width: 100%; height: 100%;
          background: linear-gradient(160deg, #1e2d3a 0%, #1a1816 55%, #1e3530 100%);
          display: flex; align-items: center; justify-content: center;
          position: relative; overflow: hidden;
          aspect-ratio: 4/5;
        }

        .fp-cofounder-img-tag {
          position: absolute; bottom: 28px; left: 28px;
          background: var(--forest); color: var(--egg);
          font-size: 10px; font-weight: 500;
          letter-spacing: 0.18em; text-transform: uppercase;
          padding: 8px 18px;
        }

        .fp-cofounder-corner {
          position: absolute;
          width: 28px; height: 28px;
        }
        .fp-cofounder-tl { top: 20px; left: 20px; border-top: 1.5px solid rgba(45,82,73,.5); border-left: 1.5px solid rgba(45,82,73,.5); }
        .fp-cofounder-tr { top: 20px; right: 20px; border-top: 1.5px solid rgba(45,82,73,.5); border-right: 1.5px solid rgba(45,82,73,.5); }
        .fp-cofounder-bl { bottom: 20px; left: 20px; border-bottom: 1.5px solid rgba(45,82,73,.5); border-left: 1.5px solid rgba(45,82,73,.5); }
        .fp-cofounder-br { bottom: 20px; right: 20px; border-bottom: 1.5px solid rgba(45,82,73,.5); border-right: 1.5px solid rgba(45,82,73,.5); }

        .fp-cf-initials {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(90px, 14vw, 160px);
          font-weight: 300;
          color: rgba(243,240,225,0.05);
          letter-spacing: 0.06em;
          user-select: none;
          line-height: 1;
        }

        .fp-cofounder-right {
          display: flex; flex-direction: column;
          justify-content: center; padding-top: 16px;
        }

        .fp-cf-overline {
          display: inline-flex; align-items: center; gap: 12px;
          font-size: 10px; font-weight: 500;
          letter-spacing: 0.22em; text-transform: uppercase;
          color: var(--forest-light); margin-bottom: 14px;
        }
        .fp-cf-overline::before {
          content: ''; width: 32px; height: 1px;
          background: var(--forest-light); flex-shrink: 0;
        }

        .fp-cf-label {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(14px, 1.6vw, 19px);
          font-weight: 400; letter-spacing: 0.12em;
          color: rgba(45,97,90,0.8);
          margin-bottom: 16px; text-transform: uppercase;
        }

        .fp-cf-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(42px, 5.5vw, 76px);
          font-weight: 300; line-height: 0.9;
          letter-spacing: -0.04em; color: var(--egg);
          margin-bottom: 22px;
        }
        .fp-cf-name em { font-style: italic; color: #6fada3; }

        .fp-cf-role {
          font-size: 11px; font-weight: 400;
          letter-spacing: 0.22em; text-transform: uppercase;
          color: var(--faint); margin-bottom: 28px; padding-bottom: 28px;
          border-bottom: 1px solid rgba(216,208,184,0.15);
        }

        .fp-cf-tagline {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(17px, 1.9vw, 23px);
          font-style: italic; font-weight: 300;
          color: #6fada3; line-height: 1.55; margin-bottom: 24px;
        }

        .fp-cf-blurb {
          font-size: 14px; font-weight: 300;
          color: rgba(243,240,225,0.5); line-height: 1.9;
        }

        /* ── ABHISHEK STORY ── */
        .fp-cf-story {
          background: var(--page);
          border-top: 1px solid var(--rule);
        }

        .fp-cf-story-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 100px 64px;
          display: grid; grid-template-columns: 300px 1fr;
          gap: 80px;
          opacity: 0; transform: translateY(40px);
          transition: opacity 0.9s, transform 0.9s;
        }
        .fp-cf-story-inner.vis { opacity: 1; transform: none; }

        .fp-cf-story-left { position: sticky; top: 60px; align-self: start; }

        .fp-cf-big-initial {
          font-family: 'Cormorant Garamond', serif;
          font-size: 180px; font-weight: 300;
          line-height: 0.8; color: rgba(45,82,73,0.08);
          user-select: none; margin-bottom: -20px;
        }

        .fp-cf-story-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(30px, 3.2vw, 44px);
          font-weight: 300; line-height: 1.05;
          color: var(--forest); margin-bottom: 20px;
        }
        .fp-cf-story-heading em { font-style: italic; color: var(--saddle); }

        .fp-cf-story-sub {
          font-size: 13px; font-weight: 300;
          color: var(--faint); line-height: 1.8;
        }

        .fp-cf-paras p {
          font-size: 17px; font-weight: 300;
          color: var(--muted); line-height: 1.95; margin-bottom: 24px;
        }
        .fp-cf-paras p:last-child { margin-bottom: 0; }

        .fp-cf-pullquote {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px; font-style: italic;
          color: var(--forest); line-height: 1.55;
          padding: 28px 0 28px 28px;
          border-left: 2px solid var(--forest-light);
          margin: 36px 0;
        }

        /* ── PILLARS ── */
        .fp-pillars {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 2px; margin-top: 48px;
          border: 1px solid var(--rule);
        }
        .fp-pillar {
          padding: 28px 24px;
          border-right: 1px solid var(--rule);
        }
        .fp-pillar:last-child { border-right: none; }
        .fp-pillar-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 36px; font-weight: 300;
          color: rgba(45,82,73,0.2); line-height: 1;
          margin-bottom: 10px;
        }
        .fp-pillar-label {
          font-size: 11px; font-weight: 500;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--forest); margin-bottom: 8px;
        }
        .fp-pillar-text {
          font-size: 13px; font-weight: 300;
          color: var(--faint); line-height: 1.75;
        }

        /* ── CONTACT SECTION ── */
        .fp-contact {
          background: var(--cream);
          border-top: 1px solid var(--rule);
          border-bottom: 1px solid var(--rule);
        }

        .fp-contact-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 100px 64px;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 80px; align-items: start;
          opacity: 0; transform: translateY(40px);
          transition: opacity 0.9s, transform 0.9s;
        }
        .fp-contact-inner.vis { opacity: 1; transform: none; }

        .fp-contact-left {}

        .fp-contact-big {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(40px, 5vw, 68px);
          font-weight: 300; line-height: 0.95;
          letter-spacing: -0.03em; color: var(--ink);
          margin-bottom: 28px;
        }
        .fp-contact-big em { font-style: italic; color: var(--forest); }

        .fp-contact-desc {
          font-size: 15px; font-weight: 300;
          color: var(--muted); line-height: 1.9;
          margin-bottom: 40px;
        }

        /* Contact info cards */
        .fp-contact-cards {
          display: flex; flex-direction: column; gap: 12px;
        }

        .fp-contact-card {
          display: flex; align-items: center; gap: 16px;
          padding: 18px 20px;
          background: var(--page);
          border: 1px solid var(--rule);
          border-radius: 2px;
          transition: border-color 0.2s, transform 0.2s;
          text-decoration: none;
        }
        .fp-contact-card:hover {
          border-color: var(--copper);
          transform: translateX(4px);
        }

        .fp-contact-card-icon {
          width: 42px; height: 42px; flex-shrink: 0;
          background: var(--forest);
          display: flex; align-items: center; justify-content: center;
        }

        .fp-contact-card-label {
          font-size: 9px; font-weight: 600;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--faint); margin-bottom: 4px;
        }

        .fp-contact-card-val {
          font-family: 'Cormorant Garamond', serif;
          font-size: 18px; font-weight: 400;
          color: var(--ink); letter-spacing: 0.01em;
        }

        /* Form */
        .fp-form {
          display: flex; flex-direction: column; gap: 16px;
        }

        .fp-form-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(26px, 2.8vw, 36px);
          font-weight: 300; color: var(--ink);
          margin-bottom: 4px; line-height: 1.1;
        }
        .fp-form-title em { font-style: italic; color: var(--forest); }

        .fp-form-sub {
          font-size: 13px; font-weight: 300;
          color: var(--faint); line-height: 1.7;
          margin-bottom: 8px;
        }

        .fp-form-row {
          display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
        }

        .fp-field {
          display: flex; flex-direction: column; gap: 6px;
        }

        .fp-field label {
          font-size: 9px; font-weight: 600;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--faint);
        }

        .fp-field input,
        .fp-field textarea {
          padding: 13px 16px;
          border: 1px solid var(--rule);
          background: var(--page);
          font-family: 'Montserrat', sans-serif;
          font-size: 14px; font-weight: 300;
          color: var(--ink);
          outline: none;
          transition: border-color 0.2s;
          resize: none;
          border-radius: 0;
        }
        .fp-field input:focus,
        .fp-field textarea:focus {
          border-color: var(--forest);
        }
        .fp-field input::placeholder,
        .fp-field textarea::placeholder { color: var(--faint); }

        .fp-submit {
          display: inline-flex; align-items: center; gap: 10px;
          font-size: 11px; font-weight: 500;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--egg); background: var(--forest);
          padding: 16px 32px;
          border: none; cursor: pointer;
          transition: background 0.2s;
          align-self: flex-start;
          font-family: 'Montserrat', sans-serif;
        }
        .fp-submit:hover { background: var(--saddle); }

        .fp-form-success {
          padding: 28px;
          background: rgba(45,82,73,0.07);
          border: 1px solid var(--forest);
          text-align: center;
        }
        .fp-form-success-icon {
          font-size: 32px; margin-bottom: 12px;
        }
        .fp-form-success-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px; font-weight: 300;
          color: var(--forest); margin-bottom: 8px;
        }
        .fp-form-success-sub {
          font-size: 13px; font-weight: 300;
          color: var(--faint); line-height: 1.7;
        }

        /* ── CLOSING ── */
        .fp-closing {
          max-width: 1200px; margin: 0 auto;
          padding: 100px 64px;
          display: grid; grid-template-columns: 1fr 480px;
          gap: 80px; align-items: center;
          opacity: 0; transform: translateY(40px);
          transition: opacity 0.9s, transform 0.9s;
        }
        .fp-closing.vis { opacity: 1; transform: none; }

        .fp-closing-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(36px, 4vw, 56px);
          font-weight: 300; line-height: 1.1;
          letter-spacing: -0.03em; color: var(--ink);
        }
        .fp-closing-text em { font-style: italic; color: var(--forest); }

        .fp-closing-body {
          font-size: 15px; font-weight: 300;
          color: var(--muted); line-height: 1.9; margin-bottom: 32px;
        }

        .fp-cta {
          display: inline-flex; align-items: center; gap: 10px;
          font-size: 12px; font-weight: 400;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--egg); background: var(--forest);
          padding: 14px 28px; text-decoration: none;
          transition: background 0.2s; border: none; cursor: pointer;
        }
        .fp-cta:hover { background: var(--saddle); }

        /* ── FOOTER STRIP ── */
        .fp-footer-strip { background: var(--ink); border-top: 1px solid rgba(216,208,184,0.15); }
        .fp-footer-strip-in {
          max-width: 1200px; margin: 0 auto;
          padding: 32px 64px;
          display: flex; align-items: center;
          justify-content: space-between; gap: 24px;
        }
        .fp-footer-brand {
          font-family: 'Cormorant Garamond', serif;
          font-size: 20px; font-weight: 300;
          color: rgba(243,240,225,0.7); letter-spacing: 0.04em;
        }
        .fp-footer-label { font-size: 11px; color: rgba(243,240,225,0.3); letter-spacing: 0.08em; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .fp-hero { grid-template-columns: 1fr; min-height: auto; }
          .fp-hero-img { min-height: 65vw; }
          .fp-hero-right { padding: 48px 32px; }
          .fp-poem-section { grid-template-columns: 1fr; gap: 48px; padding: 64px 32px; }
          .fp-story-inner { grid-template-columns: 1fr; gap: 40px; padding: 64px 32px; }
          .fp-story-left { position: static; }
          .fp-cofounder-inner { grid-template-columns: 1fr; gap: 48px; padding: 64px 32px; }
          .fp-cf-story-inner { grid-template-columns: 1fr; gap: 40px; padding: 64px 32px; }
          .fp-cf-story-left { position: static; }
          .fp-pillars { grid-template-columns: 1fr; }
          .fp-pillar { border-right: none; border-bottom: 1px solid var(--rule); }
          .fp-pillar:last-child { border-bottom: none; }
          .fp-contact-inner { grid-template-columns: 1fr; gap: 48px; padding: 64px 32px; }
          .fp-closing { grid-template-columns: 1fr; gap: 40px; padding: 64px 32px; }
          .fp-footer-strip-in { flex-direction: column; align-items: flex-start; padding: 28px 32px; gap: 12px; }
          .fp-rule-wrap { padding: 0 32px; }
          .fp-form-row { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .fp-hero-right { padding: 36px 24px; }
          .fp-poem-section, .fp-story-inner, .fp-closing { padding: 48px 24px; }
          .fp-cofounder-inner, .fp-cf-story-inner, .fp-contact-inner { padding: 48px 24px; }
          .fp-rule-wrap { padding: 0 24px; }
        }
      `}</style>

      {/* ══════════ TEAM STYLES ══════════ */}
      <style>{`
        .tp {
          background: #FDFFFC;
          font-family: 'Montserrat', sans-serif;
          color: #1a1714;
          min-height: 100vh;
          overflow-x: clip;
        }

        /* HERO */
        .tp-hero {
          padding: 120px 60px 108px;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 80px; align-items: end;
          border-bottom: 1px solid #e8e2d4;
          opacity: 0;
          /* ✅ No translateY on hero either */
          transition: opacity .9s .12s ease;
        }
        .tp-hero.v { opacity: 1; }

        .tp-eline {
          font-size: 10px; font-weight: 500;
          letter-spacing: .24em; text-transform: uppercase;
          color: #A7703D; display: flex; align-items: center;
          gap: 14px; margin-bottom: 36px;
        }
        .tp-eline::before {
          content: ''; width: 36px; height: 1px;
          background: #A7703D; flex-shrink: 0;
        }
        .tp-h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(44px, 8vw, 116px);
          font-weight: 300; line-height: .87;
          letter-spacing: -.04em; color: #1a1714; margin-bottom: 40px;
        }
        .tp-h1 em { font-style: italic; color: #36615A; }
        .tp-stats { display: flex; gap: 44px; flex-wrap: wrap; }
        .tp-sv {
          font-family: 'Cormorant Garamond', serif;
          font-size: 44px; font-weight: 300;
          color: #1a1714; letter-spacing: -.02em;
          line-height: 1; margin-bottom: 6px;
        }
        .tp-sl {
          font-size: 9px; font-weight: 500;
          letter-spacing: .2em; text-transform: uppercase; color: #c4bdb0;
        }
        .tp-hero-r {
          display: flex; flex-direction: column;
          justify-content: flex-end; gap: 28px;
        }
        .tp-body {
          font-size: 16px; font-weight: 300; line-height: 1.95; color: #9a9088;
        }
        .tp-quote {
          font-family: 'Cormorant Garamond', serif;
          font-size: 21px; font-style: italic; font-weight: 300;
          color: #3a3530; line-height: 1.6;
          padding-left: 24px; border-left: 2px solid #A7703D;
        }

        /* ── STICKY TABS — GPU layer, zero jank ── */
        .tp-tabs-wrap {
          position: sticky; top: 0; z-index: 50;
          background: #FDFFFC;
          border-bottom: 1px solid #e8e2d4;
          /* Force GPU composite layer */
          transform: translateZ(0);
          -webkit-transform: translateZ(0);
          will-change: transform;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .tp-tabs {
          display: flex; padding: 0 60px;
          overflow-x: auto; -webkit-overflow-scrolling: touch;
          scrollbar-width: none; scroll-snap-type: x proximity;
        }
        .tp-tabs::-webkit-scrollbar { display: none; }
        .tp-tab {
          font-size: 10px; font-weight: 500;
          letter-spacing: .2em; text-transform: uppercase;
          color: #c4bdb0; padding: 20px 0; margin-right: 36px;
          border: none; border-bottom: 2px solid transparent;
          margin-bottom: -1px; background: transparent; cursor: pointer;
          transition: color .25s ease, border-color .25s ease;
          display: flex; align-items: center; gap: 9px;
          white-space: nowrap; font-family: 'Montserrat', sans-serif;
          -webkit-tap-highlight-color: transparent;
          scroll-snap-align: start; outline: none; user-select: none;
        }
        .tp-tab:hover { color: #7a7368; }
        .tp-tab.on { color: #1a1714; border-bottom-color: #1a1714; }
        .tp-pip {
          width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0;
          transition: transform .25s ease;
        }
        .tp-tab.on .tp-pip { transform: scale(1.4); }

        /* SECTION HEADER */
        .tp-sec-hd {
          display: grid; grid-template-columns: 200px 1fr;
          border-bottom: 1px solid #e8e2d4;
        }
        .tp-sec-l {
          padding: 72px 0 72px 60px; border-right: 1px solid #e8e2d4;
          display: flex; flex-direction: column; justify-content: space-between;
        }
        .tp-slug {
          font-family: 'Cormorant Garamond', serif;
          font-size: 108px; font-weight: 300;
          line-height: 1; letter-spacing: -.06em; user-select: none;
        }
        .tp-cnt {
          font-size: 9px; font-weight: 500;
          letter-spacing: .2em; text-transform: uppercase;
        }
        .tp-sec-r {
          padding: 72px 60px; display: flex;
          flex-direction: column; justify-content: center; gap: 18px;
        }
        .tp-stag {
          font-size: 10px; font-weight: 500;
          letter-spacing: .22em; text-transform: uppercase;
        }
        .tp-stitle {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(36px, 4.5vw, 64px);
          font-weight: 300; line-height: .93; letter-spacing: -.03em;
        }
        .tp-stitle em { font-style: italic; }
        .tp-sdesc {
          font-size: 15px; font-weight: 300;
          line-height: 1.9; color: #9a9088; max-width: 500px;
        }

        /* TABLET */
        @media (max-width: 1024px) {
          .tp-hero { padding: 80px 40px; gap: 52px; }
          .tp-tabs { padding: 0 40px; }
          .tp-sec-hd { grid-template-columns: 160px 1fr; }
          .tp-sec-l { padding: 56px 0 56px 40px; }
          .tp-sec-r { padding: 56px 40px; }
          .tp-slug { font-size: 80px; }
          .tp-body { font-size: 15px; }
          .tp-quote { font-size: 18px; }
        }

        /* MOBILE */
        @media (max-width: 640px) {
          .tp-hero {
            grid-template-columns: 1fr; padding: 60px 20px 64px;
            gap: 40px; align-items: start;
          }
          .tp-eline { margin-bottom: 24px; }
          .tp-h1 { font-size: clamp(44px, 13vw, 68px); margin-bottom: 32px; }
          .tp-stats { gap: 28px; }
          .tp-sv { font-size: 36px; }
          .tp-body { font-size: 14px; }
          .tp-quote { font-size: 17px; }
          .tp-tabs { padding: 0 20px; }
          .tp-tab { padding: 16px 0; margin-right: 28px; font-size: 9px; }
          .tp-sec-hd { grid-template-columns: 1fr; }
          .tp-sec-l {
            padding: 40px 20px 28px; border-right: none;
            border-bottom: 1px solid #e8e2d4;
            flex-direction: row; align-items: center; gap: 16px;
          }
          .tp-slug { font-size: 48px; line-height: 1; }
          .tp-sec-r { padding: 32px 20px 48px; gap: 14px; }
          .tp-stag { font-size: 9px; }
          .tp-sdesc { font-size: 14px; }
        }

        /* VERY SMALL */
        @media (max-width: 380px) {
          .tp-hero { padding: 48px 16px 52px; }
          .tp-h1 { font-size: 40px; }
          .tp-tabs { padding: 0 16px; }
          .tp-sec-l { padding: 32px 16px 24px; }
          .tp-sec-r { padding: 28px 16px 40px; }
        }
      `}</style>

      <div className="ab-root">

        {/* ══════════ ABOUT: HERO ══════════ */}
        <div className={`ab-hero${mounted ? ' ab-visible' : ''}`}>
          <div className="ab-hero-left">
            <p className="ab-eyebrow">About us</p>
            <h1 className="ab-hero-title">
              We make <em>books</em><br />
              that last.
            </h1>
            <div className="ab-hero-rule" />
          </div>
          <div className="ab-hero-right">
            <p className="ab-hero-body">
              We started with a simple belief — that anyone with a story worth telling deserves a platform worthy of telling it. Not a template. Not a shortcut. A real, beautiful, printed book.
            </p>
            <blockquote className="ab-hero-quote">
              "The world doesn't need more content.<br />
              It needs more books that matter."
            </blockquote>
          </div>
        </div>

        <div className="ab-divider" />

        {/* ══════════ ABOUT: MISSION ══════════ */}
        <div className={`ab-mission${visibleSections.has('1') ? ' ab-visible' : ''}`} data-index="1" ref={addRef(1)}>
          <p className="ab-section-label">Our mission</p>
          <div>
            <h2 className="ab-mission-heading">
              To make independent<br />
              publishing <em>feel like</em><br />
              it always should have.
            </h2>
            <p className="ab-mission-body">
              For too long, the tools to create and distribute beautiful print work were locked behind publishing gatekeepers, expensive agencies, and complicated software. We are dismantling that. Every feature we build, every decision we make, is in service of one goal — putting the power of publishing back into the hands of the people who have something to say.
            </p>
          </div>
        </div>

        <div className="ab-divider" />

        {/* ══════════ ABOUT: VALUES ══════════ */}
        <div className={`ab-values${visibleSections.has('2') ? ' ab-visible' : ''}`} data-index="2" ref={addRef(2)}>
          <div className="ab-values-inner">
            <div className="ab-values-top">
              <p className="ab-section-label-light">What we believe</p>
              <h2 className="ab-values-heading">
                Four principles<br />
                we build <em>everything</em><br />
                around.
              </h2>
            </div>
            <div className="ab-values-grid">
              {values.map((v) => (
                <div key={v.num} className="ab-value-card">
                  <p className="ab-value-num">{v.num}</p>
                  <h3 className="ab-value-title">{v.title}</h3>
                  <p className="ab-value-body">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══════════ ABOUT: STATS ══════════ */}
        <div className={`ab-stats${visibleSections.has('3') ? ' ab-visible' : ''}`} data-index="3" ref={addRef(3)}>
          <div className="ab-stats-inner">
            <div className="ab-stat-cell">
              <span className="ab-stat-num">2M+</span>
              <p className="ab-stat-label">Creators worldwide</p>
            </div>
            <div className="ab-stat-cell">
              <span className="ab-stat-num">50+</span>
              <p className="ab-stat-label">Countries shipped to</p>
            </div>
            <div className="ab-stat-cell">
              <span className="ab-stat-num">98%</span>
              <p className="ab-stat-label">Satisfaction rate</p>
            </div>
          </div>
        </div>

        <div className="ab-divider" />

        {/* ════════════════════════════════════════════
            FOUNDER SECTION
        ════════════════════════════════════════════ */}
        <div className="fp-root">
          {/* ── HERO ── */}
          <section className="fp-hero">
            <div className="fp-hero-img">
              {FOUNDER_IMAGE ? (
                <img src={FOUNDER_IMAGE} alt="Dr. Ashish Sharma" />
              ) : (
                <div className="fp-hero-img-placeholder">
                  <div className="fp-placeholder-dots" />
                  <div className="fp-bracket fp-bracket-tl" />
                  <div className="fp-bracket fp-bracket-tr" />
                  <div className="fp-bracket fp-bracket-bl" />
                  <div className="fp-bracket fp-bracket-br" />
                  <span className="fp-initials-bg">AS</span>
                </div>
              )}
              <div className="fp-hero-img-overlay" />
            </div>

            <div className="fp-hero-right">
              <p className="fp-overline">Fior Legacy Curator</p>
              <p className="fp-founder-name">Dr. Ashish Sharma</p>
              <h2 className="fp-hero-name">
                From
                <br />
                Medicine
                <br />
                to <em>Memory.</em>
              </h2>
              <p className="fp-hero-role">
                Medical Practitioner · Author · Legacy Curator
              </p>
              <p className="fp-hero-tagline">
                "Books are the only technology that has
                <br />
                never needed an upgrade."
              </p>
              <p className="fp-hero-blurb">
                A practitioner who listened differently — and built a company
                around what he heard. Fior Legacy Curator exists because every
                life deserves a book worthy of it.
              </p>
            </div>
          </section>

          {/* ── POEM SECTION ── */}
          <section
            className={`fp-poem-section${fpVisible.has("poem") ? " vis" : ""}`}
            ref={fpRef("poem")}
          >
            <div>
              <p className="fp-section-label">In his words</p>
              <div className="fp-poem">
                {poemLines.map((line, i) => (
                  <span key={i} className={i >= 5 ? "indent" : ""}>
                    {line}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h2 className="fp-poem-right-head">
                People don't just
                <br />
                carry symptoms —<br />
                they carry <em>stories.</em>
              </h2>
              <p className="fp-poem-right-body">
                Twelve years as a medical practitioner taught him to see beyond
                the clinical. In the pauses between consultations, he began
                collecting something medicine had no chart for — the full arc of
                a human life. That realisation became Fior Legacy Curator.
              </p>
            </div>
          </section>

          <div className="fp-rule-wrap">
            <div className="fp-rule" />
          </div>

          {/* ── DR. ASHISH STORY ── */}
          <section className="fp-story">
            <div
              className={`fp-story-inner${fpVisible.has("story") ? " vis" : ""}`}
              ref={fpRef("story")}
            >
              <div className="fp-story-left">
                <div className="fp-story-big-initial">A</div>
                <h2 className="fp-story-heading">
                  The path
                  <br />
                  that <em>changed.</em>
                </h2>
                <p className="fp-story-sub">
                  From healing with medicine to preserving with meaning — Dr.
                  Ashish Sharma's journey across two callings.
                </p>
              </div>
              <div className="fp-story-paras">
                <p className="fp-section-label" style={{ marginBottom: 32 }}>
                  The founder's story
                </p>
                {storyParas.map((para, i) => (
                  <React.Fragment key={i}>
                    {i === 2 && (
                      <blockquote className="fp-story-pullquote">
                        "From writing prescriptions to writing legacies."
                      </blockquote>
                    )}
                    <p>{para}</p>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>

          {/* ── CO-FOUNDER HERO ── */}
          <section className="fp-cofounder">
            <div
              className={`fp-cofounder-inner${fpVisible.has("cf-hero") ? " vis" : ""}`}
              ref={fpRef("cf-hero")}
            >
              <div className="fp-cofounder-img-wrap">
                {COFOUNDER_IMAGE ? (
                  <>
                    <img src={COFOUNDER_IMAGE} alt="Abhishek Sharma" />
                    <div className="fp-cofounder-img-tag">Co-Founder</div>
                  </>
                ) : (
                  <div className="fp-cofounder-img-placeholder">
                    <div
                      className="fp-placeholder-dots"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, rgba(45,82,73,0.25) 1px, transparent 1px)",
                      }}
                    />
                    <div className="fp-cofounder-corner fp-cofounder-tl" />
                    <div className="fp-cofounder-corner fp-cofounder-tr" />
                    <div className="fp-cofounder-corner fp-cofounder-bl" />
                    <div className="fp-cofounder-corner fp-cofounder-br" />
                    <span className="fp-cf-initials">AS</span>
                    <div className="fp-cofounder-img-tag">Co-Founder</div>
                  </div>
                )}
              </div>

              <div className="fp-cofounder-right">
                <p className="fp-cf-overline">Fior Legacy Curator</p>
                <p className="fp-cf-label">Abhishek Sharma</p>
                <h2 className="fp-cf-name">
                  Structure
                  <br />
                  behind every
                  <br />
                  <em>vision.</em>
                </h2>
                <p className="fp-cf-role">
                  Co-Founder & Legacy Curator · Operations & Growth
                </p>
                <p className="fp-cf-tagline">
                  "True success lies not just in achieving goals,
                  <br />
                  but in creating structures that sustain them."
                </p>
                <p className="fp-cf-blurb">
                  The force that transforms ideas into sustainable systems —
                  Abhishek ensures that every vision built at Fior Legacy
                  Curator is matched with the discipline and structure to last
                  across generations.
                </p>
              </div>
            </div>
          </section>

          {/* ── ABHISHEK STORY ── */}
          <section className="fp-cf-story">
            <div
              className={`fp-cf-story-inner${fpVisible.has("cf-story") ? " vis" : ""}`}
              ref={fpRef("cf-story")}
            >
              <div className="fp-cf-story-left">
                <div className="fp-cf-big-initial">A</div>
                <h2 className="fp-cf-story-heading">
                  Vision meets
                  <br />
                  <em>structure.</em>
                </h2>
                <p className="fp-cf-story-sub">
                  Behind every enduring vision is someone who ensures it is
                  built with clarity, discipline, and purpose.
                </p>
              </div>

              <div className="fp-cf-paras">
                <p className="fp-section-label" style={{ marginBottom: 32 }}>
                  The co-founder's story
                </p>

                {abhishekParas.map((para, i) => (
                  <React.Fragment key={i}>
                    {i === 2 && (
                      <blockquote className="fp-cf-pullquote">
                        "Build systems that allow leaders to focus on what they
                        do best — while the foundation remains strong and
                        growth-ready."
                      </blockquote>
                    )}
                    <p>{para}</p>
                  </React.Fragment>
                ))}

                <div className="fp-pillars">
                  <div className="fp-pillar">
                    <div className="fp-pillar-num">01</div>
                    <div className="fp-pillar-label">Strategic Thinking</div>
                    <p className="fp-pillar-text">
                      Translating vision into actionable, scalable systems that
                      endure.
                    </p>
                  </div>
                  <div className="fp-pillar">
                    <div className="fp-pillar-num">02</div>
                    <div className="fp-pillar-label">Operational Clarity</div>
                    <p className="fp-pillar-text">
                      Creating efficient workflows so complexity never obscures
                      purpose.
                    </p>
                  </div>
                  <div className="fp-pillar">
                    <div className="fp-pillar-num">03</div>
                    <div className="fp-pillar-label">Generational Impact</div>
                    <p className="fp-pillar-text">
                      Ensuring every legacy is structured to sustain and grow
                      across time.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── FOUNDER CLOSING ── */}
          <section
            className={`fp-closing${fpVisible.has("closing") ? " vis" : ""}`}
            ref={fpRef("closing")}
          >
            <div className="fp-closing-text">
              Because while health
              <br />
              sustains life, it is <em>stories</em>
              <br />
              that give it depth.
            </div>
            <div>
              <p className="fp-closing-body">
                Fior Legacy Curator works with individuals, families, and
                founders to shape their journeys into something lasting — books
                that can be held, shared, and passed on across generations.
                Every life deserves to be remembered with the depth it lived.
              </p>
              <a href="/contacts" className="fp-cta">
                Start your legacy
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </section>
        </div>

        {/* ════════════════════════════════════════════
            TEAM SECTION
        ════════════════════════════════════════════ */}
        <div className="tp">

          {/* HERO */}
          <section className={`tp-hero${tpHeroVis ? ' v' : ''}`}>
            <div>
              <p className="tp-eline">The people</p>
              <h2 className="tp-h1">
                Behind every<br />
                <em>great book</em><br />
                is a team.
              </h2>
            </div>
            <div className="tp-hero-r">
              <p className="tp-body">
                Behind every book we help create, there is a team of people who genuinely care — about words, about craft, about the creator holding a finished copy in their hands for the first time.
              </p>
              <blockquote className="tp-quote">
                "We hire people who care about publishing more than they care about their job titles."
              </blockquote>
            </div>
          </section>

          {/* STICKY TABS */}
          <div className="tp-tabs-wrap">
            <div className="tp-tabs">
              {teams.map(t => (
                <button
                  key={t.id}
                  className={`tp-tab${activeTab === t.id ? ' on' : ''}`}
                  onClick={() => handleTabClick(t)}
                >
                  <div className="tp-pip" style={{ background: t.color }} />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* TEAMS */}
          {teams.map((team, ti) => {
            return (
              <div key={team.id} id={team.id}>
                {ti > 0 && <div style={{ height: 1, background: '#f0ebe0' }} />}

                <div className="tp-sec-hd">
                  <div className="tp-sec-l">
                    <div className="tp-slug" style={{ color: team.colorPale }}>{team.slug}</div>
                    <div>
                      <div style={{ width: 24, height: 1, background: team.color, marginBottom: 8 }} />
                      <p className="tp-cnt" style={{ color: team.color }}>{team.members.length} members</p>
                    </div>
                  </div>
                  <div className="tp-sec-r">
                    <p className="tp-stag" style={{ color: team.color }}>{team.tagline}</p>
                    <h2 className="tp-stitle" style={{ color: team.color }}>
                      {team.label.split(' ').slice(0, -1).join(' ')}{team.label.split(' ').length > 1 ? ' ' : ''}
                      <em>{team.label.split(' ').slice(-1)[0]}</em>
                    </h2>
                    <p className="tp-sdesc">{team.description}</p>
                  </div>
                </div>

                {team.members.map((m, mi) => {
                  const rev = globalIdx % 2 === 1;
                  const ci = mi;
                  globalIdx++;
                  return (
                    <MemberCard
                      key={m.initials + mi}
                      member={m}
                      color={team.color}
                      colorPale={team.colorPale}
                      reverse={rev}
                      cardIdx={ci}
                    />
                  );
                })}
              </div>
            );
          })}

        </div>

        <div className="ab-divider" />

        {/* ══════════ ABOUT: CLOSING ══════════ */}
        <div className={`ab-closing${visibleSections.has('4') ? ' ab-visible' : ''}`} data-index="4" ref={addRef(4)}>
          <h2 className="ab-closing-title">
            Ready to make<br />
            <em>your</em> book?
          </h2>
          <p className="ab-closing-sub">
            Join over two million creators who have already discovered what it feels like to hold your own work in your hands.
          </p>
          <div className="ab-cta-row">
            <a href="/contacts" className="ab-btn-primary">
              Start creating
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>

      </div>
    </>
  );
}