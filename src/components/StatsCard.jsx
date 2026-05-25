import styles from "./StatsCard.module.css";

function StatsCard({ title, value }) {
  return (
    <div className={styles.card}>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}

export default StatsCard;