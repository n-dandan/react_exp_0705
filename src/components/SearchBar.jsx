import { Search } from "lucide-react";
import styles from "./SearchBar.module.css";

function SearchBar({ placeholder }) {
  return (
    <div className={styles.wrapper}>
      <Search size={16} className={styles.icon} />
      <input type="text" placeholder={placeholder} className={styles.input} />
    </div>
  );
}

export default SearchBar;
