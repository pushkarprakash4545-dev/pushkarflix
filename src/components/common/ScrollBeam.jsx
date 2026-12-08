import { motion, useScroll, useSpring } from "framer-motion";
import "./ScrollBeam.css";

function ScrollBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return <motion.div className="scroll-diamond-beam" style={{ scaleX }} aria-hidden="true" />;
}

export default ScrollBeam;
