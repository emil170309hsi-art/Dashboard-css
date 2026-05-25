import styles from "./App.module.css";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatsCard from "./components/StatsCard";

function App() {
  return (
    <div className={styles.container}>
      <Sidebar />

      <div className={styles.main}>
        <Navbar />

        <div className={styles.cards}>
          <StatsCard title="Users" value="1,200" />
          <StatsCard title="Revenue" value="$5,400" />
          <StatsCard title="Orders" value="320" />
        </div>
      </div>
    </div>
  );
}

export default App;