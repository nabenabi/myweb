import { useRef, type ReactElement } from "react";
import { motion as Motion, useScroll, useInView, useTransform } from "framer-motion";

interface ScrollSectionProps {
  readonly start: number;
  readonly end: number;
}

function ScrollSection({ start, end }: ScrollSectionProps): ReactElement {
  const { scrollYProgress } = useScroll();

  const helloScale = useTransform(scrollYProgress, [start, start + 0.2], [1, 2.2]);
  const helloOpacity = useTransform(scrollYProgress, [start, start + 0.2], [1, 0.85]);
  const mynameOpacity = useTransform(scrollYProgress, [start + 0.15, start + 0.35], [0, 1]);
  const leeOpacity = useTransform(scrollYProgress, [start + 0.35, end], [0, 1]);
  const leeScale = useTransform(scrollYProgress, [start + 0.35, end], [0.8, 1.25]);

  return (
    <div style={{ height: "140vh" }}>
      <Motion.div
        style={{
          position: "sticky",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          textAlign: "center",
          lineHeight: 1.2,
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          alignItems: "center",
        }}
      >
        <Motion.div style={{ opacity: helloOpacity, scale: helloScale, transformOrigin: "center" }}>
          Hello
        </Motion.div>
        <Motion.div
          style={{
            opacity: mynameOpacity,
            fontSize: "0.5em",
            color: "var(--text-secondary)",
            fontWeight: 500,
          }}
        >
          my name is
        </Motion.div>
        <Motion.div style={{ opacity: leeOpacity, scale: leeScale, transformOrigin: "center" }}>
          LEE
        </Motion.div>
      </Motion.div>
    </div>
  );
}

function Scrolls(): ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-40% 0px" });

  return (
    <div ref={ref} style={{ height: "120vh" }}>
      <div
        style={{
          position: "sticky",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          textAlign: "center",
          lineHeight: 1.35,
        }}
      >
        {inView && (
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div>I&apos;m from Korea</div>
            <div
              style={{
                fontSize: "0.45em",
                color: "var(--text-secondary)",
                fontWeight: 500,
                marginTop: "0.5rem",
              }}
            >
              Currently studying &amp; building in Japan
            </div>
          </Motion.div>
        )}
      </div>
    </div>
  );
}

export default function App(): ReactElement {
  return (
    <div className="container" style={{ paddingBottom: "80px" }}>
      <ScrollSection start={0} end={0.45} />
      <Scrolls />
    </div>
  );
}
