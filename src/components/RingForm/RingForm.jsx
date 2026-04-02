const RingForm = ({
  count,
  setCount,
  radius,
  setRadius,
  ringRadius,
  setRingRadius,
  color,
  setColor,
  onGenerate,
  onSave,
  editId,
  fetchSettings,
}) => {
  return (
  <div style={styles.container}>
    <h2 style={styles.title}>設定</h2>

    <div style={styles.form}>
      <div style={styles.field}>
        <label style={styles.label}>円の数</label>
        <input
          type="number"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          style={styles.input}
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>円の半径</label>
        <input
          type="number"
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
          style={styles.input}
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>リング半径</label>
        <input
          type="number"
          value={ringRadius}
          onChange={(e) => setRingRadius(Number(e.target.value))}
          style={styles.input}
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>色</label>
        <input
          type="text"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          style={styles.input}
        />
      </div>
    </div>

    <div style={styles.buttonArea}>
      <button style={styles.primaryButton} onClick={onGenerate}>
        生成
      </button>

      <button style={styles.secondaryButton} onClick={onSave}>
        {editId ? "更新" : "保存"}
      </button>

      <button style={styles.thirdButton} onClick={fetchSettings}>
        履歴取得
      </button>
    </div>
  </div>
);
};

const styles = {
  container: {
    maxWidth: "400px",
    padding: "0 20px 20px 20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
  },
  title: {
    marginBottom: "20px",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "5px",
    fontSize: "14px",
    color: "#555",
  },
  input: {
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  buttonArea: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
  },
  primaryButton: {
    flex: 1,
    marginRight: "10px",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    cursor: "pointer",
  },
  secondaryButton: {
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#2196F3",
    color: "#fff",
    cursor: "pointer",
  },
  thirdButton: {
  flex: 1,
  marginLeft: "10px",
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  backgroundColor: "#FF9800",
  color: "#fff",
  cursor: "pointer",
},
};

export default RingForm;