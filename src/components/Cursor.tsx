import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    let rx = window.innerWidth / 2, ry = window.innerHeight / 2;
    let dx = rx, dy = ry;

    const onMove = (e: MouseEvent) => {
      dx = e.clientX; dy = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${dx}px, ${dy}px)`;
      const t = e.target as HTMLElement;
      setHovering(!!t.closest('a, button, [data-magnetic], input, textarea, select'));
    };

    const raf = () => {
      rx += (dx - rx) * 0.18;
      ry += (dy - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(raf);
    };

    window.addEventListener('mousemove', onMove);
    const id = requestAnimationFrame(raf);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(id);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dot}
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{ marginLeft: -4, marginTop: -4 }}
      >
        <div className="w-2 h-2 rounded-full bg-lime" />
      </div>
      <div
        ref={ring}
        className="fixed top-0 left-0 z-[9999] pointer-events-none transition-[width,height,opacity] duration-300"
        style={{ marginLeft: hovering ? -28 : -18, marginTop: hovering ? -28 : -18 }}
      >
        <div
          className="rounded-full border transition-all duration-300"
          style={{
            width: hovering ? 56 : 36,
            height: hovering ? 56 : 36,
            borderColor: hovering ? '#A4C639' : 'rgba(250,248,246,0.5)',
            background: hovering ? 'rgba(164,198,57,0.08)' : 'transparent',
          }}
        />
      </div>
    </>
  );
}
