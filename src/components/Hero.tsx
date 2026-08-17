import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import TerminalWindow from './TerminalWindow';
import { Button } from '@/components/ui/button';
import faceSentinelImg from '@/assets/hero/facesentinel.svg';
import harbingerImg from '@/assets/hero/harbinger.svg';
import liveGraphImg from '@/assets/hero/live-graph.svg';
import footballImg from '@/assets/hero/football-analytics.svg';

const PROJECTS = [
  {
    id: 'facesentinel',
    name: 'FaceSentinel',
    tag: 'Biometric Auth Pipeline',
    description:
      'Kafka-native face verification enforcing a sub-350ms SLA under concurrent load, with HMAC-signed audit trails and KEDA-autoscaled Kubernetes deployment.',
    src: faceSentinelImg,
    dot: '#C0623F',
    href: 'https://github.com/TemiKayode/FaceSentinel',
  },
  {
    id: 'harbinger',
    name: 'Harbinger',
    tag: 'OSS Supply Chain Intelligence',
    description:
      'Real-time monitoring across 6 package registries — Kafka to Neo4j to Flink anomaly detection, holding CI/CD in under 15 minutes.',
    src: harbingerImg,
    dot: '#3E7A5D',
    href: 'https://github.com/TemiKayode/harbinger',
  },
  {
    id: 'live-graph',
    name: 'Live System Intelligence Graph',
    tag: 'Production CI/CD Tooling',
    description:
      'Maps execution traces to source in real time, generating signed Change Impact Certificates in under 60 seconds on every pull request.',
    src: liveGraphImg,
    dot: '#4C4FB0',
    href: 'https://github.com/TemiKayode/live-system-intelligence-graph',
  },
  {
    id: 'football-analytics',
    name: 'Global Football Scouting',
    tag: 'ML Analytics Platform',
    description:
      'Streamlit scouting platform ranking 20,000+ players across 36 leagues with per-90 statistics and ML-driven transfer recommendations.',
    src: footballImg,
    dot: '#2F6690',
    href: 'https://github.com/TemiKayode/Global-Football-Scouting-Analytics-Platform',
  },
] as const;

const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';

const BOOT_SCRIPT = [
  { cmd: true, text: 'whoami' },
  { cmd: false, text: 'temitayo_kayode — python production engineer, 5+ yrs' },
  { cmd: true, text: './init --modules=backend,ml,security,infra' },
  { cmd: false, text: '[ok] kafka   [ok] kubernetes   [ok] ml-pipelines   [ok] observability' },
  { cmd: true, text: './run portfolio.sh' },
] as const;

const FULL_SCRIPT = BOOT_SCRIPT.map((l) => (l.cmd ? `$ ${l.text}` : l.text)).join('\n');

const useBootSequence = () => {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  const reducedMotion = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (reducedMotion.current) {
      setTyped(FULL_SCRIPT);
      setDone(true);
      return;
    }
    let i = 0;
    const interval = window.setInterval(() => {
      i += 1;
      setTyped(FULL_SCRIPT.slice(0, i));
      if (i >= FULL_SCRIPT.length) {
        window.clearInterval(interval);
        setDone(true);
      }
    }, 16);
    return () => window.clearInterval(interval);
  }, []);

  return { typed, done };
};

type Role = 'center' | 'left' | 'right' | 'back';

