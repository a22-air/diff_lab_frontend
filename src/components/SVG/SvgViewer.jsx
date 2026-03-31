import React from "react";

const SvgViewer = ({ title, svg }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>{title}</h3>

      {svg ? (
        <div dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <p>表示するデータがありません</p>
      )}
    </div>
  );
};

export default SvgViewer;