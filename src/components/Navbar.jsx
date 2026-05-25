import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <div className={styles.navbar}>
      <h2>Dashboard</h2>

      <input type="text" placeholder="Search..." />
    </div>
  );
}

export default Navbar;