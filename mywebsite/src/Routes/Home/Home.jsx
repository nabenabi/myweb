import { motion } from "framer-motion";
import { i } from "framer-motion/client";
import { useRef
, useState, useEffect
 } from "react";

export default function Page() {
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };
  const [isMobile, setIsMobile] = useState(window.innerWidth < 480);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 480);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const getBoxStyle = {
    display: "flex",
    flexDirection: isMobile ? "column" : "row", // 모바일이면 세로
    justifyContent: "center",
    alignItems: "center",
    gap: isMobile ? "6px" : "10px",
    padding: isMobile ? "10px 12px" : "10px 20px",
    minHeight: "100px",
    background: "#f5f5f5",
    borderRadius: "8px",
    textAlign: "center",
};

  const iconStyle = {
     width: "32px",
    height: "32px",
    objectFit: "contain",
    marginBottom: isMobile ? "10px" : "0",
  };
  return (
    <div style={{fontFamily: "nano-sans, sans-serif"}}>
      <nav style={{ display: "flex", gap: "20px" }}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => scrollTo(section1Ref)}
        >
          Top
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => scrollTo(section2Ref)}
        >
          About me
        </motion.button>
      </nav>

      <div ref={section1Ref} style={{ minHeight: "20svh", marginTop: "10vm" }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={{textAlign: "center", fontSize: "clamp(24px, 5vw, 48px)"}}>- Nabe -<br/>Developer Portfolio</h2>
            <p style={{textAlign: "center", fontSize: "clamp(10px, 2vw, 20px)"}}>
              Hello<br/>I'm Nabe - a creator<br/>who brings ideas to life in my own way.
            </p>
            <div style={{justifyContent: "center", display: "flex", marginTop: "20px",padding: "16px",}}>
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => scrollTo(section2Ref)} 
              >
                about more
            </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
      <div ref={section2Ref} style={{ height: "800px", marginTop: "20px" }}>
        <div>
          <h1 style={{textAlign: "center", fontSize: "clamp(24px, 5vw, 48px)"}}>About me</h1>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", 
              gap: "16px",
              paddingTop: "16px",
              padding: "16px",
              textAlign: "center",
              fontSize: "clamp(24px, 5vw, 48px)",
            }}
          >
            <div style={getBoxStyle}>
              <img src='./icon/user.svg' alt="Logo" style={iconStyle} />
              <div style={{display: "flex",flexDirection: "column",justifyContent: "center",alignItems: "center",textAlign: "center",width: "50%",}}>
                <div style={{fontWeight: "bold",fontSize: "clamp(15px, 5vw, 30px)"}}>Name</div>
                <div style={{fontSize: "clamp(12px, 5vw, 16px)"}}>GILHO LEE</div>
              </div>
            </div>
            <div style={getBoxStyle}>
              <img src='./icon/location.svg' alt="Logo" style={iconStyle} />
              <div style={{display: "flex",flexDirection: "column",justifyContent: "center",alignItems: "center",textAlign: "center",width: "50%",}}>
                <div style={{fontWeight: "bold",fontSize: "clamp(15px, 5vw, 30px)"}}>Location</div>
                <div style={{fontSize: "clamp(12px, 5vw, 16px)"}}>Japan</div>
              </div>
            </div>
            <div style={getBoxStyle}>
              <img src='./icon/mail.svg' alt="Logo" style={iconStyle} />
              <div style={{display: "flex",flexDirection: "column",justifyContent: "center",alignItems: "center",textAlign: "center",width: "50%",}}  >
                <div style={{fontWeight: "bold",fontSize: "clamp(15px, 5vw, 30px)"}}>Mail</div>
                <div style={{fontSize: "clamp(12px, 5vw, 16px)"}}>gilho1474@icloud.com</div>
              </div>
            </div>
            <div style={getBoxStyle}>
              <img src='./icon/pen.svg' alt="Logo" style={iconStyle} />
              <div style={{display: "flex",flexDirection: "column",justifyContent: "center",alignItems: "center",textAlign: "center",width: "50%",}}>
                <div style={{fontWeight: "bold",fontSize: "clamp(15px, 5vw, 30px)"}}>Education</div>
                <div style={{fontSize: "clamp(8px, 5vw, 12px)"}}>Kyushu Sangyo Univ. student</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
