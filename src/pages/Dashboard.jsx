import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h1 style={styles.heading}>Dashboard</h1>

        <div style={styles.cards}>
          <div style={styles.card}>
            <h3>Add Skills</h3>
            <p>Share what you know</p>
          </div>

          <div style={styles.card}>
            <h3>View Skills</h3>
            <p>Explore others skills</p>
          </div>

          <div style={styles.card}>
            <h3>Profile</h3>
            <p>Manage your account</p>
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "#f5f7fa",
    minHeight: "100vh",
    textAlign: "center",
  },
  heading: {
    marginBottom: "30px",
    color: "#4CAF50",
  },
  cards: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  card: {
    width: "220px",
    padding: "20px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    cursor: "pointer",
  },
};

export default Dashboard;