const Hero = () => {
  const { typed, done } = useBootSequence();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    PROJECTS.forEach((p) => {
      const img = new Image();
      img.src = p.src;
    });
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navigate = useCallback(
    (direction: 'next' | 'prev') => {
      if (isAnimating) return;
      setIsAnimating(true);
      setActiveIndex((prev) =>
        direction === 'next' ? (prev + 1) % 4 : (prev + 3) % 4
      );
      window.setTimeout(() => setIsAnimating(false), 650);
    },
    [isAnimating]
  );

  const roleFor = (index: number): Role => {
    if (index === activeIndex) return 'center';
    if (index === (activeIndex + 3) % 4) return 'left';
    if (index === (activeIndex + 1) % 4) return 'right';
    return 'back';
  };

  const roleStyle = (role: Role): React.CSSProperties => {
    switch (role) {
      case 'center':
        return {
          left: '50%',
          bottom: isMobile ? '20%' : 0,
          height: isMobile ? '62%' : '94%',
          transform: `translateX(-50%) scale(${isMobile ? 1.1 : 1.32})`,
          filter: 'blur(0px)',
          opacity: 1,
          zIndex: 20,
        };
      case 'left':
        return {
          left: isMobile ? '18%' : '26%',
          bottom: isMobile ? '30%' : '10%',
          height: isMobile ? '17%' : '30%',
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(2px)',
          opacity: 0.75,
          zIndex: 10,
        };
      case 'right':
        return {
          left: isMobile ? '82%' : '74%',
          bottom: isMobile ? '30%' : '10%',
          height: isMobile ? '17%' : '30%',
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(2px)',
          opacity: 0.75,
          zIndex: 10,
        };
      case 'back':
      default:
        return {
          left: '50%',
          bottom: isMobile ? '30%' : '10%',
          height: isMobile ? '14%' : '24%',
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(4px)',
          opacity: 0.5,
          zIndex: 5,
        };
    }
  };

  const active = PROJECTS[activeIndex];

  return (
    <section className="relative w-full overflow-hidden bg-background pt-28 pb-16 sm:pt-36 sm:pb-24 min-h-screen flex items-center">
      <div className="absolute inset-0 pointer-events-none scanlines" style={{ zIndex: 1 }} />
      <div className="absolute inset-0 pointer-events-none grain-overlay opacity-60" style={{ zIndex: 1 }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 items-center">
          {/* Left: boot sequence + intro */}
          <div>
            <pre
              className="font-mono text-xs sm:text-sm text-primary/90 leading-relaxed mb-8 min-h-[110px] sm:min-h-[130px] whitespace-pre-wrap break-words"
              aria-hidden="true"
            >
              {typed}
              {!done && <span className="cursor-caret" />}
            </pre>

            <div className="animate-fade-in" style={{ animationDelay: '150ms', animationFillMode: 'backwards' }}>
              <p className="section-eyebrow">
                <span className="text-muted-foreground">~/</span>Python Production Engineer
              </p>
              <h1 className="font-mono font-extrabold uppercase tracking-tight text-foreground mb-5" style={{ fontSize: 'clamp(2.25rem, 6vw, 4rem)', lineHeight: 1.05 }}>
                Temitayo<br />Kayode<span className="text-primary">_</span>
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-lg mb-8">
                Building event-driven, real-time distributed systems — Kafka pipelines,
                Kubernetes deployments, and production ML platforms that hold under real load.
              </p>

              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="font-mono">
                  <a href="#projects">./view-projects</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="font-mono">
                  <a href="#contact">./get-in-touch</a>
                </Button>
              </div>
            </div>
          </div>

          {/* Right: project carousel inside terminal chrome */}
          <div className="animate-fade-in" style={{ animationDelay: '300ms', animationFillMode: 'backwards' }}>
            <TerminalWindow title="~/projects/featured — ls -la" className="shadow-2xl shadow-black/20">
              <div className="relative h-[300px] sm:h-[420px] overflow-hidden bg-background/60">
                {PROJECTS.map((project, index) => {
                  const role = roleFor(index);
                  const style = roleStyle(role);
                  return (
                    <div
                      key={project.id}
                      style={{
                        position: 'absolute',
                        aspectRatio: '0.6 / 1',
                        transition: `transform 650ms ${EASE}, filter 650ms ${EASE}, opacity 650ms ${EASE}, left 650ms ${EASE}`,
                        willChange: 'transform, filter, opacity',
                        ...style,
                      }}
                    >
                      <img
                        src={project.src}
                        alt={project.name}
                        draggable={false}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          objectPosition: 'bottom center',
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-border p-4 sm:p-5">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: active.dot }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-sm text-foreground font-semibold truncate">
                        {active.name}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-muted-foreground">// {active.tag}</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => navigate('prev')}
                      aria-label="Previous project"
                      className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                    >
                      <ArrowLeft size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('next')}
                      aria-label="Next project"
                      className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                <p className="hidden sm:block text-muted-foreground text-sm leading-relaxed mb-4">
                  {active.description}
                </p>

                <a
                  href={active.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-sm text-primary hover:underline"
                >
                  $ open {active.href.replace('https://github.com/TemiKayode/', '')}
                  <ExternalLink size={13} />
                </a>
              </div>
            </TerminalWindow>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
