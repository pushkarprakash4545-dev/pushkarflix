import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "./DiamondCursor.css";

function DiamondCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [touchActive, setTouchActive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const haloX = useSpring(cursorX, { stiffness: 360, damping: 28, mass: 0.35 });
  const haloY = useSpring(cursorY, { stiffness: 360, damping: 28, mass: 0.35 });

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(hover: none), (pointer: coarse)");
    if (reducedMotion.matches || coarsePointer.matches) {
      return undefined;
    }

    const interactiveSelector =
      'a, button, input, textarea, select, label, [role="button"], .tilt3d-card';

    const handleMouseMove = (event) => {
      setTouchActive(false);
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);
      document.body.classList.add("has-diamond-cursor");

      const target = event.target;
      const isInteractive =
        target instanceof Element && Boolean(target.closest(interactiveSelector));
      setHovering(isInteractive);
    };

    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);

    const handleMouseLeave = () => {
      setVisible(false);
      document.body.classList.remove("has-diamond-cursor");
    };

    const handleTouchStart = () => {
      setTouchActive(true);
      setVisible(false);
      document.body.classList.remove("has-diamond-cursor");
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.body.classList.remove("has-diamond-cursor");
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  if (touchActive) return null;

  const stateClass = `${visible ? "is-visible" : ""} ${
    hovering ? "is-hover" : ""
  } ${pressed ? "is-pressed" : ""}`.trim();

  return (
    <div className={`diamond-cursor-layer ${stateClass}`} aria-hidden="true">
      {/* Spring-trailing planetary orbit + tilted Saturn ring + orbiting moon */}
      <motion.div
        className="diamond-follower-anchor"
        style={{ x: haloX, y: haloY }}
      >
        <span className="planet-orbit-ring">
          <span className="planet-moon-dot" />
        </span>
        <span className="planet-saturn-ring" />
      </motion.div>

      {/* Instant shaded monochrome planet core */}
      <motion.div
        className="diamond-core-anchor"
        style={{ x: cursorX, y: cursorY }}
      >
        <span className="planet-core-sphere" />
      </motion.div>
    </div>
  );
}

export default DiamondCursor;
