import ui from "./ui.module.css";

export default function EntryForm({
  form,
  setForm,
  isEditing,
  onCreate,
  onUpdate,
  onCancel,
  saving
}) {
  function updateField(key) {
    return (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));
  }

  const canSubmit =
    form.theme.trim() && form.example.trim() && form.tool.trim() && !saving;

  return (
    <form
      className={ui.form}
      onSubmit={(e) => {
        e.preventDefault();
        if (!canSubmit) return;
        if (isEditing) onUpdate();
        else onCreate();
      }}
    >
      <div className={ui.grid3}>
        <div className={ui.field}>
          <label className={ui.label}>Тема</label>
          <input
            className={ui.input}
            value={form.theme}
            onChange={updateField("theme")}
            placeholder="Тип личности"
          />
        </div>
        <div className={ui.field}>
          <label className={ui.label}>Пример</label>
          <input
            className={ui.input}
            value={form.example}
            onChange={updateField("example")}
            placeholder="Характеристика"
          />
        </div>
        <div className={ui.field}>
          <label className={ui.label}>Инструмент</label>
          <select
            className={ui.input}
            value={form.tool}
            onChange={updateField("tool")}
          >
            <option value="">Выберите инструмент</option>
            <option value="Психолог">Психолог</option>
            <option value="Аналитик">Аналитик</option>
          </select>
        </div>
      </div>

      <div className={ui.btnRow}>
        <button
          type="submit"
          className={`${ui.btn} ${ui.btnPrimary}`}
          disabled={!canSubmit}
        >
          {saving ? (isEditing ? "Обновление..." : "Сохранение...") : isEditing ? "Обновить" : "Сохранить"}
        </button>

        {isEditing ? (
          <button
            type="button"
            className={ui.btn}
            onClick={onCancel}
            disabled={saving}
          >
            Отмена
          </button>
        ) : null}

        <span className={ui.hint}>
          Все поля обязательны. {isEditing ? `Редактирование ID: ${form.id}` : ""}
        </span>
      </div>
    </form>
  );
}

