import { useCallback, useEffect, useMemo, useState } from "react";
import EntryForm from "../components/EntryForm.jsx";
import EntryTable from "../components/EntryTable.jsx";
import { createEntry, deleteEntry, getEntries, updateEntry } from "../api.js";
import styles from "../App.module.css";

const EMPTY_FORM = { id: null, theme: "", example: "", tool: "" };

export default function AdminPage() {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loadingList, setLoadingList] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const isEditing = useMemo(() => form.id !== null, [form.id]);

  const fetchEntries = useCallback(async () => {
    setError("");
    setOk("");
    setLoadingList(true);
    try {
      const data = await getEntries();
      setEntries(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e.message || "Ошибка загрузки");
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  function resetForm() {
    setForm(EMPTY_FORM);
  }

  const actionDisabled = saving || loadingList || deletingId !== null;

  const total = entries.length;

  async function handleCreate() {
    setError("");
    setOk("");
    setSaving(true);
    try {
      await createEntry({
        theme: form.theme,
        example: form.example,
        tool: form.tool
      });
      resetForm();
      await fetchEntries();
      setOk("Запись создана");
    } catch (e) {
      setError(e.message || "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate() {
    if (form.id === null) return;
    setError("");
    setOk("");
    setSaving(true);
    try {
      await updateEntry(form.id, {
        theme: form.theme,
        example: form.example,
        tool: form.tool
      });
      resetForm();
      await fetchEntries();
      setOk("Запись обновлена");
    } catch (e) {
      setError(e.message || "Ошибка обновления");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(item) {
    setError("");
    setOk("");
    setForm({
      id: item.id,
      theme: item.theme || "",
      example: item.example || "",
      tool: item.tool || ""
    });
  }

  async function handleDelete(item) {
    const yes = window.confirm("Удалить запись?");
    if (!yes) return;

    setError("");
    setOk("");
    setDeletingId(item.id);
    try {
      await deleteEntry(item.id);
      if (form.id === item.id) resetForm();
      await fetchEntries();
      setOk("Запись удалена");
    } catch (e) {
      setError(e.message || "Ошибка удаления");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <div className={styles.titleRow}>
        <h1 className={styles.h1}>База знаний</h1>
        <div className={styles.muted}>
          Всего записей: <span className={styles.chip}>{total}</span>
        </div>
      </div>

      <EntryForm
        form={form}
        setForm={setForm}
        isEditing={isEditing}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        onCancel={resetForm}
        saving={saving}
      />

      {error ? <div className={styles.error}>{error}</div> : null}
      {ok ? <div className={styles.ok}>{ok}</div> : null}

      <div style={{ marginTop: 14 }}>
        {loadingList ? (
          <div className={styles.muted}>Загрузка...</div>
        ) : (
          <EntryTable
            items={entries}
            onEdit={handleEdit}
            onDelete={handleDelete}
            deletingId={deletingId}
            disabled={actionDisabled}
          />
        )}
      </div>
    </div>
  );
}

