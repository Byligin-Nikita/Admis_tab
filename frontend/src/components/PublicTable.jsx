import ui from "./ui.module.css";

export default function PublicTable({ items }) {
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
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className={ui.td} colSpan={4}>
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
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

