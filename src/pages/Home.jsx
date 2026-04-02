import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>

      {/* 🔥 SCROLLING HEADING */}
      <div style={styles.marquee}>
        <p>
          🚀 Skill Exchange Platform • Learn • Teach • Connect • Grow • 🚀 Skill Exchange Platform •
        </p>
      </div>

      {/* HERO SECTION */}
      <div style={styles.hero}>
        <h1 style={styles.title}>Skill Exchange 🚀</h1>
        <p style={styles.subtitle}>
          Share your skills & learn from others worldwide 🌍
        </p>

        <button style={styles.button} onClick={() => navigate("/skills")}>
          Start Learning
        </button>
      </div>

      {/* IMAGES */}
      <div style={styles.images}>
        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f" style={styles.image}/>
        <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c" style={styles.image}/>
        <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d" style={styles.image}/>
      </div>

    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    minHeight: "100vh",
    color: "white"
  },

  marquee: {
    overflow: "hidden",
    whiteSpace: "nowrap",
    background: "black",
    color: "#00ffcc",
    padding: "10px 0"
  },

  hero: {
    padding: "60px 20px"
  },

  title: {
    fontSize: "40px",
    marginBottom: "10px"
  },

  subtitle: {
    fontSize: "18px",
    marginBottom: "20px"
  },

  button: {
    padding: "12px 25px",
    background: "#00ffcc",
    color: "black",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  images: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
    paddingBottom: "30px"
  },

  image: {
    width: "300px",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.3)"
  }
};

export default Home;