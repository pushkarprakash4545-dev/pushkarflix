import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import "./Tilt3DCard.css";

function Tilt3DCard({
  children,
  className = "",
  maxTilt = 9,
  onClick,
  as = "div",
  ariaLabel,
}) {
  const cardRef = useRef(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useSpring(useMotionValue(0), { stiffness: 220, damping: 26 });

  const glareBackground = useMotionTemplate`radial-gradient(circle 300px at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.18), rgba(203, 213, 225, 0.08) 45%, transparent 72%)`;

  const handlePointerMove = (event) => {
    const element = cardRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * (maxTilt * 2));
    rotateY.set((px - 0.5) * (maxTilt * 2));
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  const MotionTag = as === "article" ? motion.article : motion.div;

  return (
    <div className="tilt3d-perspective">
      <MotionTag
        ref={cardRef}
        className={`tilt3d-card ${className}`.trim()}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        <motion.div
          className="tilt3d-glare"
          style={{
            background: glareBackground,
            opacity: glareOpacity,
          }}
          aria-hidden="true"
        />
        <div className="tilt3d-inner">{children}</div>
      </MotionTag>
    </div>
  );
}

export default Tilt3DCard;
