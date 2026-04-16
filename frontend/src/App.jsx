import AdminPage from "./pages/Admin.jsx";
import styles from "./App.module.css";

export default function App() {
  return (
    <div className={styles.container}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <div className={styles.brandTitle}>AI dating</div>
        </div>
      </header>

      <main className={styles.panel}>
        <AdminPage />
      </main>
    </div>
  );
}

