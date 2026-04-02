import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("user", email);
    alert("Login Successful ✅");
    navigate("/skills");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Skill Exchange 🚀</h1>
        <p style={styles.subtitle}>Login to continue</p>

        <div style={styles.inputBox}>
          <span>📧</span>
          <input
            style={styles.input}
            type="email"
            placeholder="Enter Email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={styles.inputBox}>
          <span>🔐</span>
          <input
            style={styles.input}
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        <p style={styles.footer}>
          Don’t have an account?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/register")}
          >
            Register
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
    background: "linear-gradient(135deg, #43cea2, #185a9d)"
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
  },
  title: {
    marginBottom: "5px",
    color: "#185a9d"
  },
  subtitle: {
    marginBottom: "20px",
    color: "gray"
  },
  inputBox: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "8px",
    marginBottom: "15px"
  },
  input: {
    border: "none",
    outline: "none",
    marginLeft: "8px",
    flex: 1
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#185a9d",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  footer: {
    marginTop: "15px",
    fontSize: "14px"
  },
  link: {
    color: "#185a9d",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default Login;