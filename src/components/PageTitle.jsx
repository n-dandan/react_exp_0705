import styles from "./PageTitle.module.css";

function PageTitle({ title, count }) {
  return (
    <div className={styles.title}>
      <h2>{title}</h2>
      {count !== undefined && <span className={styles.count}>{count}件</span>}
    </div>
  );
}

export default PageTitle;
