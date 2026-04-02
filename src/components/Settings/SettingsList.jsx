const SettingsList = ({ settings, onDraw, onDelete, onEdit }) => {
  if (!settings || settings.length === 0) {
    return (
      <div>
      <h3>履歴</h3>
      <p>表示するデータがありません</p>
      </div>
    )
  }

  return (
    <div>
    <h3>履歴</h3>
    <ul style={styles.list}>
    {settings.map((item) => (
      <li key={item.id} style={styles.card}>
      <div style={styles.info}>
      <div><strong>ID:</strong> {item.id}</div>
      <div><strong>円の数:</strong> {item.count}</div>
      <div><strong>半径:</strong> {item.radius}</div>
      <div><strong>リング:</strong> {item.ring_radius}</div>

      <div style={styles.colorRow}>
      <strong>色:</strong>
      <span
      style={{
        ...styles.colorBox,
        backgroundColor: item.color,
      }}
      />
      {item.color}
      </div>
      </div>

      <div style={styles.buttonArea}>
      <button style={styles.drawButton} onClick={() => onDraw(item)}>
      再表示
      </button>

      <button style={styles.editButton} onClick={() => onEdit(item)}>
      編集
      </button>

      <button style={styles.deleteButton} onClick={() => onDelete(item.id)}>
      削除
      </button>
      </div>
      </li>
    ))}
    </ul>
    </div>
  );
};

const styles = {
  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
  },
  card: {
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "15px",
    backgroundColor: "#fff",
  },
  info: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "8px",
    fontSize: "14px",
  },
  colorRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  colorBox: {
    width: "16px",
    height: "16px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  buttonArea: {
    display: "flex",
    gap: "10px",
    marginTop: "12px",
  },
  drawButton: {
    flex: 1,
    padding: "8px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "#fff",
    cursor: "pointer",
  },
  editButton: {
    flex: 1,
    padding: "8px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#2196F3",
    color: "#fff",
    cursor: "pointer",
  },
  deleteButton: {
    flex: 1,
    padding: "8px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#f44336",
    color: "#fff",
    cursor: "pointer",
  },
};

export default SettingsList;