import { motion } from "framer-motion";
import "./Gyroscope3D.css";

function Gyroscope3D({ pointerX = 0, pointerY = 0 }) {
  return (
    <div className="gyro-stage" aria-hidden="true">
      <div className="gyro-halo" />

      <motion.div
        className="gyro-assembly"
        animate={{
          rotateX: pointerY * -14,
          rotateY: pointerX * 18,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
      >
        {/* Outer Obsidian & Crystal Rim */}
        <div className="gyro-ring ring-obsidian-outer" />

        {/* Prismatic Diamond Dispersion Ring */}
        <div className="gyro-ring ring-bronze-primary" />

        {/* Inner Cut-Silver Orbit Ring */}
        <div className="gyro-ring ring-bronze-inner" />

        {/* Orthogonal Crystal Cross Ring */}
        <div className="gyro-ring ring-obsidian-cross" />

        {/* Floating Cut-Diamond Facet Shards */}
        <span className="gyro-arc arc-top-left" />
        <span className="gyro-arc arc-top-right" />
        <span className="gyro-arc arc-bottom-left" />
        <span className="gyro-arc arc-bottom-right" />

        {/* Faceted 3D Diamond Crystal Core */}
        <div className="diamond-core">
          <div className="diamond-crown" />
          <div className="diamond-pavilion" />
          <span className="diamond-glint" />
        </div>
      </motion.div>
    </div>
  );
}

export default Gyroscope3D;
