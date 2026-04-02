import { useEffect, useState } from "react";
import axios from "axios";

function ViewSkills() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    axios
      .get("https://skill-exchange-backend-1.onrender.com/skills/all")
      .then((res) => {
        console.log("DATA:", res.data);
        setSkills(res.data);
      })
      .catch((err) => {
        console.log("ERROR:", err);
      });
  }, []);

  const sendRequest = (name) => {
    alert("Request sent to " + name + " ✅");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Explore Skills 🚀</h1>

      {skills.length === 0 ? (
        <h2 style={{ color: "white", textAlign: "center" }}>
          No skills available ❌
        </h2>
      ) : (
        <div style={styles.grid}>
          {skills.map((s, i) => (
            <div key={i} style={styles.card}>
              
              <img
                src={`https://ui-avatars.com/api/?name=${s.userName}&background=random`}
                alt="profile"
                style={styles.image}
              />

              <h2>👤 {s.userName}</h2>
              <p style={styles.skill}>💻 {s.name}</p>

              <button
                style={styles.button}
                onClick={() => sendRequest(s.userName)}
              >
                Connect
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    minHeight: "100vh"
  },

  heading: {
    textAlign: "center",
    color: "white",
    marginBottom: "30px"
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "25px"
  },

  card: {
    background: "white",
    padding: "20px",
    width: "230px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 6px 15px rgba(0,0,0,0.3)"
  },

  image: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    marginBottom: "10px"
  },

  skill: {
    color: "gray",
    marginBottom: "15px"
  },

  button: {
    background: "green",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "20px",
    cursor: "pointer"
  }
};

export default ViewSkills;