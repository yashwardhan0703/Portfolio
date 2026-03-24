import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth > 768);
    };
    
    checkDesktop();
    window.addEventListener("resize", checkDesktop);

    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    if (window.innerWidth > 768) {
      window.addEventListener("mousemove", move);
    }

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("resize", checkDesktop);
    };
  }, []);

  if (!isDesktop) return null;

  return (
    <>
      {/* Orange Glow */}
      <motion.div
        animate={{ x: pos.x - 100, y: pos.y - 100 }}
        transition={{ type: "spring", stiffness: 100, damping: 25 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] w-[200px] h-[200px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.2),transparent_60%)] blur-2xl"
      />
      {/* Teal Glow - offset */}
      <motion.div
        animate={{ x: pos.x - 80, y: pos.y - 80 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
        className="pointer-events-none fixed top-0 left-0 z-[9998] w-[160px] h-[160px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.15),transparent_60%)] blur-2xl"
      />
    </>
  );
}
