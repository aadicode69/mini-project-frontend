import { Link } from "react-router-dom"

function Navbar() {

  const styles = {
    nav: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px 40px",
      backgroundColor: "#0f172a",
      color: "white",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
    },

    logo: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#22d3ee",
      letterSpacing: "1px"
    },

    navLinks: {
      display: "flex",
      gap: "25px",
      alignItems: "center"
    },

    link: {
      textDecoration: "none",
      color: "white",
      fontSize: "16px",
      transition: "0.3s"
    },

    signupBtn: {
      padding: "8px 16px",
      backgroundColor: "#22d3ee",
      borderRadius: "6px",
      textDecoration: "none",
      color: "black",
      fontWeight: "600"
    }
  }

  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}>MyApp</h1>

      <div style={styles.navLinks}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/signup" style={styles.signupBtn}>Sign Up</Link>
      </div>
    </nav>
  )
}

export default Navbar;