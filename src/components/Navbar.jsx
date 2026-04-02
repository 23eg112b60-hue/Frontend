import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={styles.nav}>

      {/* Logo / Title */}
      <h2 style={styles.logo}>Skill Exchange 🚀</h2>

      {/* Links */}
      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/skills" style={styles.link}>Skills</Link>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/register" style={styles.link}>Register</Link>
      </div>

    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#1c1c1c",
    color: "white",
    padding: "10px 20px"
  },
  logo: {
    margin: 0
  },
  link: {
    color: "white",
    marginLeft: "15px",
    textDecoration: "none",
    fontWeight: "bold"
  }
};

export default Navbar;