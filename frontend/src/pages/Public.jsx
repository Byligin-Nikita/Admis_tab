import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PublicTable from "../components/PublicTable.jsx";
import { getEntries } from "../api.js";
import styles from "../App.module.css";
import ui from "../components/ui.module.css";

export default function PublicPage() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdatedAt, setLastUpdatedAt] = useState(null);
  const intervalRef = useRef(null);

  const total = entries.length;

  const fetchEntries = useCallback(async () => {
    setError("");
    setLoading(true);
    try {
      const data = await getEntries();
      setEntries(Array.isArray(data) ? data : []);
      setLastUpdatedAt(new Date());
    } catch (e) {
      setError(e.message || "Ошибка загрузки");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  useEffect(() => {
    if (!autoRefresh) return;

    intervalRef.current = setInterval(() => {
      fetchEntries();
    }, 5000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [autoRefresh, fetchEntries]);

  const lastUpdatedLabel = useMemo(() => {
    if (!lastUpdatedAt) return "—";
    return lastUpdatedAt.toLocaleTimeString();
  }, [lastUpdatedAt]);

  return (
    <div>
      <div className={styles.titleRow}>
        <h1 className={styles.h1}>Публичная таблица</h1>
        <div className={styles.muted}>
          Всего записей: <span className={styles.chip}>{total}</span> · Обновлено:
          {" "}
          <span className={styles.chip}>{lastUpdatedLabel}</span>
        </div>
      </div>

      <div className={ui.btnRow} style={{ marginTop: 0, marginBottom: 10 }}>
        <button
          type="button"
          className={`${ui.btn} ${ui.btnPrimary}`}
          onClick={fetchEntries}
          disabled={loading}
        >
          {loading ? "Загрузка..." : "Обновить сейчас"}
        </button>

        <label className={ui.hint} style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            type="checkbox"
            checked={autoRefresh}
            onChange={(e) => setAutoRefresh(e.target.checked)}
          />
          Автообновление (polling) каждые 5 секунд
        </label>
      </div>

      {error ? <div className={styles.error}>{error}</div> : null}

      {loading && entries.length === 0 ? (
        <div className={styles.muted}>Загрузка...</div>
      ) : (
        <PublicTable items={entries} />
      )}
    </div>
  );
}

