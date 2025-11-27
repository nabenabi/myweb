import { useRef } from "react";
import { motion, useScroll,useInView, useTransform } from "framer-motion";

function ScrollSection({ start, end }) {
  const { scrollYProgress } = useScroll();

  // Hello
  const helloScale = useTransform(scrollYProgress, [start, start + 0.2], [1, 3]);
  const helloOpacity = useTransform(scrollYProgress, [start, start + 0.2], [1, 1]);

  // my name is
  const mynameOpacity = useTransform(scrollYProgress, [start + 0.15, start + 0.35], [0, 1]);

  // LEE
  const leeOpacity = useTransform(scrollYProgress, [start + 0.35, end], [0, 1]);
  const leeScale = useTransform(scrollYProgress, [start + 0.35, end], [0, 1.5]);

  return (
    <div style={{ height: "150vh" }}>
      <motion.div
        style={{
          position: "sticky",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "4rem",
          fontWeight: "bold",
          textAlign: "center",
          lineHeight: "1.3",
          
        }}
      >
        <motion.div style={{ opacity: helloOpacity, scale: helloScale }}>Hello</motion.div>
        <motion.div style={{ opacity: mynameOpacity }}>my name is</motion.div>
        <motion.div style={{ opacity: leeOpacity, scale: leeScale }}>LEE</motion.div>
      </motion.div>
    </div>
  );
}

function Scrolls() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-50% 0px" }); // 화면 중앙 진입 시 true

  return (
    <div ref={ref} style={{ height: "150vh" }}>
      <motion.div
        style={{
          position: "sticky",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "4rem",
          fontWeight: "bold",
          textAlign: "center",
          lineHeight: "1.3",
        }}
      >
        {inView && (
          <>
            <motion.div initial={{ opacity: 0, scale: 1 }} animate={{ opacity: 1, scale: 3 }}>
              I'm
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              From
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1.5 }}>
              South Korea
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  );
}
export default function App() {
  return (
    <div style={{ height: "300vh" }}>
      {/* 첫 번째 섹션 */}
      <ScrollSection start={0} end={0.5} />

      {/* 두 번째 섹션 */}
      <Scrolls start={0.6} end={1} />
    </div>
  );
}
