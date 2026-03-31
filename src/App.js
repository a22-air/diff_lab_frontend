import './App.css';
import { useState } from "react"

function App() {
  const [count, setCount] = useState(8);
  const [radius, setRadius] = useState(30);
  const [ringRadius, setRingRadius] = useState(150);
  const [color, setColor] = useState("blue");
  const [svg, setSvg] = useState("");
  const [svgA, setSvgA] = useState("");
  const [svgB, setSvgB] = useState("");
  const [diffSvg, setDiffSvg] = useState("");
  const [settings, setSettings] = useState([]);
  const [editId, setEditId] = useState(null);
  const [id1, setId1] = useState("");
  const [id2, setId2] = useState("");

  const fetchRing = async () => {
    const res = await fetch(
      `http://127.0.0.1:8000/ring?count=${count}&radius=${radius}&ring_radius=${ringRadius}&color=${color}` // このURLにリクエスト送る
    );
    const text = await res.text();
    setSvg(text);
  };

  const saveData = async () => {
    if (editId) {
      // 更新
      await fetch(`http://127.0.0.1:8000/settings/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          count,
          radius,
          ringRadius,
          color
        })
      });
    } else {
      // 新規作成
      await fetch("http://127.0.0.1:8000/save", { // ここにデータをJSONにして送る
        method: "POST", // 「サーバーにデータ送ります」宣言
        headers: { // 「中身はJSONです」って宣言してる
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          count,
          radius,
          ringRadius,
          color
        })
      });
    }

    setEditId(null); // 編集モード解除
    fetchSettings(); //再取得

  };

  const fetchSettings = async () => {
    const res = await fetch("http://127.0.0.1:8000/settings");
    const data = await res.json();

    console.log("取得データ", data);

    setSettings(data || []);
  };

  const drawFromHistory = async (item) => {
    const res = await fetch(
      `http://127.0.0.1:8000/ring?count=${item.count}&radius=${item.radius}&ring_radius=${item.ring_radius}&color=${item.color}`
    );

    const text = await res.text();
    if (!svgA) {
      setSvgA(text);
      setId1(item.id);
    } else {
      setSvgB(text);
      setId2(item.id);
    }
  }

  const deleteSetting = async (id) => {
    if (!id) return;
    await fetch(`http://127.0.0.1:8000/settings/${id}`, {
      method: "DELETE"
    });

    fetchSettings(); // 再取得して画面更新
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setCount(item.count);
    setRadius(item.radius);
    setRingRadius(item.ring_radius);
    setColor(item.color)
  };

  const fetchDiff = async () => {
    const res = await fetch(
      `http://127.0.0.1:8000/diff?id1=${id1}&id2=${id2}`
    );
    const text = await res.text();
    setDiffSvg(text);
  };

  const reset = () => {
    setSvgA("");
    setSvgB("");
    setDiffSvg("");
    setId1("");
    setId2("");
  };

  const downloadExcel = () => {
  const id1 = 1;
  const id2 = 2;

  window.open(`/export?id1=${id1}&id2=${id2}`);
};

  return (
    <div style={{ padding: "20px" }}>
      <h1>リング円生成アプリ</h1>
      <div style={{ display: "flex", gap: "100px" }}>
        <div>
          <div>
            <label>円の数: </label>
            <input
              type="number"
              value={count}
              onChange={(e) => setCount(e.target.value)}
            />
          </div>

          <div>
            <label>円の半径: </label>
            <input
              type="number"
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
            />
          </div>

          <div>
            <label>リング半径: </label>
            <input
              type="number"
              value={ringRadius}
              onChange={(e) => setRingRadius(e.target.value)}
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

          <button onClick={fetchRing}>生成</button>

          <button onClick={saveData}>
            {editId ? "更新" : "保存"}
          </button>

          <button onClick={fetchSettings}>履歴取得</button>

          <ul>
            {settings?.map((item) => (
              <li key={item.id}>
                id: {item.id} count: {item.count} / radius: {item.radius} / ring: {item.ring_radius} / color: {item.color}
              </li>
            ))}
          </ul>

          <ul>
            {settings.length === 0 ? (
              <p>データがありません</p>
            ) : (
              settings?.map((item) => (
                <li key={item.id}>

                  <button onClick={() => drawFromHistory(item)}>
                    ID:{item.id}を再表示
                  </button>

                  <button onClick={() => deleteSetting(item.id)}>
                    削除
                  </button>

                  <button onClick={() => startEdit(item)}>
                    編集
                  </button>

                </li>
              ))
            )}
          </ul>
          <div>
            <input
              placeholder="ID1"
              value={id1}
              onChange={(e) => setId1(e.target.value)}
            />

            <input
              placeholder="ID2"
              value={id2}
              onChange={(e) => setId2(e.target.value)}
            />

            <button onClick={fetchDiff}>差分表示</button>
            <button onClick={reset}>リセット</button>
            <button onClick={downloadExcel}>Excel出力</button>
          </div>
          <div style={{ marginTop: "20px" }}>
            <span style={{ color: "blue" }}>● Aのみ</span>{" "}
            <span style={{ color: "red" }}>● Bのみ</span>{" "}
            <span style={{ color: "gray" }}>● 共通</span>{" "}
            <span style={{ color: "orange" }}>● 位置同じ・サイズ違い</span>
        </div>
        </div>

        <div>
          <h3>生成</h3>
          <div dangerouslySetInnerHTML={{ __html: svg }} />
        </div>
      </div>
      {/* 円の表示 */}

      <div style={{ display: "flex", gap: "20px" }}>
        <div>
          <h3>A</h3>
          <div dangerouslySetInnerHTML={{ __html: svgA }} />
        </div>

        <div>
          <h3>B</h3>
          <div dangerouslySetInnerHTML={{ __html: svgB }} />
        </div>

        <div>
          <h3>差分</h3>
          <div dangerouslySetInnerHTML={{ __html: diffSvg }} />
        </div>
      </div>
    </div>
  );
}

export default App;
