'use client';

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import GradientText from './GradientText';
import PillNav, { type PillNavItem } from './PillNav';

const NAV_ITEMS: PillNavItem[] = [
  { label: 'Home', href: '#main' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const SECTION_IDS = ['about', 'work', 'experience', 'skills', 'contact'];
const NAME_COLORS = ['#E85A4F', '#E9807A', '#8E8D8A', '#E85A4F'];

export default function Header() {
  const [activeHref, setActiveHref] = useState('#main');
  const lockUntilRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const computeActive = () => {
      if (Date.now() < lockUntilRef.current) return;

      const scrollY = window.scrollY;
      const viewH = window.innerHeight;
      const docH = document.documentElement.scrollHeight;

      if (scrollY < 120) {
        setActiveHref('#main');
        return;
      }

      // Snap to Contact whenever the user reaches the bottom of the page
      if (scrollY + viewH >= docH - 40) {
        setActiveHref('#contact');
        return;
      }

      const probe = viewH * 0.32;
      let current = '#main';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    const releaseLock = () => {
      lockUntilRef.current = 0;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    computeActive();
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        computeActive();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', computeActive, { passive: true });
    window.addEventListener('wheel', releaseLock, { passive: true });
    window.addEventListener('touchstart', releaseLock, { passive: true });
    window.addEventListener('scrollend', releaseLock, { passive: true });

    return () => {
      releaseLock();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', computeActive);
      window.removeEventListener('wheel', releaseLock);
      window.removeEventListener('touchstart', releaseLock);
      window.removeEventListener('scrollend', releaseLock);
    };
  }, []);

  const scrollToHref = (href: string, event?: ReactMouseEvent<HTMLElement>) => {
    if (!href.startsWith('#')) return;
    event?.preventDefault();

    setActiveHref(href);
    // Lock scroll-spy until smooth scroll ends (released early on scrollend/wheel/touch)
    lockUntilRef.current = Date.now() + 2000;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      lockUntilRef.current = 0;
      timerRef.current = null;
    }, 2000);

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth';

    if (href === '#main') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target = document.getElementById(href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <a
          href="#main"
          onClick={(e) => scrollToHref('#main', e)}
          className="hidden shrink-0 font-display text-2xl font-semibold tracking-tight sm:inline-flex"
        >
          <GradientText
            colors={NAME_COLORS}
            animationSpeed={8}
            variant="linear"
            glow={0}
          >
            Charchit Suthar
          </GradientText>
        </a>

        <div className="flex min-w-0 flex-1 justify-end">
          <PillNav
            logo={
              <span className="font-display text-xs font-bold tracking-tight sm:hidden">
                <GradientText
                  colors={NAME_COLORS}
                  animationSpeed={8}
                  variant="linear"
                  glow={0}
                >
                  CS
                </GradientText>
              </span>
            }
            logoAlt="Charchit Suthar"
            logoHref="#main"
            items={NAV_ITEMS}
            activeHref={activeHref}
            onItemClick={(item, _idx, event) => {
              if (item.href) scrollToHref(item.href, event);
            }}
            theme="light"
            highlightColor="#E85A4F"
            highlightTextColor="#FAF9F5"
            textColor="#2B2A27"
            itemStyle="plain"
            hoverEffect="glide"
            indicator="dot"
            layout="split"
            surface="none"
            size="md"
            bounce={0.3}
            stretch={0.5}
            collapse="auto"
            intro
            ariaLabel="Primary"
            className="sm:[&>span:first-of-type]:hidden [&>div[id]]:border [&>div[id]]:border-line [&>div[id]]:bg-bg/95 [&>div[id]]:backdrop-blur-md"
          />
        </div>
      </div>
    </header>
  );
}
