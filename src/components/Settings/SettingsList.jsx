import React from "react";

const SettingsList = ({ settings, onDraw, onDelete, onEdit }) => {
  if (!settings || settings.length === 0) {
    return <p>データがありません</p>;
  }

  return (
    <ul>
      {settings.map((item) => (
        <li key={item.id} style={{ marginBottom: "10px" }}>
          <div>
            id: {item.id} / count: {item.count} / radius: {item.radius} / ring: {item.ring_radius} / color: {item.color}
          </div>

          <div style={{ marginTop: "5px" }}>
            <button onClick={() => onDraw(item)}>
              再表示
            </button>

            <button onClick={() => onDelete(item.id)}>
              削除
            </button>

            <button onClick={() => onEdit(item)}>
              編集
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default SettingsList;