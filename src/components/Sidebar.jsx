import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <h2>My Dashboard</h2>

      <ul>
        <li>Home</li>
        <li>Analytics</li>
        <li>Settings</li>
      </ul>
    </div>
  );
}

export default Sidebar;