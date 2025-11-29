import { motion } from "framer-motion";
import { useRef } from "react";

export default function Page() {
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const getBoxStyle = ({
    height: "100px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "2vw",
    marginleft: "5vm",
  });
  return (
    <div style={{fontFamily: "nano-sans, sans-serif"}}>
      <nav style={{ display: "flex", gap: "20px" }}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => scrollTo(section1Ref)}
        >
          섹션 1
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => scrollTo(section2Ref)}
        >
          섹션 2
        </motion.button>
      </nav>

      <div ref={section1Ref} style={{ minHeight: "50vh", marginTop: "50px" }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={{textAlign: "center", fontSize: "3rem"}}>- Nabe -<br/>Developer Portfolio</h2>
            <p style={{textAlign: "center", fontSize: "1rem"}}>
              Hello<br/>I am Nabe - a creator<br/>who brings ideas to life in my own way.
            </p>
            <div style={{justifyContent: "center", display: "flex", marginTop: "20px"}}>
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
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)", // 3열
            gap: "16px",
            padding: "16px",
            textAlign: "center",
            fontSize: "3rem",
          }}
        >
          <div style={getBoxStyle}>
            <img src="./logo.svg" alt="Logo" style={{ width: "30px", height: "30px", objectFit: "contain" }} />
            <div>
              <div style={{fontWeight: "bold"}}>Name</div>
              <div style={{fontSize: "0.5em"}}>GILHO LEE</div>
            </div>
          </div>
          <div style={getBoxStyle}>
            1
          </div>
          <div style={getBoxStyle}>
            1
          </div>
          <div style={getBoxStyle}>
            1
          </div>
          <div style={getBoxStyle}>
            1
          </div>
          <div style={getBoxStyle}>
            1
          </div>
          
        </div>
      </div>
    </div>
  );
}
