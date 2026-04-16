import ui from "./ui.module.css";

export default function EntryTable({
  items,
  onEdit,
  onDelete,
  deletingId,
  disabled
}) {
  const rows = (items || []).map((item, index) => ({
    ...item,
    rowNumber: index + 1
  }));

  return (
    <div className={ui.tableWrap}>
      <table className={ui.table}>
        <thead>
          <tr>
            <th className={ui.th}>№ п/п</th>
            <th className={ui.th}>Тема</th>
            <th className={ui.th}>Пример</th>
            <th className={ui.th}>Инструмент</th>
            <th className={ui.th}>Действия</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className={ui.td} colSpan={5}>
                Нет записей
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id}>
                <td className={ui.td}>{row.rowNumber}</td>
                <td className={ui.td}>{row.theme}</td>
                <td className={ui.td}>{row.example}</td>
                <td className={ui.td}>{row.tool}</td>
                <td className={ui.td}>
                  <div className={ui.actions}>
                    <button
                      className={ui.btn}
                      onClick={() => onEdit(row)}
                      disabled={disabled}
                      type="button"
                    >
                      Редактировать
                    </button>
                    <button
                      className={`${ui.btn} ${ui.btnDanger}`}
                      onClick={() => onDelete(row)}
                      disabled={disabled || deletingId === row.id}
                      type="button"
                    >
                      {deletingId === row.id ? "Удаление..." : "Удалить"}
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

