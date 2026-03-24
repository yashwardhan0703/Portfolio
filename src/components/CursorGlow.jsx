import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth > 768);
    };

    checkDesktop();
    window.addEventListener("resize", checkDesktop);

    const move = (e) => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY });
        rafRef.current = null;
      });
    };

    if (window.innerWidth > 768) {
      window.addEventListener("mousemove", move);
    }

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("resize", checkDesktop);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!isDesktop) return null;

  return (
    <>
      {/* Blue Glow */}
      <motion.div
        animate={{ x: pos.x - 100, y: pos.y - 100 }}
        transition={{ type: "spring", stiffness: 50, damping: 20, mass: 1 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] w-[200px] h-[200px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.15),transparent_60%)] blur-3xl"
      />
      {/* Purple Glow - offset */}
      <motion.div
        animate={{ x: pos.x - 80, y: pos.y - 80 }}
        transition={{ type: "spring", stiffness: 40, damping: 18, mass: 1 }}
        className="pointer-events-none fixed top-0 left-0 z-[9998] w-[160px] h-[160px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.1),transparent_60%)] blur-3xl"
      />
    </>
  );
}
