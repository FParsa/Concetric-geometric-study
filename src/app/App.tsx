import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export default function App() {
  const [time, setTime] = useState(0);
  // Respect the OS "reduce motion" setting: render a still frame instead of animating.
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setTime((t) => t + 0.016);
    }, 16);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  // Concentric circular motion with symmetry
  const getRhythmicMotion = (index: number, total: number) => {
    const phase = (index / total) * Math.PI * 2;
    const beat = time * 1.0;

    // Perfect concentric circles - all on same radius, rotating together
    const baseRadius = 200;
    const breathe = Math.sin(beat * 0.5) * 50; // Synchronized breathing in/out
    const radius = baseRadius + breathe;

    // All rotate together with phase offset for spacing
    const angle = phase + beat * 0.8;

    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    // Synchronized rotation - all turn together
    const rotation = beat * 20 + phase * (360 / total);

    // Unified breathing scale - all pulse together
    const scale = 0.6 + Math.sin(beat * 0.6) * 0.15;

    // Wave of opacity around the circle
    const opacity = 0.5 + Math.sin(beat * 1.2 + phase) * 0.25;

    return { x, y, rotation, scale, opacity };
  };

  const rectangles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    motion: getRhythmicMotion(i, 15),
  }));

  return (
    <div className="border-2 border-[#454545] border-solid relative size-full overflow-hidden flex items-center justify-center" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 1839 1038\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(156.7 84.85 -150.33 277.62 0.000086816 15.5)\\'><stop stop-color=\\'rgba(49,0,148,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(37,0,111,1)\\' offset=\\'0.25\\'/><stop stop-color=\\'rgba(25,0,74,1)\\' offset=\\'0.5\\'/><stop stop-color=\\'rgba(12,0,37,1)\\' offset=\\'0.75\\'/><stop stop-color=\\'rgba(6,0,19,1)\\' offset=\\'0.875\\'/><stop stop-color=\\'rgba(3,0,9,1)\\' offset=\\'0.9375\\'/><stop stop-color=\\'rgba(0,0,0,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>')" }}>

      <div className="relative size-[2400px]">
        {rectangles.map((rect) => (
          <motion.div
            key={rect.id}
            className="absolute inset-0 flex items-center justify-center mix-blend-plus-lighter"
            style={{
              x: rect.motion.x,
              y: rect.motion.y,
              rotate: rect.motion.rotation,
              scale: rect.motion.scale,
              opacity: rect.motion.opacity,
            }}
          >
            <div className="bg-gradient-to-r border-[#4f52e8] border-[2.417px] border-solid from-[rgba(0,136,255,0.6)] relative rounded-[32.221px] size-[1400px] to-[rgba(17,0,255,0.3)] via-[49.038%] via-[rgba(53,56,205,0.3)]" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
