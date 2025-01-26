import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={styles.navbar}>
      <ul style={styles.navList}>
        <li style={styles.navItem}>
          {/* <Link to='/' style={styles.navLink}>
            Dashboard
          </Link> */}
        </li>
        <li style={styles.navItem}>
          <Link to='/login' style={styles.navLink}>
            Login
          </Link>
        </li>
        <li style={styles.navItem}>
          <Link to='/register' style={styles.navLink}>
            Register
          </Link>
        </li>
      </ul>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: "#333",
    padding: "10px",
  },
  navList: {
    display: "flex",
    listStyleType: "none",
    margin: 0,
    padding: 0,
  },
  navItem: {
    marginRight: "20px",
  },
  navLink: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
  },
};

export default Navbar;
