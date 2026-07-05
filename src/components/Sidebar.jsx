import { LayoutDashboard, Package, Settings } from "lucide-react";
import styles from "./Sidebar.module.css";

const navItems = [
  { label: "ダッシュボード", icon: LayoutDashboard },
  { label: "商品一覧", icon: Package, active: true },
  { label: "設定", icon: Settings },
];

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>MyShop</div>
      <nav className={styles.nav}>
        {navItems.map(({ label, icon: Icon, active }) => (
          <span
            key={label}
            className={active ? `${styles.item} ${styles.active}` : styles.item}
          >
            <Icon size={18} />
            {label}
          </span>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
