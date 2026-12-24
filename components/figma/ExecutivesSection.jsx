'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EXECUTIVES } from '@/lib/site';

const COUNT = EXECUTIVES.length;
const wrap = (n) => ((n % COUNT) + COUNT) % COUNT;

// The largest size a card reaches; everything else is scaled down from it.
const DESKTOP = { width: 300, height: 412, gap: 150, arcDepth: 230, lift: 105, baseline: 316 };
const MOBILE = { width: 220, height: 302, gap: 112, arcDepth: 165, lift: 80, baseline: 236 };

export default function ExecutivesSection() {
  const stageRef = useRef(null);
  const cardsRef = useRef([]);
  const shadesRef = useRef([]);
  // Positions are measured in slides: 0 is the first person, 1 the second, and so on.
  const position = useRef(0);
  const target = useRef(0);
  const frame = useRef(0);
  const layout = useRef(() => {});
  const [active, setActive] = useState(0);

  const animate = useCallback(() => {
    if (frame.current) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let last = performance.now();
    const step = (now) => {
      const elapsed = Math.min(now - last, 50);
      last = now;
      const distance = target.current - position.current;
      if (still || Math.abs(distance) < 0.0005) {
        position.current = target.current;
        frame.current = 0;
      } else {
        // Same easing speed on 60Hz and 120Hz screens
        position.current += distance * (1 - Math.exp(-elapsed / 170));
        frame.current = requestAnimationFrame(step);
      }
      layout.current();
      setActive(wrap(Math.round(position.current)));
    };
    frame.current = requestAnimationFrame(step);
  }, []);

  const goBy = useCallback(
    (steps) => {
      target.current = Math.round(target.current) + steps;
      animate();
    },
    [animate]
  );

  const goTo = (index) => {
    let steps = wrap(index - Math.round(target.current));
    if (steps > COUNT / 2) steps -= COUNT; // take the shorter way round
    goBy(steps);
  };

  useEffect(() => {
    const stage = stageRef.current;
    let size = DESKTOP;

    layout.current = () => {
      // The arc runs edge to edge, and spreads out with the screen up to a limit
      const half = Math.min(stage.clientWidth / 2, 820);
      const centre = stage.clientWidth / 2;
      const gap = size === DESKTOP ? Math.max(size.gap, half * 0.235) : size.gap;
      cardsRef.current.forEach((card, i) => {
        let offset = wrap(i - position.current);
        if (offset > COUNT / 2) offset -= COUNT;

        const x = offset * gap;
        const spread = Math.min(Math.abs(x) / half, 1.3);
        const scale = Math.max(1 - spread * 0.8, 0.25);
        const drop = (1 - Math.cos(Math.min(spread, 1) * Math.PI)) * 0.5 * size.arcDepth;
        const lift = Math.max(1 - spread * 2, 0) * size.lift;
        const y = size.baseline + drop - lift - size.height / 2;
        const away = Math.abs(offset);

        card.style.transform = `translate3d(${centre + x - size.width / 2}px, ${y}px, 0) scale(${scale})`;
        card.style.zIndex = Math.round((1.3 - spread) * 100);
        // Fade at the far ends, where a card crosses from one side to the other
        card.style.opacity = Math.min(1, Math.max(0, (COUNT / 2 - away) * 2.5));
        shadesRef.current[i].style.opacity = Math.min(away * 0.4, 0.6);
      });
    };

    const measure = () => {
      size = stage.clientWidth < 768 ? MOBILE : DESKTOP;
      cardsRef.current.forEach((card) => {
        card.style.width = `${size.width}px`;
        card.style.height = `${size.height}px`;
      });
      layout.current();
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(stage);

    let drag = null;
    const onDown = (e) => {
      if (e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, start: target.current, moved: false };
    };
    const onMove = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = drag.x - e.clientX;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
        stage.setPointerCapture(e.pointerId);
      }
      if (drag.moved) {
        target.current = drag.start + dx / size.gap;
        animate();
      }
    };
    const onUp = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.moved) {
        const travelled = target.current - drag.start;
        // A short flick still moves one person along
        const settled = Math.round(target.current);
        target.current =
          settled === drag.start && Math.abs(travelled) > 0.15 ? drag.start + Math.sign(travelled) : settled;
        animate();
      }
      drag = null;
    };

    // Vertical scrolling belongs to the page; only sideways scrolling moves the slides
    let wheelTimer;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      target.current += e.deltaX / 300;
      animate();
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => {
        target.current = Math.round(target.current);
        animate();
      }, 140);
    };

    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);
    stage.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      resize.disconnect();
      clearTimeout(wheelTimer);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
      stage.removeEventListener('wheel', onWheel);
    };
  }, [animate]);

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    goBy(e.key === 'ArrowRight' ? 1 : -1);
  };

  const person = EXECUTIVES[active];
  const arrow =
    'border border-white/25 p-3 md:p-4 transition-colors duration-300 hover:border-white hover:bg-white hover:text-ghie-navy';

  return (
    <section id="executives" className="section overflow-hidden bg-ghie-navy lg:pb-24 lg:pt-20 text-white" onKeyDown={onKeyDown}>
      <div className="container-page">
        <div className="flex items-end justify-between gap-6">
          <h2 className="section-title">The executives</h2>
          <div className="flex gap-3">
            <button type="button" onClick={() => goBy(-1)} aria-label="Previous executive" className={arrow}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => goBy(1)} aria-label="Next executive" className={arrow}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative isolate mt-10 h-[520px] cursor-grab touch-pan-y select-none active:cursor-grabbing md:mt-12 md:h-[610px]"
      >
        {EXECUTIVES.map((exec, i) => (
          <button
            key={exec.image}
            type="button"
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            onClick={() => goTo(i)}
            tabIndex={-1}
            aria-label={`Show ${exec.name || exec.role}`}
            className="absolute left-0 top-0 cursor-[inherit] overflow-hidden bg-slate-800 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] will-change-transform"
            style={{ width: DESKTOP.width, height: DESKTOP.height }}
          >
            <Image src={exec.image} alt="" fill sizes="(max-width: 768px) 240px, 300px" draggable={false} className="object-cover" />
            <span
              ref={(el) => {
                shadesRef.current[i] = el;
              }}
              className="absolute inset-0 bg-ghie-navy opacity-0"
            />
          </button>
        ))}

        <div aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-0 z-[150] text-center md:bottom-6">
          <div key={active} className="name-fade">
            <h3 className="headline text-[1.375rem] tracking-[-0.02em] md:text-2xl">{person.name || person.role}</h3>
            {person.name && <p className="mt-1 text-lg text-slate-300">{person.role}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
