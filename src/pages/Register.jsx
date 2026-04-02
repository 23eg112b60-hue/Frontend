import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const navigate = useNavigate();

  const handleRegister = () => {
    if (!name || !email || !password || !confirm) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match ❌");
      return;
    }

    localStorage.setItem("user", JSON.stringify({ name, email }));

    alert("Registered Successfully ✅");

    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Skill Exchange 🚀</h1>
        <p style={styles.subtitle}>Create your account</p>

        {/* Name */}
        <div style={styles.inputBox}>
          <span>👤</span>
          <input
            style={styles.input}
            type="text"
            placeholder="Enter Name"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Email */}
        <div style={styles.inputBox}>
          <span>📧</span>
          <input
            style={styles.input}
            type="email"
            placeholder="Enter Email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div style={styles.inputBox}>
          <span>🔐</span>
          <input
            style={styles.input}
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Confirm Password */}
        <div style={styles.inputBox}>
          <span>🔒</span>
          <input
            style={styles.input}
            type="password"
            placeholder="Confirm Password"
            onChange={(e) => setConfirm(e.target.value)}
          />
        </div>

        <button style={styles.button} onClick={handleRegister}>
          Register
        </button>

        <p style={styles.footer}>
          Already have an account?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #1e1e1e, #000000)"
  },
  card: {
    background: "#1c1c1c",
    color: "white",
    padding: "30px",
    borderRadius: "15px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.5)"
  },
  title: {
    marginBottom: "5px",
    color: "#00c6ff"
  },
  subtitle: {
    marginBottom: "20px",
    color: "#aaa"
  },
  inputBox: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #555",
    borderRadius: "8px",
    padding: "8px",
    marginBottom: "15px"
  },
  input: {
    border: "none",
    outline: "none",
    marginLeft: "8px",
    flex: 1,
    background: "transparent",
    color: "white"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#00c6ff",
    color: "black",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  footer: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#aaa"
  },
  link: {
    color: "#00c6ff",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default Register;