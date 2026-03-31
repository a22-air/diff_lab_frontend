import React from "react";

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
  editId
}) => {
  return (
    <div>
      <div>
        <label>円の数: </label>
        <input
          type="number"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
        />
      </div>

      <div>
        <label>円の半径: </label>
        <input
          type="number"
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
        />
      </div>

      <div>
        <label>リング半径: </label>
        <input
          type="number"
          value={ringRadius}
          onChange={(e) => setRingRadius(Number(e.target.value))}
        />
      </div>

      <div>
        <label>色: </label>
        <input
          type="text"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <button onClick={onGenerate}>生成</button>

        <button onClick={onSave}>
          {editId ? "更新" : "保存"}
        </button>
      </div>
    </div>
  );
};

export default RingForm;